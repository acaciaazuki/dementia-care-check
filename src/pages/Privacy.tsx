import { PageHeader } from '../components/ui'
import { ShieldIcon } from '../components/icons'

export default function Privacy() {
  return (
    <>
      <PageHeader title="隱私權政策" lead="最後更新：115 年 12 月 23 日" tone="sky" Icon={ShieldIcon} />

      <h2>我們不收集你的資料</h2>
      <p>你在檢測裡回答的問題（年齡、是否確診、經濟狀況等），只存在你自己這台裝置上（網頁版存在瀏覽器裡，iOS App 存在 App 裡），不會傳到我們的伺服器。本站沒有會員資料庫，也沒有放廣告或追蹤程式。</p>

      <h2>Google 登入與同步（選用）</h2>
      <p>你選擇用 Google 登入時，本站只會讀取你的 Email（用來顯示登入的是哪個帳號），並把存下來的檢測結果放在你自己 Google 雲端硬碟裡的「應用程式專用資料夾」。這個資料夾只有本站能讀寫，看不到你雲端硬碟裡的其他檔案。登出時，這台裝置上的紀錄會一起清除。</p>

      <h2>找附近的服務</h2>
      <p>你按「用我現在的位置找」時，裝置會先問你要不要允許。允許後，大概的位置（小數點後 4 位）和你選的服務種類會送到本站的查詢程式，再轉給 Google 地圖搜尋，用完不保存。你也可以改用輸入縣市的方式，不提供位置。</p>

      <h2>第三方服務</h2>
      <ul>
        <li>網站放在 Cloudflare，Cloudflare 會依它的政策記錄一般連線資訊。</li>
        <li>使用 Google 登入、雲端硬碟或地圖搜尋時，適用 Google 的隱私權政策。</li>
        <li>點到政府網站等外部連結後，適用該網站的政策。</li>
      </ul>

      <h2>刪除資料</h2>
      <p>在「我的紀錄」可以刪除每一筆紀錄；清除瀏覽器的網站資料，或刪除 App，就會全部刪掉。雲端上的資料可以在 Google 雲端硬碟的「設定 → 管理應用程式」刪除。</p>

      <h2>聯絡我們</h2>
      <p>
        有問題請寫信到 <a href="mailto:acacia.qiqi@gmail.com">acacia.qiqi@gmail.com</a>。
      </p>
    </>
  )
}
