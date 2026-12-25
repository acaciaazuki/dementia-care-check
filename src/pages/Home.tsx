import { go } from '../components/ui'
import {
  ArrowIcon,
  CaregiverIcon,
  BookIcon,
  DocumentIcon,
  ExternalIcon,
  FolderIcon,
  HomeHeartIcon,
  NotebookIcon,
  PhoneIcon,
  PinIcon,
  WarningIcon,
  type IconComp,
} from '../components/icons'
import { ShareSite } from '../components/Share'
import { EMERGENCY_NOTE } from '../data/info'
import { LINKS } from '../data/sources'
import { useStore } from '../store/useStore'
import { isComplete } from '../logic/questions'

const CARDS: { to: string; title: string; hint: string; tone: string; Icon: IconComp }[] = [
  { to: '#/barthel', title: '外籍看護與巴氏量表', hint: '巴氏量表怎麼做、誰可以不用做', tone: 'apricot', Icon: CaregiverIcon },
  { to: '#/disability', title: '身心障礙證明', hint: '去哪裡辦、要帶什麼', tone: 'lavender', Icon: DocumentIcon },
  { to: '#/stages', title: '依失智程度找服務', hint: '每個階段能用什麼、附近哪裡有', tone: 'mint', Icon: PinIcon },
  { to: '#/guide', title: '申請前要知道的事', hint: '要付多少錢、到家評估、防走失', tone: 'butter', Icon: BookIcon },
  { to: LINKS.ltcHelper, title: '長照申請小幫手', hint: '算每月費用、挑機構、印申請小抄', tone: 'sky', Icon: HomeHeartIcon },
  { to: '#/resources', title: '資源與電話', hint: '1966、失智症關懷專線等', tone: 'coral', Icon: PhoneIcon },
]

export default function Home() {
  const answers = useStore((s) => s.answers)
  const resetAnswers = useStore((s) => s.resetAnswers)
  const savedCount = useStore((s) => s.saved.length)
  const started = Object.keys(answers).length > 0
  const done = isComplete(answers)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>家人失智了，可以申請哪些幫忙？</h1>
          <p className="hero-sub">回答幾個簡單的問題，大部分只要按「是」或「否」，就能看到可以申請的服務、要去哪裡、打哪支電話。</p>

          <div className="hero-actions">
            {!started && (
              <a className="cta" href="#/check">
                <span>
                  開始檢測
                  <span className="cta-hint">大約 10 題，3 分鐘</span>
                </span>
                <ArrowIcon />
              </a>
            )}
            {started && (
              <>
                <a className="cta" href={done ? '#/result' : '#/check'}>
                  <span>{done ? '看上次的結果' : '繼續上次的檢測'}</span>
                  <ArrowIcon />
                </a>
                <button
                  className="cta secondary"
                  onClick={() => {
                    resetAnswers()
                    go('#/check')
                  }}
                >
                  重新開始檢測
                </button>
              </>
            )}
          </div>
        </div>
        <div className="hero-art">
          <img
            src="/caregiver-960.webp"
            srcSet="/caregiver-520.webp 520w, /caregiver-960.webp 960w"
            sizes="(max-width: 760px) 80vw, 360px"
            width={960}
            height={720}
            alt="年輕的照顧者溫柔地握著奶奶的手，兩人相視微笑"
            decoding="async"
          />
        </div>
      </section>

      <h2 className="section-title">
        <span className="section-icon">
          <NotebookIcon />
        </span>
        想直接看申請方法
      </h2>
      <p className="section-lead">
        {done ? '已經做完檢測了，按上面的「看上次的結果」最快。' : started ? '上次的檢測還沒做完，按上面的「繼續上次的檢測」接著答。' : '還不知道要申請什麼？先按上面的「開始檢測」最快。'}
      </p>
      <div className="cards">
        {CARDS.map(({ to, title, hint, tone, Icon }) => (
          <a key={to} className={`qcard ${tone}`} href={to} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <span className="qcard-icon">
              <Icon />
            </span>
            <span className="qcard-text">
              <span className="qcard-title">{title}</span>
              <span className="qcard-hint">{hint}</span>
            </span>
            {to.startsWith('http') && (
              <span className="qcard-ext" aria-label="（打開另一個網站）">
                <ExternalIcon />
              </span>
            )}
          </a>
        ))}
      </div>

      {savedCount > 0 && (
        <a className="saved-link" href="#/saved">
          <FolderIcon />
          看我存下來的結果（{savedCount} 筆）
        </a>
      )}

      <ShareSite />

      <div className="alert-banner" role="note">
        <span className="alert-icon">
          <WarningIcon />
        </span>
        <span>{EMERGENCY_NOTE}</span>
      </div>
    </div>
  )
}
