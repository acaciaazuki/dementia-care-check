import MiniCheck from '../components/MiniCheck'
import { BigLink, CallButton, Disclaimer, LinkCard, PageHeader, SourceList } from '../components/ui'
import { DocumentIcon } from '../components/icons'
import { LINKS } from '../data/sources'

export default function Disability() {
  return (
    <>
      <PageHeader
        title="身心障礙證明怎麼申請？"
        lead="失智症經過治療後，還是影響日常生活，就可以申請身心障礙鑑定。鑑定本身不用錢。"
        tone="lavender"
        Icon={DocumentIcon}
      />

      <MiniCheck
        title="我可以申請嗎？"
        steps={[
          {
            q: '醫生已經診斷是失智症（或其他疾病）了嗎？',
            yes: 1,
            no: (
              <>
                <span className="badge notYet">— 要先看醫生</span>
                <p className="summary">先到醫院檢查、治療。經過治療後仍影響生活，再來申請。</p>
                <BigLink to="#/nearby" outline>
                  找附近的失智共照中心
                </BigLink>
              </>
            ),
          },
          {
            q: '經過治療後，生活還是受到影響嗎？',
            help: '例如記不住事情、需要人提醒或幫忙，或狀況已經超過一年。',
            yes: (
              <>
                <span className="badge likely">✔ 可以申請鑑定</span>
                <p className="summary">照下面的步驟申請。最後有沒有證明、是哪一個等級，由鑑定醫院和政府審查決定。</p>
              </>
            ),
            no: (
              <>
                <span className="badge notYet">— 目前可能還不需要</span>
                <p className="summary">狀況變嚴重時再申請就好。</p>
              </>
            ),
          },
        ]}
      />

      <section className="steps-card">
        <h2>申請步驟</h2>
        <ol className="timeline">
          <li>
            到<b>「戶籍所在地」</b>的鄉、鎮、市、區公所申請，或上網用「身心障礙服務入口網」<b>線上申請</b>。
          </li>
          <li>
            帶：<b>身分證正反面影本</b>、3 個月內的 <b>1 吋照片 3 張</b>（線上申請的話，帶 2 張到醫院）、<b>印章或簽名</b>。
          </li>
          <li>
            拿著鑑定表，到政府指定的<b>鑑定醫院</b>，讓醫生做鑑定。
          </li>
          <li>
            <b>衛生局審查</b>，<b>社會局</b>做需求評估。
          </li>
          <li>
            社會局寄發身心障礙證明。從鑑定到拿到證明，<b>大約 35 天</b>。
          </li>
        </ol>
      </section>
      <div className="cards one online-link">
        <LinkCard to={LINKS.disabilityOnline} title="身心障礙證明線上申請" hint="衛福部社家署身心障礙服務入口網" tone="lavender" Icon={DocumentIcon} />
      </div>

      <div className="info-grid">
      <section className="info-card">
      <h2>要注意的事</h2>
      <ul>
        <li>鑑定免費，但醫院的掛號費、健保部分負擔要自己付。</li>
        <li>請家人代辦：要帶委託書、代理人的身分證影本和印章（或簽名）。</li>
        <li>完全沒辦法出門（例如全癱無法下床）：可以問區公所能不能「到宅鑑定」，各縣市條件不同。</li>
        <li>證明最長 5 年有效，到期前 90 天起可以申請重新鑑定。</li>
      </ul>
      </section>

      <section className="info-card">
      <h2>有證明有什麼幫助？</h2>
      <ul>
        <li>申請長照服務，不受年齡限制。</li>
        <li>中度以上的失智，申請外籍看護可以不用做巴氏量表。</li>
      </ul>
      </section>
      </div>
      <SourceList ids={['disability', 'disabilityGov', 'ltcLaw', 'carer80']} />

      <CallButton dial="1957">不清楚可以打 1957 福利諮詢專線</CallButton>
      <Disclaimer />
    </>
  )
}
