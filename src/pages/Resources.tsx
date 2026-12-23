import { CallButton, LinkCard, PageHeader, SourceList } from '../components/ui'
import { BrainIcon, BriefcaseIcon, CaregiverIcon, DocumentIcon, HandHeartIcon, MapIcon, PhoneIcon, PinIcon, QuizIcon, WarningIcon } from '../components/icons'
import { EMERGENCY_NOTE, HOTLINES } from '../data/info'
import { LINKS } from '../data/sources'

export default function Resources() {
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
      {HOTLINES.map((h) => (
        <CallButton key={h.number} dial={h.dial} hint={`${h.what}。${h.hours}。`}>
          {h.name} <span className="nowrap">{h.number}</span>
        </CallButton>
      ))}
      <CallButton dial="1955" hint="外籍看護申請的問題。">
        勞動部專線 1955
      </CallButton>
      <SourceList ids={['hotlines']} />

      <h2 className="section-title">官方網站</h2>
      <div className="cards one">
        <LinkCard to={LINKS.dementiaCare} title="失智症照護與服務資源" hint="衛福部 1966 長照專區" tone="lavender" Icon={BrainIcon} />
        <LinkCard to={LINKS.ltcOnlineApply} title="如何申請長照服務" hint="電話、照管中心、線上申請" tone="sky" Icon={QuizIcon} />
        <LinkCard to={LINKS.ltcMap} title="長照地理資訊地圖" hint="查附近的長照單位、機構" tone="mint" Icon={MapIcon} />
        <LinkCard to={LINKS.carerSupport} title="家庭照顧者支持服務" hint="給照顧者的課程與支持" tone="coral" Icon={HandHeartIcon} />
        <LinkCard to={LINKS.disabilityOnline} title="身心障礙證明線上申請" hint="衛福部社家署" tone="lavender" Icon={DocumentIcon} />
        <LinkCard to={LINKS.taiwanJobs} title="台灣就業通" hint="外籍看護國內求才登記" tone="apricot" Icon={BriefcaseIcon} />
      </div>

      <h2 className="section-title">站內說明</h2>
      <div className="cards one">
        <LinkCard to="#/nearby" title="找附近的服務" hint="失智據點、共照中心、照管中心" tone="mint" Icon={PinIcon} />
        <LinkCard to="#/barthel" title="外籍看護與巴氏量表" hint="誰可以不用做巴氏量表" tone="apricot" Icon={CaregiverIcon} />
        <LinkCard to="#/disability" title="身心障礙證明" hint="去哪裡辦、要帶什麼" tone="lavender" Icon={DocumentIcon} />
      </div>
    </>
  )
}
