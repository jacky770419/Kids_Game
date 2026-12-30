# 故事配音調平與還原

在專案根目錄執行。全程使用本機檔案，無須錄音服務或金鑰。這次使用 Python 3.14、NumPy 2.5.3、imageio-ffmpeg 0.6.0 隨附的 FFmpeg 7.1 和 Node.js。重現相同 MP3 位元組時請使用相同版本與平台。

## 日常出書

`build_story.py` 和 `build_books.py` 共用 `build_page`。新錄音或說話時間檔更新時，會直接讀取 `_tts/stories` 的母帶和同名 `.timing.json`，調平後才輸出上架用的 44.1 kHz 單聲道 64 kbps MP3。原有逐字稿和分鏡的產生方式不變。沒有換過來源的頁面會略過。

## 現有書單整批重建

工作目錄為 Git 忽略的 `_tts/story-levels/`。這次的備份和調平結果都在這裡。請保留這個資料夾。要為另一批書建立獨立備份時，先將整個資料夾另外存放，勿混用不同批次的檔案。

```powershell
python -X utf8 tools/tts/story_levels.py backup
python -X utf8 tools/tts/story_levels.py stage
python -X utf8 tools/tts/story_levels.py report
python -X utf8 tools/tts/story_levels.py apply
```

1. `backup` 依內建逐字稿及下載書單備份目前上架的 MP3 至 `before/`，記錄雜湊、實際響度和解碼樣本數。同名備份若有差異會停止。
2. `stage` 從原始母帶重建到 `after/`，檢查與原上架檔的解碼樣本數相等、真峰值不高於 −1.5 dBTP。中斷後重跑可沿用已驗證的頁面。調整演算法或更換編碼器時請更新 `PROFILE` 並使用獨立工作目錄。
3. `report` 輸出 `roles.csv`（每本、每種語言、每位角色的逐句響度中位數，含旁白）、`lines.csv`（每句響度和限峰前增益）、`pages.csv`（全頁真峰值、解碼樣本數）。前後數據都量自實際發行格式的 MP3。角色中位數讓長短台詞各算一句。
4. `apply` 檢查備份、輸出和遊戲內的檔案雜湊後逐檔替換，呼叫 `node tools/build_books.js` 更新下載清單。請避免同時重建相同書籍。若過程中斷，可以重跑或還原。

## 還原

```powershell
python -X utf8 tools/tts/story_levels.py restore
```

還原使用 `before/` 的原始位元組，並重建下載清單。若要再次使用已調平的版本，執行 `apply`。兩者遇到既非備份、也非本批輸出的音檔都會停止，避免覆蓋其他編輯。若未來重錄，製作工具仍會自動調平新錄音。

每次套用或還原後，將 `sw.js` 當下的 `CACHE_VERSION` 加一，保留其他變更，接著執行以下檢查。

```powershell
node tools/check_story.js
node tools/check_precache.js
node tools/check_sw.js
```

## 量測和處理

- 依母帶 `voice_segments` 的起訖秒數分句，以 FFmpeg `ebur128` 量整合響度（LUFS）。全頁另量真峰值，包含句間和尾音。短於量測窗或低於門檻而無法可靠量測的句子不放大。
- 以 −21 LUFS 為母帶目標，修正每句差距的 85%，最多降低 14 dB、提高 21 dB。保留小聲、強調等語氣差異。在相鄰句分界前後各 25 ms 平滑改變增益，句內不追著每個字改音量。
- 以約 5 ms 的區段找尖峰，提前降低局部增益，約 70 ms 恢復。先留 2.5 dB 的峰值餘裕，若 MP3 解碼後超標，就從同一份未編碼波形降低峰值再試。既有母帶若已失真，降音量無法重建損失的波形。
- 不剪接、不補空白、不變速。只動發行音訊及其下載清單，原始母帶、錄音時間與字幕時間均保留。
