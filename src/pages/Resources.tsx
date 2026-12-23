import { LinkCard, PageHeader, SourceList } from '../components/ui'
import { ArrowIcon, CheckListIcon, BrainIcon, BriefcaseIcon, CaregiverIcon, DocumentIcon, HandHeartIcon, MapIcon, PhoneIcon, PinIcon, QuizIcon, WarningIcon } from '../components/icons'
import { EMERGENCY_NOTE, HOTLINES, type Hotline } from '../data/info'
import { LINKS } from '../data/sources'

const LABOR: Hotline = { name: '勞動部專線', number: '1955', dial: '1955', hours: '', what: '外籍看護申請的問題', source: '' }

export default function Resources() {
  const [main, ...rest] = HOTLINES
  const others = [...rest, LABOR]
  return (
    <>
      <PageHeader title="資源與電話" lead="不知道從哪裡開始，打電話問是最快的。下面都是政府提供的專線。" tone="coral" Icon={PhoneIcon} />
      <div className="alert-banner" role="note">
        <span className="alert-icon">
          <WarningIcon />
        </span>
        <span>{EMERGENCY_NOTE}</span>
      </div>

      <h2 className="section-title">可以打的電話</h2>
      <div className="call-grid">
        <a className="call-featured" href={`tel:${main.dial}`}>
          <span className="call-circle">
            <PhoneIcon />
          </span>
          <span className="call-body">
            <span className="call-name">{main.name}</span>
            <span className="call-number">{main.number}</span>
            <span className="call-desc">
              {main.what}。{main.hours}。
            </span>
          </span>
          <span className="call-pill">
            <span>
              撥打
              <span className="call-pill-sub">前 5 分鐘免費</span>
            </span>
            <ArrowIcon />
          </span>
        </a>
        {others.map((h) => (
          <a key={h.number} className="call-tile" href={`tel:${h.dial}`}>
            <span className="call-circle">
              <PhoneIcon />
            </span>
            <span className="call-body">
              <span className="call-name">{h.name}</span>
              <span className="call-number">{h.number}</span>
              <span className="call-desc">
                {h.what}。{h.hours && `${h.hours}。`}
              </span>
            </span>
          </a>
        ))}
      </div>
      <SourceList ids={['hotlines', 'fee1966']} />

      <h2 className="section-title">官方網站</h2>
      <div className="cards">
        <LinkCard to={LINKS.dementiaCare} title="失智症照護與服務資源" hint="衛福部 1966 長照專區" tone="lavender" Icon={BrainIcon} />
        <LinkCard to={LINKS.ltcOnlineApply} title="如何申請長照服務" hint="電話、照管中心、線上申請" tone="sky" Icon={QuizIcon} />
        <LinkCard to={LINKS.ltcMap} title="長照地理資訊地圖" hint="查附近的長照單位、機構" tone="mint" Icon={MapIcon} />
        <LinkCard to={LINKS.carerSupport} title="家庭照顧者支持服務" hint="給照顧者的課程與支持" tone="coral" Icon={HandHeartIcon} />
        <LinkCard to={LINKS.disabilityOnline} title="身心障礙證明線上申請" hint="衛福部社家署" tone="lavender" Icon={DocumentIcon} />
        <LinkCard to={LINKS.taiwanJobs} title="台灣就業通" hint="外籍看護國內求才登記" tone="apricot" Icon={BriefcaseIcon} />
      </div>

      <h2 className="section-title">站內說明</h2>
      <div className="cards">
        <LinkCard to="#/nearby" title="找附近的服務" hint="失智據點、共照中心、照管中心" tone="mint" Icon={PinIcon} />
        <LinkCard to="#/barthel" title="外籍看護與巴氏量表" hint="誰可以不用做巴氏量表" tone="apricot" Icon={CaregiverIcon} />
        <LinkCard to="#/disability" title="身心障礙證明" hint="去哪裡辦、要帶什麼" tone="lavender" Icon={DocumentIcon} />
        <LinkCard to="#/stages" title="依失智程度看資源" hint="極輕度到重度的建議照護資源" tone="sky" Icon={CheckListIcon} />
      </div>
    </>
  )
}
