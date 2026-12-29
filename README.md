# 失智照護小幫手

網站：https://dementia-care-check.s3311453038.workers.dev/

給失智症家屬、長者和照顧者用的簡易檢測網站。一題一頁、大部分按「是／否」，答完直接看到：

- 能不能申請**長照服務**（長照 3.0），每月額度、自己要付多少
- **依失智程度**（極輕度到重度）能用的照護資源
- **外籍看護與巴氏量表**：誰可以免做、怎麼申請
- **身心障礙證明**：資格、步驟、要帶什麼
- **資源與電話**：1966、失智症關懷專線、家庭照顧者關懷專線等
- **依失智程度找服務**：把 1966「失智者及照顧者於不同病程建議使用照護資源」表做成可選程度查看
- **失智四個程度的圖卡**：每個程度一張圖，看圖就知道大概是哪一種狀況（`src/components/StageArt.tsx`，用程式畫）
- **程度和服務的長圖**：`public/stages.png`，在「依失智程度找服務」頁可以打開存下來。`src/data/stageTable.ts` 有改時，這張圖要一起換
- **有請外籍看護的金額**：額度自動算成 30%，並說明哪些服務不能用
- **不識字也能作答**：「是」有綠圈、「否」有紅叉、不確定有問號（`src/components/YesNoMark.tsx`）
- **傳給家人**：首頁傳網址，結果頁傳「接下來要做的事」（`src/components/Share.tsx`）；網址傳到 LINE 會顯示 `public/share.jpg`
- **找附近的服務**：8 種失智照顧資源，標示適合的失智程度；查地點連到衛福部長照地理資訊地圖
- **申請前要知道的事**：自己每月要付多少（實際金額）、住機構的補助、照管專員到家評估、還沒確診去哪裡看、失智症十大警訊、防走失（愛心手鍊、指紋建檔）、輔助宣告與監護宣告、名詞小字典
- **瀏覽人次**：網站最下面顯示累計瀏覽人次（每台裝置每天算一次），用 Cloudflare Durable Objects 只存一個總數（`worker/index.ts`）
- **唸給我聽**：用瀏覽器內建語音唸出目前頁面（`src/components/ReadAloud.tsx`），本站不收資料（有些瀏覽器的線上語音由廠商朗讀，見隱私權政策）

所有規定都整理自衛福部、勞動部等官方資料，來源和日期列在 `src/data/sources.ts` 和網站的「資料來源」頁（查證日期：115 年 12 月 23–24 日）。結果頁註明最後由照管中心、醫院或政府單位決定。

## 技術

| 項目 | 使用 |
| --- | --- |
| 前端 | React 19（React Compiler）、TypeScript、Vite |
| 狀態與儲存 | Zustand；網頁版存 IndexedDB，iOS App 存檔案（Capacitor Filesystem） |
| 登入與同步 | Google Identity Services、Google Drive API（appDataFolder），選用 |
| 部署 | Cloudflare（Workers 靜態網站或 Pages）；Service Worker（`public/sw.js`）只快取本站程式檔案 |
| iOS App | Capacitor，與網頁版共用同一份程式 |

字型只用裝置內建字型（優先 Noto Sans TC），沒有字型授權問題。全站圖示都是自己畫的線條 SVG（`src/components/icons.tsx`），插畫由網站作者用 AI 產生（`public/caregiver-*.webp`）。

## 檔案結構

```
src/
  data/sources.ts     官方資料來源與日期
  data/info.ts        給付額度、電話、依病程資源
  data/services.ts    失智照顧服務資源與適合的失智程度（找附近的服務用）
  data/stageTable.ts  1966「不同病程建議使用照護資源」表（依失智程度找服務頁用）
  pages/Guide.tsx     申請前要知道的事（費用、到家評估、確診、警訊、防走失、法律、名詞）
  components/ReadAloud.tsx  唸給我聽
  logic/questions.ts  問題與出題順序
  logic/evaluate.ts   依答案算出結果
  pages/              各頁畫面（首頁：pages/Home.tsx）
  components/icons.tsx 全站線條圖示
  components/ui.tsx   共用元件（頁面標題、粉彩卡片、電話按鈕）
  styles.css          全站樣式（配色、字級都在開頭的 :root）
  storage/            IndexedDB／iOS 檔案儲存
  sync/google.ts      Google 登入與雲端同步
worker/index.ts          Workers 入口（/api/visits 瀏覽人次）
wrangler.jsonc           Workers 設定（含 Durable Objects）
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

**Workers（目前使用，和問候小幫手一樣）**：在 Cloudflare 的 Workers & Pages 選「匯入存放庫」，選這個 GitHub 專案，其他保持預設。`wrangler.jsonc` 已設定好會先執行 `npm run build`，再部署 `dist`。之後推到 main 就會自動更新。

**Pages**：建置指令 `npm run build`，輸出資料夾 `dist`。

### 選用設定

| 設定 | 放哪裡 | 沒設定時 |
| --- | --- | --- |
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

Google 不允許在 App 內嵌網頁登入，所以 iOS 版不顯示 Google 登入。

## 授權

網站的文字和圖示採 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.zh-hant)（要註明出處、不能營利、不能改寫）。首頁插畫、各機關原始資料和程式碼不在此授權內；程式碼著作權屬網站作者所有。聯絡：acacia.qiqi@gmail.com（只處理網站本身的問題，不回答政府政策和醫療資源問題）

## 隱私

檢測答案只存在使用者裝置上；Google 同步只用使用者自己雲端硬碟的應用程式專用資料夾。詳見網站「隱私權政策」頁。
