import { PageHeader } from '../components/ui'
import { ScaleIcon } from '../components/icons'

// 打包進網站的套件（使用者會下載到的程式）
const RUNTIME = [
  ['React、React DOM、scheduler', 'MIT'],
  ['Zustand', 'MIT'],
  ['idb-keyval', 'Apache-2.0'],
  ['Capacitor（core、filesystem、synapse）', 'MIT／ISC'],
  ['tslib', '0BSD'],
]

// 只在開發和建置時使用，不會打包進網站
const BUILD = [
  ['Vite、@vitejs/plugin-react、React Compiler', 'MIT'],
  ['TypeScript', 'Apache-2.0'],
  ['Vitest（測試）', 'MIT'],
]

function PkgTable({ rows }: { rows: string[][] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>套件</th>
            <th>授權</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([n, l]) => (
            <tr key={n}>
              <td>{n}</td>
              <td>{l}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Licenses() {
  return (
    <>
      <PageHeader title="授權與免責聲明" lead="最後更新：115 年 12 月 29 日" tone="lavender" Icon={ScaleIcon} />

      <h2>免責聲明</h2>
      <ul>
        <li>本站不是政府網站，也不是醫療院所。</li>
        <li>本站內容只是幫你初步了解可以申請哪些服務，不是醫療、法律或財務建議。</li>
        <li>能不能申請、可以用哪些服務、要付多少錢，以長期照顧管理中心、醫院、法院或政府單位的評估和公告為準。</li>
        <li>規定可能會改。本站會盡量更新，但不保證每一條都是最新的，申請前請再向承辦單位確認。</li>
        <li>點到外部網站後，內容由該網站負責。</li>
      </ul>

      <h2>資料內容</h2>
      <p>服務與申請規定整理自衛生福利部、勞動部、司法院、內政部警政署和各縣市政府等機關公開的資料。本站用自己的文字改寫成白話，每一項都附上原始網頁和日期，詳見「資料來源」頁。各機關網頁的著作權，依該機關網站的說明。</p>

      <h2>字型、圖示與插畫</h2>
      <p>本站不下載任何字型檔，文字使用你裝置內建的字型，所以沒有字型授權的問題，可以商業使用。</p>
      <p>全站的線條圖示都是本站自己畫的。首頁插畫是網站作者用 AI 產生的。</p>

      <h2>開放原始碼套件</h2>
      <p>打包在網站裡的套件：</p>
      <PkgTable rows={RUNTIME} />
      <p>只在開發和建置時用的工具：</p>
      <PkgTable rows={BUILD} />
      <p>以上授權都允許免費、商業使用。</p>

      <h2>外部服務</h2>
      <ul>
        <li>網站由 Cloudflare Workers 提供；瀏覽人次用 Cloudflare Durable Objects 儲存一個總數。</li>
        <li>Google 登入（Google Identity Services）、Google 雲端硬碟 API 依 Google 的服務條款使用。</li>
        <li>「唸給我聽」使用瀏覽器內建的語音功能（Web Speech API）。</li>
      </ul>

      <h2>轉載與著作權</h2>
      <p>
        歡迎非營利轉載本站的文字和圖示，採用
        <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.zh-hant" target="_blank" rel="noopener noreferrer">
          創用 CC 姓名標示-非商業性-禁止改作 4.0 國際授權（CC BY-NC-ND 4.0）
        </a>
        ：
      </p>
      <ul>
        <li>可以照原樣轉載、分享。</li>
        <li>不能改寫。改過的內容不能公開或傳給別人。</li>
        <li>要註明出處：「失智照護小幫手」和本站網址。</li>
        <li>不能拿去賣錢或用在營利用途。</li>
      </ul>
      <p>首頁插畫、各機關的原始資料，以及本站程式碼不在這個授權範圍內。程式碼的著作權屬網站作者所有。想做上面以外的用途，請先寫信詢問。</p>

      <h2>聯絡我們</h2>
      <p>
        網站問題請寫信到 <a href="mailto:acacia.qiqi@gmail.com">acacia.qiqi@gmail.com</a>。
      </p>
      <p>這個信箱只處理網站本身的問題，例如畫面壞掉、內容寫錯、想轉載。</p>
      <p>
        <b>政府政策、長照或醫療資源的問題，我們不負責回答</b>，請打 <a href="tel:1966">1966 長照專線</a>
        ，或問各縣市照管中心、醫院。
      </p>
    </>
  )
}
