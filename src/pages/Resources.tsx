import { BigLink, CallButton, SourceList } from '../components/ui'
import { EMERGENCY_NOTE, HOTLINES } from '../data/info'
import { LINKS } from '../data/sources'

export default function Resources() {
  return (
    <>
      <h1>資源與電話</h1>
      <div className="emergency">{EMERGENCY_NOTE}</div>

      <h2>可以打的電話</h2>
      {HOTLINES.map((h) => (
        <div key={h.number}>
          <CallButton dial={h.dial}>
            {h.name} {h.number}
          </CallButton>
          <p className="help">
            {h.what}。{h.hours}。
          </p>
        </div>
      ))}
      <CallButton dial="1955">勞動部專線 1955</CallButton>
      <p className="help">外籍看護申請的問題。</p>
      <SourceList ids={['hotlines']} />

      <h2>官方網站</h2>
      <div className="menu">
        <BigLink to={LINKS.dementiaCare} outline icon="🧠" hint="衛福部 1966 長照專區">
          失智症照護與服務資源
        </BigLink>
        <BigLink to={LINKS.ltcOnlineApply} outline icon="📝" hint="電話、照管中心、線上申請">
          如何申請長照服務
        </BigLink>
        <BigLink to={LINKS.ltcMap} outline icon="🗺️" hint="查附近的長照單位、機構">
          長照地理資訊地圖
        </BigLink>
        <BigLink to={LINKS.carerSupport} outline icon="🤝" hint="給照顧者的課程與支持">
          家庭照顧者支持服務
        </BigLink>
        <BigLink to={LINKS.disabilityOnline} outline icon="📄">
          身心障礙證明線上申請
        </BigLink>
        <BigLink to={LINKS.taiwanJobs} outline icon="🧓" hint="外籍看護國內求才登記">
          台灣就業通
        </BigLink>
      </div>

      <h2>站內說明</h2>
      <BigLink to="#/nearby" outline>找附近的失智據點、共照中心</BigLink>
      <BigLink to="#/barthel" outline>外籍看護與巴氏量表</BigLink>
      <BigLink to="#/disability" outline>身心障礙證明</BigLink>
    </>
  )
}
