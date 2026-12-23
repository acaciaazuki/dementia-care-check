const PKGS = [
  ['React、React DOM', 'MIT'],
  ['Zustand', 'MIT'],
  ['idb-keyval', 'Apache-2.0'],
  ['Capacitor（core、filesystem）', 'MIT'],
  ['Vite、@vitejs/plugin-react、React Compiler（只用在建置）', 'MIT'],
]

export default function Licenses() {
  return (
    <>
      <h1>授權與第三方套件</h1>
      <h2>字型、圖示與插畫</h2>
      <p>本站不下載任何字型檔，文字使用你裝置內建的字型，所以沒有字型授權的問題，可以商業使用。</p>
      <p>首頁的線條圖示是本站自己畫的；部分按鈕用裝置內建的表情符號。首頁插畫由網站作者提供。</p>
      <h2>開放原始碼套件</h2>
      <table>
        <thead>
          <tr>
            <th>套件</th>
            <th>授權</th>
          </tr>
        </thead>
        <tbody>
          {PKGS.map(([n, l]) => (
            <tr key={n}>
              <td>{n}</td>
              <td>{l}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>以上授權都允許免費、商業使用。</p>
      <h2>外部服務</h2>
      <p>Google 登入（Google Identity Services）、Google 雲端硬碟 API、Google Places API 依 Google 的服務條款使用。網站由 Cloudflare Pages 提供。</p>
      <h2>資料內容</h2>
      <p>服務與申請規定整理自衛生福利部、勞動部等政府公開資料，詳見「資料來源」頁。</p>
    </>
  )
}
