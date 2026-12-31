# 失智照護小幫手

給失智症家屬、長者和照顧者用的簡易檢測網站。一題一頁、大部分按「是／否」，答完就看到可以申請什麼、要去哪裡、打哪支電話。

網站：<https://dementia-care-check.s3311453038.workers.dev/>

這不是政府網站，也不是醫療院所。內容只是幫忙初步了解，能不能申請、要付多少，以照管中心、醫院、法院或政府單位的評估和公告為準。

## 可以做什麼

答完檢測直接看到：

- 能不能申請**長照服務**（長照 3.0），每月額度、自己要付多少
- **依失智程度**（極輕度到重度）能用的照護資源
- **外籍看護與巴氏量表**：誰可以免做、怎麼申請
- **身心障礙證明**：資格、步驟、要帶什麼

其他功能：

- **資源與電話**：1966、失智症關懷專線、家庭照顧者關懷專線等，以及官方網站
- **依失智程度找服務**：把 1966「失智者及照顧者於不同病程建議使用照護資源」表做成可以選程度查看，也能四個程度一次對照
- **四個程度的圖卡**：每個程度一張圖，看圖就知道大概是哪一種狀況
- **程度和服務的長圖**：可以打開圖片版傳給家人
- **有請外籍看護的金額**：額度自動算成 30%，並說明哪些服務不能用
- **找附近的服務**：8 種失智照顧資源，標示適合的失智程度；查地點連到衛福部「長照地理資訊地圖」
- **申請前要知道的事**：自己每月要付多少、住機構的補助、照管專員到家評估、還沒確診去哪裡看、失智症警訊、防走失（愛心手鍊、指紋建檔）、輔助宣告與監護宣告、名詞小字典
- **修改答案**：想改哪一題就按那一題，其他答案留著
- **我的紀錄**：把結果存下來之後再看（最多 20 筆），結果頁也可以列印
- **傳給家人**：首頁傳網址，結果頁傳「接下來要做的事」
- **不識字也能作答**：「是」有綠圈、「否」有紅叉、不確定有問號
- **唸給我聽**：用瀏覽器內建語音唸出目前頁面
- **字放大**、**加到手機主畫面**
- **Google 登入與同步**（選用）：有設定 Google 用戶端 ID 才會出現，紀錄存到使用者自己的雲端硬碟；刪掉的紀錄在同步後，其他裝置也會跟著刪掉
- **瀏覽人次**：網站最下面顯示累計人次（每台裝置每天算一次）
- **發布者**：每一頁最下面寫著「發布者：acacia」

## 有哪些頁面

| 網址結尾 | 頁面 |
| --- | --- |
| `#/` | 首頁 |
| `#/check` | 資格檢測 |
| `#/result` | 檢測結果 |
| `#/edit` | 修改答案 |
| `#/barthel` | 外籍看護與巴氏量表 |
| `#/disability` | 身心障礙證明 |
| `#/stages` | 依失智程度找服務 |
| `#/nearby` | 找附近的服務 |
| `#/guide` | 申請前要知道的事（8 個主題） |
| `#/resources` | 資源與電話 |
| `#/saved` | 我的紀錄 |
| `#/sources` | 資料來源 |
| `#/privacy` | 隱私權政策 |
| `#/licenses` | 授權與免責聲明 |

## 資料來源

規定整理自衛生福利部（含長照專區 1966）、勞動部與勞動力發展署、司法院、內政部警政署刑事警察局、全國法規資料庫、我的E政府，以及臺南市、桃園市、臺中市的公開資料。本站用自己的文字改寫成白話。

查證日期：民國 115 年 12 月 23–24 日。每一筆的標題、機關、日期和連結在 `src/data/sources.ts`，網站的「資料來源」頁也看得到，同一頁列出「還沒辦法確認的事」。

## 隱私

