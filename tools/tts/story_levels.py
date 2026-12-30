"""本機故事配音調平。操作順序和報表見 story_levels.md。"""
import argparse
import csv
import hashlib
import json
import re
import shutil
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import imageio_ffmpeg
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / '_tts' / 'story-levels'
FF = imageio_ffmpeg.get_ffmpeg_exe()
SR = 44100
TARGET = -21.0  # 母帶，64k MP3 編碼後通常低約 0.5 LU
MAX_TP = -1.5
PROFILE = 'v2'


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def published():
    """只跟隨遊戲的書單與已上架的逐字稿，跳過尚未上架的錄音。"""
    def data(name, marker):
        js = (ROOT / 'js' / name).read_text(encoding='utf-8')
        return json.JSONDecoder().raw_decode(js.split(marker, 1)[1].lstrip())[0]

    books = data('story-script.js', 'window.STORY_SCRIPT =')['stories']
    shelf = data('story-books.js', 'window.STORY_BOOKS =')
    for item in shelf:
        books.append(data(f"books/{item['id']}-script.js", 'StoryData.addScript('))
    for book in books:
        for n, page in enumerate(book['pages'], 1):
            for lang in ('zh', 'en'):
                if lang not in page:
                    continue
                track = page[lang]
                suffix = f"{n}{'-en' if lang == 'en' else ''}.mp3"
                if track['audio'] not in (f"assets/books/{book['id']}/{suffix}",
                                          f"assets/story/audio/{book['id']}-{suffix}"):
                    raise ValueError(track['audio'])
                src = ROOT / '_tts' / 'stories' / book['id'] / ('en' if lang == 'en' else '') / f'p{n}.mp3'
                yield dict(book=book['id'], title=book['title']['zh'], lang=lang, page=n,
                           audio=track['audio'], src=src, lines=track['lines'])


def segments(src):
    timing = read_json(src.with_suffix('.timing.json'))
    return sorted(timing['voice_segments'], key=lambda s: s['dialogue_input_index'])


def measure(path, segs):
    """同次解碼取得原長 PCM、各句 EBU R128 整合響度、全檔真峰值（含尾音）。"""
    branches = ''.join(f'[s{i}]' for i in range(len(segs)))
    graph = [f'[0:a]asplit={len(segs)+1}[full]{branches}',
             '[full]ebur128@full=peak=true:framelog=verbose[pcm]']
    for i, seg in enumerate(segs):
        a, b = seg['start_time_seconds'], seg['end_time_seconds']
        graph.append(f'[s{i}]atrim=start={a}:end={b},ebur128@line{i}=framelog=verbose,anullsink')
    cmd = [FF, '-hide_banner', '-nostats', '-threads', '1', '-i', str(path),
           '-filter_complex_threads', '1', '-filter_complex', ';'.join(graph),
           '-map', '[pcm]', '-f', 'f32le', '-']
    proc = subprocess.run(cmd, capture_output=True, check=True)
    log = proc.stderr.decode(errors='replace')
    if not re.search(r'Audio: mp3.*44100 Hz, mono', log):
        raise ValueError(f'{path}: 需要 44100 Hz 單聲道 MP3')
    levels = dict(re.findall(r'\[ebur128@(\w+) [^\]]*\] Summary:\s+Integrated loudness:\s+I:\s+([\d.-]+)', log))
    lufs = [float(levels[f'line{i}']) for i in range(len(segs))]
    tp = float(re.search(r'True peak:\s+Peak:\s+([\d.-]+)', log)[1])
    return np.frombuffer(proc.stdout, '<f4'), lufs, tp


def level(x, segs, lufs):
    # 逐句保留 15% 的強弱差，不放大靜音或無法量測的短句。
    gains = [np.clip((TARGET - v) * 0.85, -14, 21) if v > -50 else 0 for v in lufs]
    y = x.copy()
    last = 0
    for i in range(1, len(segs)):
        mid = (segs[i-1]['end_time_seconds'] + segs[i]['start_time_seconds']) / 2
        a, b = round((mid - 0.025) * SR), round((mid + 0.025) * SR)
        if not last <= a < b <= len(x):
            raise ValueError(f'第 {i+1} 句時間不合理')
        y[last:a] *= 10 ** (gains[i-1] / 20)
        y[a:b] *= np.linspace(10 ** (gains[i-1] / 20), 10 ** (gains[i] / 20), b-a)
        last = b
    y[last:] *= 10 ** (gains[-1] / 20)
    return y, [round(float(g), 2) for g in gains]


