# 失智照護小幫手

網站：https://dementia-care-check.s3311453038.workers.dev/

給失智症家屬、長者和照顧者用的簡易檢測網站。一題一頁、大部分按「是／否」，答完直接看到：

- 能不能申請**長照服務**（長照 3.0），每月額度、自己要付多少
- **依失智程度**（極輕度到重度）能用的照護資源
- **外籍看護與巴氏量表**：誰可以免做、怎麼申請
- **身心障礙證明**：資格、步驟、要帶什麼
- **資源與電話**：1966、失智症關懷專線、家庭照顧者關懷專線等
- **找附近的服務**：8 種失智照顧資源，標示適合的失智程度
- **依失智程度看資源**：把 1966「失智者及照顧者於不同病程建議使用照護資源」表做成可選程度查看

所有規定都整理自衛福部、勞動部等官方資料，來源和日期列在 `src/data/sources.ts` 和網站的「資料來源」頁（查證日期：115 年 12 月 23 日）。結果頁註明最後由照管中心、醫院或政府單位決定。

## 技術

| 項目 | 使用 |
| --- | --- |
| 前端 | React 19（React Compiler）、TypeScript、Vite |
| 狀態與儲存 | Zustand；網頁版存 IndexedDB，iOS App 存檔案（Capacitor Filesystem） |
| 登入與同步 | Google Identity Services、Google Drive API（appDataFolder），選用 |
| 地點搜尋 | Cloudflare Worker（`server/places.ts`）代理 Google Places API，選用 |
| 部署 | Cloudflare（Workers 靜態網站或 Pages）；Service Worker（`public/sw.js`）只快取本站程式檔案 |
| iOS App | Capacitor，與網頁版共用同一份程式 |

字型只用裝置內建字型（優先 Noto Sans TC），沒有字型授權問題。全站圖示都是自己畫的線條 SVG（`src/components/icons.tsx`），插畫由網站作者提供（`public/caregiver-*.webp`）。

## 檔案結構

```
src/
  data/sources.ts     官方資料來源與日期
  data/info.ts        給付額度、電話、依病程資源
  data/services.ts    失智照顧服務資源與適合的失智程度（找附近的服務用）
  data/stageTable.ts  1966「不同病程建議使用照護資源」表（依失智程度看資源頁用）
  logic/questions.ts  問題與出題順序
  logic/evaluate.ts   依答案算出結果
  pages/              各頁畫面（首頁：pages/Home.tsx）
  components/icons.tsx 全站線條圖示
  components/ui.tsx   共用元件（頁面標題、粉彩卡片、電話按鈕）
  styles.css          全站樣式（配色、字級都在開頭的 :root）
  storage/            IndexedDB／iOS 檔案儲存
  sync/google.ts      Google 登入與雲端同步
server/places.ts         地點搜尋邏輯
worker/index.ts          Workers 部署入口
functions/api/places.ts  Pages 部署入口
wrangler.jsonc           Workers 設定
public/sw.js             Service Worker
```

## 開發

```bash
npm install
npm run dev      # 本機預覽
npm test         # 執行測試
npm run build    # 建置到 dist/
```

## 部署到 Cloudflare

兩種方式都可以：

**Workers（目前使用，和問候小幫手一樣）**：在 Cloudflare 的 Workers & Pages 選「匯入存放庫」，選這個 GitHub 專案，其他保持預設。`wrangler.jsonc` 已設定好會先執行 `npm run build`，再部署 `dist` 和 `worker/index.ts`（處理 `/api/places`）。之後推到 main 就會自動更新。

**Pages**：建置指令 `npm run build`，輸出資料夾 `dist`；`functions/` 會自動變成 `/api/places`。

### 選用設定

| 設定 | 放哪裡 | 沒設定時 |
| --- | --- | --- |
| `GOOGLE_PLACES_API_KEY` | Cloudflare 的環境變數（加密） | 「找附近的服務」改成開 Google 地圖搜尋連結 |
| `VITE_GOOGLE_CLIENT_ID` | Cloudflare 的建置環境變數 | 不顯示 Google 登入，紀錄只存在裝置上 |

Google OAuth 用戶端 ID 要在 Google Cloud Console 的「已授權的 JavaScript 來源」加上網站網址。

## iOS App（需要 Mac）

Capacitor 需要 Node.js 24 以上和 Xcode。

```bash
npm install
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios   # 用 Xcode 開啟，選手機後按執行
```

iOS 版要用地點搜尋，建置前設定 `VITE_API_BASE=https://你的網址`。Google 不允許在 App 內嵌網頁登入，所以 iOS 版不顯示 Google 登入。

## 隱私

檢測答案只存在使用者裝置上；Google 同步只用使用者自己雲端硬碟的應用程式專用資料夾。詳見網站「隱私權政策」頁。