- 檢測的答案、存下來的紀錄和字放大的設定，存在使用者自己的裝置上（網頁版是瀏覽器的 IndexedDB，iOS App 是 App 裡的檔案）。使用者自己用 Google 同步時，存下來的紀錄（包含回答）也會放到他的雲端硬碟。
- 網頁沒載好而自動重新打開時，瀏覽器分頁暫時記下次數和時間，關掉分頁就消失。
- 不放廣告、不用 Cookie、沒有追蹤程式。
- 瀏覽人次只存一個總數；靠瀏覽器記下「今天算過了」，不記 IP 或裝置。iOS App 不計算。
- 有用 Google 登入時，只讀 Email，紀錄放在使用者自己雲端硬碟的「應用程式專用資料夾」；裝置上另外記住登入的 Email 和上次同步時間。登出會清掉這台裝置上的答案、紀錄、Email 和同步時間。
- 刪掉紀錄時，裝置上會記下那筆的編號（沒有紀錄內容），同步時也放進雲端的同一個檔案；登出不會清掉這份編號。
- 本站不取得使用者位置，查地點是連到衛福部的官方地圖。
- 「傳給家人」只傳網址，或結果頁「接下來要做的事」那幾行，不附每一題的回答。
- 「唸給我聽」用裝置內建語音；有些瀏覽器的中文語音由廠商透過網路朗讀，畫面上的文字會傳給該廠商。
- 網站放在 Cloudflare，它會依自己的政策記錄一般連線資訊。

完整內容在網站的「隱私權政策」頁（`src/pages/Privacy.tsx`）。

## 檔案用途

| 位置 | 用途 |
| --- | --- |
| `index.html` | 網頁外殼、傳到 LINE 顯示的標題和圖、樣式或程式沒載入時自動重新整理 |
| `src/main.tsx`、`src/App.tsx` | 啟動網站；上方列、頁面切換和最下面的連結 |
| `src/pages/` | 各頁畫面（首頁是 `Home.tsx`，申請前要知道的事是 `Guide.tsx`） |
| `src/logic/questions.ts` | 問題和出題順序 |
| `src/logic/evaluate.ts` | 依答案算出結果 |
| `src/logic/__tests__/` | 問題和結果的自動測試 |
| `src/sync/__tests__/` | 雲端同步的自動測試（用假的雲端硬碟） |
| `src/data/sources.ts` | 官方資料來源、日期和網站網址 |
| `src/data/info.ts` | 給付額度、自付比例、電話、依病程的資源 |
| `src/data/services.ts` | 失智照顧服務和適合的失智程度 |
| `src/data/stageTable.ts` | 1966「不同病程建議使用照護資源」表 |
| `src/components/` | 共用元件：`ReadAloud.tsx` 唸給我聽、`Share.tsx` 傳給家人、`StageArt.tsx` 程度圖卡（用程式畫）、`MiniCheck.tsx` 小型是／否判斷、`YesNoMark.tsx` 是／否符號、`icons.tsx` 全站線條圖示、`ui.tsx` 頁面標題和按鈕 |
| `src/styles.css` | 全站樣式（配色、字級在開頭的 `:root`） |
| `src/store/useStore.ts`、`src/storage/index.ts` | 要存哪些資料；存到 IndexedDB 或 iOS 檔案 |
| `src/sync/google.ts` | Google 登入與雲端同步 |
| `worker/index.ts` | 瀏覽人次（`/api/visits`，Durable Objects） |
| `wrangler.jsonc` | Cloudflare Workers 設定 |
| `capacitor.config.ts` | iOS App 的名稱和編號 |
| `.env.example` | 選用設定的範例 |
| `public/sw.js` | 離線快取（只快取本站自己的檔案） |
| `public/_headers` | 快取和安全標頭 |
| `public/manifest.webmanifest`、`public/icon*` | 加到主畫面的名稱和圖示 |
| `public/caregiver-520.webp`、`public/caregiver-960.webp` | 首頁插畫（網站作者用 AI 產生） |
| `public/share.jpg` | 網址傳到 LINE 時顯示的圖 |
| `public/stages.png` | 失智程度和服務的長圖 |

使用的技術：React 19（React Compiler）、TypeScript、Vite、Zustand、Capacitor（iOS App 和網頁版共用同一份程式）。字型只用裝置內建字型（優先 Noto Sans TC）。