def limit(y, ceiling):
    """每 5ms 看一次瞬間峰值，線性插值降增益，提前約 10ms，約 70ms 放回。"""
    step = round(SR * .005)
    peaks = np.maximum.reduceat(np.abs(y), np.arange(0, len(y), step))
    reduction = np.maximum(0, 20 * np.log10(np.maximum(peaks, 1e-8)) - ceiling)
    if not reduction.any():
        return y
    # 每個區段的兩端都至少壓到所需的量，沒有切掉或延遲任何樣本。
    envelope = np.maximum(np.r_[0, reduction], np.r_[reduction, 0])
    for i in range(1, min(3, len(reduction))):
        envelope[:-i-1] = np.maximum(envelope[:-i-1], reduction[i:] * (1-i/3))
    for i in range(1, min(14, len(reduction))):
        envelope[i+1:] = np.maximum(envelope[i+1:], reduction[:-i] * (1-i/14))
    scale = 10 ** (-envelope / 20)
    return y * np.interp(np.arange(len(y)), np.arange(len(scale)) * step, scale).astype('f')


def render(src, dst, segs, expected=None):
    """永遠從母帶重建，編碼後再量。檢查通過才更換檔案。"""
    x, lufs, _ = measure(src, segs)
    if expected is not None and len(x) != expected:
        raise ValueError(f'{src}: 母帶與上架版長度不同 {len(x)} / {expected}')
    y, gains = level(x, segs, lufs)
    dst = Path(dst)
    dst.parent.mkdir(parents=True, exist_ok=True)
    tmp = dst.with_suffix('.tmp.mp3')
    ceiling = -2.5
    try:
        for _ in range(4):
            cmd = [FF, '-loglevel', 'error', '-y', '-filter_threads', '1', '-f', 'f32le',
                   '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '64k', str(tmp)]
            subprocess.run(cmd, input=limit(y, ceiling).astype('<f4').tobytes(), check=True)
            out, levels, tp = measure(tmp, segs)
            if len(out) != len(x):
                raise ValueError(f'{dst}: 編碼前後長度不同')
            if tp <= MAX_TP:
                tmp.replace(dst)
                return dict(sha=digest(dst), samples=len(out), lufs=levels, peak=tp,
                            gains=gains, ceiling=round(ceiling, 2))
            ceiling -= tp - MAX_TP + 0.5
        raise ValueError(f'{dst}: 真峰值仍過高 {tp}')
    finally:
        tmp.unlink(missing_ok=True)


def stage(job):
    src, name, old = job['src'], job['audio'], job['old']
    if digest(src) != old['master'] or digest(src.with_suffix('.timing.json')) != old['timing']:
        raise ValueError(f'{name}: 母帶或時間檔變更')
    dst = WORK / 'after' / name
    receipt = dst.with_suffix('.json')
    version = PROFILE
    if dst.exists() and receipt.exists():
        record = read_json(receipt)
        if (record['version'] == version and record['master'] == old['master']
                and record['timing'] == old['timing'] and digest(dst) == record['sha']):
            return record
    result = render(src, dst, segments(src), old['samples'])
    result.update(version=version, master=old['master'], timing=old['timing'], audio=name)
    receipt.write_text(json.dumps(result), encoding='utf-8')
    return result


def backup(job):
    src, name = job['src'], job['audio']
    segs = segments(src)
    for seg, line in zip(segs, job['lines'], strict=True):
        if round(seg['end_time_seconds'], 2) != line['e']:
            raise ValueError(f'{name}: 母帶時間與上架稿不符')
    original = WORK / 'before' / name
    original.parent.mkdir(parents=True, exist_ok=True)
    if not original.exists():
        shutil.copy2(ROOT / name, original)
    if digest(original) != digest(ROOT / name):
        raise ValueError(f'{name}: 已有另一版備份')
    x, levels, tp = measure(original, segs)
    return dict(audio=name, sha=digest(original), master=digest(src), timing=digest(src.with_suffix('.timing.json')),
                samples=len(x), lufs=levels, peak=tp)


def batch(fn, jobs):
    results = {}
    with ThreadPoolExecutor(max_workers=2) as pool:
        for i, result in enumerate(pool.map(fn, jobs), 1):
            results[result['audio']] = result
            if i % 100 == 0:
                print(i, '/', len(jobs), flush=True)
    return results


def save(name, data):
    (WORK / name).write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')


def table(name, header, rows):
    with (WORK / name).open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(header)
        writer.writerows(rows)


def report(jobs, old, new):
    lines, pages, groups = [], [], {}
    for job in jobs:
        name = job['audio']
        before, after = old[name], new[name]
        key = (job['book'], job['title'], job['lang'])
        pages.append((*key, job['page'], before['samples'], after['samples'], before['peak'], after['peak']))
        for i, (line, a, b, gain) in enumerate(zip(job['lines'], before['lufs'], after['lufs'],
                                                    after['gains'], strict=True), 1):
            role = (*key, line['who'])
            groups.setdefault(role, []).append((a, b))
            lines.append((*role, job['page'], i, a, b, gain))
    header = ['故事 ID', '書名', '語言']
    table('pages.csv', header + ['頁', '原樣本數', '新樣本數', '原 dBTP', '新 dBTP'], pages)
    table('lines.csv', header + ['角色', '頁', '句', '原 LUFS', '新 LUFS', '母帶增益 dB'], lines)
    roles = [(*key, len(values), *np.round(np.median(values, axis=0), 2)) for key, values in groups.items()]
    table('roles.csv', header + ['角色', '句數', '原中位 LUFS', '新中位 LUFS'], roles)
    for lang in ('zh', 'en', 'all'):
        for label, rows, index in [('lines', lines, 6), ('roles', roles, 5)]:
            values = [r[index:index+2] for r in rows if lang == 'all' or r[2] == lang]
            print(lang, label, len(values), 'min/p5/median/p95/max LUFS before → after')
            print(np.round(np.percentile(values, [0, 5, 50, 95, 100], axis=0), 2))
        if lang != 'all':
            by_book = {}
            for row in roles:
                if row[2] == lang:
                    by_book.setdefault(row[0], []).append(row[5:7])
            spreads = [np.ptp(values, axis=0) for values in by_book.values()]
            print(lang, 'median within-book role spread LU before → after', np.median(spreads, axis=0))
    print(len(pages), 'pages, max dBTP', np.max([p[-2:] for p in pages], axis=0),
          'length changes', sum(p[4] != p[5] for p in pages))


def install(old, new, action):
    restore = action == 'restore'
    source = WORK / ('before' if restore else 'after')
    target = old if restore else new
    if set(old) != set(new):
        raise ValueError('備份和輸出的音檔清單不同')
    # 先整批檢查，避免蓋過中途被別人換掉的配音。中斷後可以重跑或還原。
    for name, before in old.items():
        after = new[name]
        if not restore and (before['samples'] != after['samples'] or not after['peak'] <= MAX_TP):
            raise ValueError(f'{name}: 長度或真峰值不符')
        if digest(WORK / 'before' / name) != before['sha'] or (
                not restore and digest(source / name) != after['sha']):
            raise ValueError(f'{name}: 暫存檔或備份不符')
        if digest(ROOT / name) not in (before['sha'], after['sha']):
            raise ValueError(f'{name}: 遊戲音檔已被其他版本取代')
    for name, record in target.items():
        dst = ROOT / name
        current = digest(dst)
        if current == record['sha']:
            continue
        if current not in (old[name]['sha'], new[name]['sha']):
            raise ValueError(f'{name}: 套用途中遊戲音檔變更')
        tmp = dst.with_suffix('.tmp.mp3')
        shutil.copy2(source / name, tmp)
        tmp.replace(dst)
        if digest(dst) != record['sha']:
            raise ValueError(f'{name}: 複製失敗')
    subprocess.run(['node', 'tools/build_books.js'], cwd=ROOT, check=True)
    print('請依 sw.js 當下的 CACHE_VERSION 加一，並執行故事與離線快取檢查。')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['backup', 'stage', 'apply', 'restore', 'report'])
    action = parser.parse_args().action
    jobs = list(published())
    if action == 'backup':
        save('before.json', batch(backup, jobs))
        return
    old = read_json(WORK / 'before.json')
    if action == 'restore':
        if not set(old).issubset({j['audio'] for j in jobs}):
            raise ValueError('部分備份不在書單內')
        install(old, read_json(WORK / 'after.json'), action)
        return
    if set(old) != {j['audio'] for j in jobs}:
        raise ValueError('書單與備份不符')
    if action == 'stage':
        save('after.json', batch(stage, [dict(j, old=old[j['audio']]) for j in jobs]))
        return
    new = read_json(WORK / 'after.json')
    if action == 'report':
        report(jobs, old, new)
    else:
        install(old, new, action)


if __name__ == '__main__':
    main()
