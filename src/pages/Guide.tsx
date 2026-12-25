import { useEffect, useState, type ReactNode } from 'react'
import { BigLink, CallButton, PageHeader, SourceList, type Tone } from '../components/ui'
import {
  AlertBulbIcon,
  BookIcon,
  BuildingIcon,
  CoinIcon,
  DictionaryIcon,
  DoorIcon,
  GavelIcon,
  StethoscopeIcon,
  WalkIcon,
  type IconComp,
} from '../components/icons'
import { LINKS } from '../data/sources'
import { CARER_RULE, FACILITY_MONTHLY, LTC_MONTHLY, fmt } from '../data/info'

type Topic = { id: string; title: string; hint: string; tone: Tone; Icon: IconComp; body: ReactNode; sources: string[] }

const pct = (n: number, p: number) => fmt(Math.round((n * p) / 100))

const TOPICS: Topic[] = [
  {
    id: 'cost',
    title: '用長照，自己每個月要付多少錢？',
    hint: '用實際金額說明，不用自己算百分比',
    tone: 'butter',
    Icon: CoinIcon,
    sources: ['ltcAmounts', 'ltcLaw'],
    body: (
      <>
        <p>
          政府每個月會給一筆照顧額度，自己只要付其中一小部分。付多少要看家裡的經濟狀況：
        </p>
        <ul>
          <li>
            <b>低收入戶、中低收入戶：</b>大多不用付錢。
          </li>
          <li>
            <b>有領老人生活津貼或身心障礙生活補助：</b>付 5%，有些人不用付。
          </li>
          <li>
            <b>一般家庭：</b>付 16%。
          </li>
        </ul>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>長照等級</th>
                <th>一般家庭最多付</th>
                <th>有領津貼最多付</th>
              </tr>
            </thead>
            <tbody>
              {LTC_MONTHLY.map((l) => (
                <tr key={l.level}>
                  <td>第 {l.level} 級</td>
                  <td>{pct(l.amount, 16)} 元</td>
                  <td>{pct(l.amount, 5)} 元</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="table-note">
            舉例：評到第 2 級的一般家庭，當月額度 {fmt(LTC_MONTHLY[0].amount)} 元全部用完，自己最多付 {pct(LTC_MONTHLY[0].amount, 16)} 元；用得少就付得少。
          </p>
        </div>
        <p>
          <b>有請外籍看護：</b>
          {CARER_RULE}表格的金額也會變成大約 30%。
        </p>
        <BigLink to={LINKS.ltcHelperCost} outline hint="在「長照申請小幫手」選服務和次數">
          算算看每個月要付多少
        </BigLink>
        <p>等級是照管專員到家評估後才知道的，實際金額以照管中心核定為準。</p>
      </>
    ),
  },
  {
    id: 'visit',
    title: '照管專員來家裡評估，會做什麼？',
    hint: '流程、會問什麼、可以先準備什麼',
    tone: 'sky',
    Icon: DoorIcon,
    sources: ['ltcApply', 'ltcQA'],
    body: (
      <>
        <ol className="steps">
          <li>打 1966（或找縣市照管中心）申請。</li>
          <li>照管中心會打電話給你，約時間到家裡。</li>
          <li>照管專員到家評估，決定「長照等級」和每月額度。</li>
          <li>評到第 2 級以上，個管師會打給你，一起決定要用哪些服務，再幫你找服務單位。</li>
        </ol>
        <p>
          <b>評估會看什麼：</b>吃飯、洗澡、上廁所等日常生活能不能自己做，記憶和溝通，情緒和行為，家裡環境，還有照顧的家人累不累。題目有一百多項，不用緊張，照實回答就好。
        </p>
        <p>
          <b>可以先準備（小提醒）：</b>官方沒有規定一定要帶什麼，但先準備好會比較順：
        </p>
        <ul>
          <li>身分證、健保卡</li>
          <li>有的話：診斷證明、身心障礙證明、低收入戶或中低收入戶證明</li>
          <li>平常吃的藥或藥袋</li>
          <li>平常照顧的家人最好在場，說明需要哪些幫忙</li>
        </ul>
        <p>官方沒有寫評估要等幾天、多久開始有服務。想知道可以打 1966 或問照管中心。</p>
        <CallButton dial="1966" hint="前 5 分鐘免費">
          打 1966 申請長照
        </CallButton>
      </>
    ),
  },
  {
    id: 'diagnose',
    title: '還沒確診，要去哪裡看醫生？',
    hint: '掛哪一科、不知道去哪裡怎麼辦',
    tone: 'mint',
    Icon: StethoscopeIcon,
    sources: ['clinicTainan', 'dementiaManual', 'dementiaPlan'],
    body: (
      <>
        <ul>
          <li>
            <b>掛哪一科：</b>醫院的神經內科、精神科，或有些醫院有「失智症門診」。掛號前可以先打電話問醫院。
          </li>
          <li>
            <b>不知道去哪裡：</b>可以找「失智共同照護中心」，他們會幫疑似失智的人安排就醫和確診。
          </li>
          <li>
            <b>請醫生開診斷證明：</b>之後申請長照、身心障礙證明、外籍看護都可能用到。
          </li>
        </ul>
        <p>
          <b>小提醒：</b>帶健保卡和平常吃的藥，最好請熟悉他的家人一起去，告訴醫生最近哪些地方和以前不一樣。看診費用依各醫院規定，可以先問醫院。
        </p>
        <BigLink to="#/nearby?type=dementia-center" outline>
          找附近的失智共同照護中心
        </BigLink>
        <CallButton dial="0800474580" hint="週一到週五 9:00–21:00">
          失智症關懷專線 <span className="nowrap">0800-474-580</span>
        </CallButton>
      </>
    ),
  },
  {
    id: 'signs',
    title: '怎麼知道家人可能失智了？',
    hint: '衛福部公布的失智症十大警訊',
    tone: 'apricot',
    Icon: AlertBulbIcon,
    sources: ['warningSigns'],
    body: (
      <>
        <p>家人有下面的狀況，衛福部建議及早帶去看醫生：</p>
        <ol className="signs">
          <li>記性變差，已經影響生活</li>
          <li>計畫事情、解決問題有困難</li>
          <li>以前熟悉的事情做不來</li>
          <li>搞不清楚時間、地點</li>
          <li>看東西、判斷距離和空間有困難</li>
          <li>說話或寫字出現困難</li>
          <li>東西亂放，而且找不回來</li>
          <li>判斷力變差</li>
          <li>不想上班、不想出門和朋友來往</li>
          <li>情緒和個性改變</li>
        </ol>
        <BigLink to="#/guide?topic=diagnose" outline>
          要去哪裡看醫生
        </BigLink>
      </>
    ),
  },
  {
    id: 'facility',
    title: '要住機構，有補助嗎？',
    hint: '每個月最多多少錢、怎麼申請',
    tone: 'mint',
    Icon: BuildingIcon,
    sources: ['facilitySubsidy'],
    body: (
      <>
        <p>
          有。符合條件的人，每個月最多補助 <b>{fmt(FACILITY_MONTHLY)} 元</b>，但不會超過自己實際付的住宿費用。
        </p>
        <p>
          <b>誰可以領：</b>住在可以補助的機構，而且符合下面其中一項：
        </p>
        <ul>
          <li>長照等級第 4 級以上</li>
          <li>有中度以上的身心障礙證明，而且還在有效期限內</li>
        </ul>
        <p>
          <b>要先知道：</b>
        </p>
        <ul>
          <li>還沒有長照等級，也沒有證明：先打 1966 申請評估。</li>
          <li>領補助的月份，不能同時用長照的服務，例如到家照顧、日間照顧、交通接送。</li>
          <li>已經領其他住機構的補助，不能重複領，先問縣市政府。</li>
          <li>安養機構的床位不能申請。</li>
        </ul>
        <p>
          <b>怎麼申請：</b>準備申請書、他的身分證影本、機構的契約書、存摺影本，加上長照等級核定函或身心障礙證明，向機構所在地的縣市政府申請。很多機構可以幫忙送。
        </p>
        <p>錢是分兩次審查後才匯給你，在這之前機構費用要先自己付。116 年要在 12 月 16 日以前申請。</p>
        <BigLink to={LINKS.ltcHelperFacility} outline hint="在「長照申請小幫手」回答幾題">
          看他適合哪一種機構、可以領多少
        </BigLink>
        <CallButton dial="1966" hint="前 5 分鐘免費">
          打 1966 問住機構的補助
        </CallButton>
      </>
    ),
  },
  {
    id: 'wander',
    title: '怕家人走失，可以怎麼準備？',
    hint: '愛心手鍊、指紋建檔',
    tone: 'coral',
    Icon: WalkIcon,
    sources: ['braceletTY', 'braceletTC', 'fingerprint'],
    body: (
      <>
        <p className="urgent">家人已經走失：馬上打 110。</p>
        <ul>
          <li>
            <b>愛心手鍊：</b>手鍊上有編號，走失時別人可以很快查到身分、通知家人。到戶籍地的區公所（鄉鎮市公所）申請。符合條件的話，政府會補助費用。各縣市的條件和要帶的文件不太一樣，通常要申請書、身分證影本，有的要診斷證明或身心障礙證明。
          </li>
          <li>
            <b>指紋建檔：</b>到警察局的鑑識單位或分局偵查隊申請，把指紋存起來，走失時警察可以比對身分。帶身分證或戶口名簿（有身心障礙證明也帶），簽同意書。家人幫忙申請時，要帶本人一起去。
          </li>
        </ul>
        <p>出門前先問清楚：可以打給戶籍地的區公所問手鍊，打給當地警察局問指紋建檔。</p>
        <CallButton dial="110">走失時打 110</CallButton>
      </>
    ),
  },
  {
    id: 'legal',
    title: '家人不能自己處理錢和重要的事時',
    hint: '輔助宣告、監護宣告是什麼',
    tone: 'lavender',
    Icon: GavelIcon,
    sources: ['guardianship', 'assistanceHow', 'guardianshipHow'],
    body: (
      <>
        <p>失智越來越嚴重時，可能被騙、亂花錢，或沒辦法自己簽約、處理財產。家人可以向法院申請，讓法院指定可以幫忙的人。</p>
        <ul>
          <li>
            <b>輔助宣告：</b>還能自己做一些決定，但能力變差。某些重要的事，要經過「輔助人」同意才算數。
          </li>
          <li>
            <b>監護宣告：</b>已經沒辦法和別人溝通，或聽不懂別人說的意思。由「監護人」幫他處理事情。
          </li>
        </ul>
        <p>
          <b>誰可以申請：</b>本人、配偶、四等親內的親屬、最近一年住在一起的其他親屬，也可以由檢察官、縣市政府或社福機構申請。
        </p>
        <p>
          <b>去哪裡申請：</b>失智者住的地方的地方法院（少年及家事法院）。
        </p>
        <p>
          <b>要準備：</b>聲請狀、相關的人的戶籍謄本、醫生診斷證明或身心障礙證明。
        </p>
        <p>
          <b>費用：</b>法院費用 1,500 元，另外要先付醫生鑑定的費用。有些縣市有鑑定補助。
        </p>
        <p>每一家的情況不同，法院的「訴訟輔導科」可以協助，也可以先問律師。</p>
        <div className="cards">
          <a className="qcard lavender" href={LINKS.guardianSubsidy} target="_blank" rel="noopener noreferrer">
            <span className="qcard-icon">
              <BookIcon />
            </span>
            <span className="qcard-text">
              <span className="qcard-title">各縣市鑑定補助一覽表</span>
              <span className="qcard-hint">司法院</span>
            </span>
          </a>
          <a className="qcard lavender" href={LINKS.guardianHospitals} target="_blank" rel="noopener noreferrer">
            <span className="qcard-icon">
              <StethoscopeIcon />
            </span>
            <span className="qcard-text">
              <span className="qcard-title">各縣市鑑定醫院名冊</span>
              <span className="qcard-hint">司法院</span>
            </span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: 'words',
    title: '看不懂的字（名詞小字典）',
    hint: '照管專員、CDR、喘息服務是什麼',
    tone: 'sky',
    Icon: DictionaryIcon,
    sources: ['ltcApply', 'dementia1966', 'ltcAmounts'],
    body: (
      <dl className="glossary">
        <dt>照管中心（長期照顧管理中心）</dt>
        <dd>各縣市政府的長照申請窗口。打 1966 就會轉到你住的地方的照管中心。</dd>
        <dt>照管專員</dt>
        <dd>照管中心派到家裡評估的人，評估後決定長照等級。</dd>
        <dt>個管師（個案管理員）</dt>
        <dd>評估通過後，幫你安排要用哪些服務、找服務單位的人。</dd>
        <dt>長照等級（也叫 CMS 等級）</dt>
        <dd>評估後給的等級。第 2 級以上才能用長照補助；數字越大，代表需要越多照顧，政府給的額度也越多。</dd>
        <dt>CDR（失智程度分數）</dt>
        <dd>醫生用來看失智程度的分數：0.5 是極輕度，1 是輕度，2 是中度，3 是重度。</dd>
        <dt>部分負擔</dt>
        <dd>用長照服務時，自己要付的那一小部分錢。</dd>
        <dt>喘息服務</dt>
        <dd>請別人暫時照顧幾天，讓照顧的家人可以休息。</dd>
        <dt>失智共照中心（失智共同照護中心）</dt>
        <dd>幫疑似失智的人安排就醫確診，確診後有個管師陪你走每個階段。</dd>
        <dt>失智據點（失智社區服務據點）</dt>
        <dd>社區裡的活動地方，給失智程度較輕的人動腦、一起吃飯；家人也可以來上照顧課程。</dd>
        <dt>巴氏量表</dt>
        <dd>看一個人吃飯、洗澡、上廁所、走路等 10 件事能不能自己做，申請外籍看護時用。</dd>
        <dt>身心障礙證明</dt>
        <dd>政府發的證明。有了證明，可以用更多補助和服務。</dd>
      </dl>
    ),
  },
]

function readTopic(): string | null {
  const q = new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  return q.get('topic')
}

export default function Guide() {
  const [topic, setTopic] = useState(readTopic)

  useEffect(() => {
    // 同一頁裡點連結（例如從「十大警訊」跳到「去哪裡看醫生」）也要打開對應的題目
    const on = () => setTopic(readTopic())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    if (!topic) return
    const el = document.getElementById(`topic-${topic}`)
    if (el) {
      el.setAttribute('open', '')
      el.scrollIntoView({ block: 'start' })
    }
  }, [topic])

  return (
    <>
      <PageHeader
        title="申請前要知道的事"
        lead="大家最常問的問題都在這裡。點一下題目就會打開說明。"
        tone="butter"
        Icon={BookIcon}
      />
      <div className="topics">
        {TOPICS.map((t) => (
          <details key={t.id} id={`topic-${t.id}`} className={`topic ${t.tone}`} open={topic === t.id}>
            <summary>
              <span className="qcard-icon">
                <t.Icon />
              </span>
              <span className="qcard-text">
                <span className="qcard-title">{t.title}</span>
                <span className="qcard-hint">{t.hint}</span>
              </span>
            </summary>
            <div className="topic-body">
              {t.body}
              <SourceList ids={t.sources} />
            </div>
          </details>
        ))}
      </div>
    </>
  )
}