## 怎麼測試和上線

```bash
npm install
npm run dev      # 本機預覽
npm test         # 判斷邏輯、修改答案、每一頁能不能顯示、刪除後同步
npm run build    # 檢查型別並輸出到 dist/
```

網頁版用 Node.js 22 可以測試和建置，安裝時會出現 Capacitor 要求 Node.js 24 的警告。本機預覽（`npm run dev`）不會顯示瀏覽人次。

### 部署到 Cloudflare

兩種方式都可以：

- **Workers（目前使用）**：在 Cloudflare 的 Workers & Pages 選「匯入存放庫」，選這個 GitHub 專案，其他保持預設。`wrangler.jsonc` 已設定先執行 `npm run build`，再部署 `dist`。之後推送到 `main` 就會自動更新正式網站。部署前不會跑測試，推送前要自己執行 `npm test`。
- **Pages**：建置指令 `npm run build`，輸出資料夾 `dist`。這個方式不會執行 `worker/index.ts`，沒有瀏覽人次。

PR 的預覽網站故意不接瀏覽人次，預覽時不會動到正式的數字。

### 開啟 Google 登入（選用）

1. 在 Google Cloud Console 啟用 Google Drive API，建立網頁應用程式的 OAuth 用戶端 ID。
2. 在「已授權的 JavaScript 來源」加上網站網址；需要的權限是 `drive.appdata`、`openid`、`email`。
3. 在 Cloudflare 的**建置**環境變數加上 `VITE_GOOGLE_CLIENT_ID`（本機測試寫在 `.env`），重新部署。

沒有設定時不顯示 Google 登入，紀錄只存在裝置上。開啟前先看下面「注意事項」。

### iOS App（需要 Mac）

需要 Node.js 24 以上和 Xcode。

```bash
npm install
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios   # 用 Xcode 開啟，選手機後按執行
```

Google 不允許在 App 內嵌網頁登入，所以 iOS 版不顯示 Google 登入。

## 注意事項

- `src/data/stageTable.ts` 有改時，長圖 `public/stages.png` 要一起換。
- 圖示換了內容但檔名沒變時，看過網站的人可能一直看到舊的；要一起改 `public/sw.js` 的 `CACHE` 版本號，或換檔名。
- 改了收集、儲存或傳送的資料，或換了套件，要同步改 `src/pages/Privacy.tsx`、`src/pages/Licenses.tsx` 和各頁的「最後更新」日期。
- Google 同步的刪除：
  - 要在刪除的那台裝置按「立即同步」，雲端那筆才會刪掉；其他裝置再同步後跟著刪掉。
  - 靠的是刪掉紀錄的編號清單（`deleted`）。改同步或登出的程式時，不能把它清掉，否則刪掉的紀錄會回來。
  - 自動測試用的是假的雲端硬碟；開啟 Google 登入前，要用真的帳號和兩台裝置試一次。
- 「長照申請小幫手」有自己的一份金額和電話，政策改了兩個專案都要檢查。
- 本站會直接連到「長照申請小幫手」的 `#/facility` 和 `#/cost`，對方改網址時這裡要一起改（`src/data/sources.ts` 的 `LINKS`）。
- 網站網址寫在 `src/data/sources.ts`（`SITE_URL`）和 `index.html`（`og:url`、`og:image`），換網址時都要改。
- 資料來源是外部網站的連結，對方可能改網址；測試不會檢查連結打不打得開。

## 授權

- 網站的文字和圖示採 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.zh-hant)：可以照原樣轉載分享，要註明「失智照護小幫手」和網址，不能改寫、不能營利。
- 首頁插畫、各機關的原始資料和程式碼不在這個授權範圍內；程式碼著作權屬網站作者所有。
- 打包進網站的套件：React、React DOM、scheduler、Zustand（MIT），idb-keyval（Apache-2.0），Capacitor（MIT／ISC），tslib（0BSD）。完整清單在網站的「授權與免責聲明」頁。

聯絡：acacia.qiqi@gmail.com（只處理網站本身的問題，不回答政府政策和醫療資源問題）。
