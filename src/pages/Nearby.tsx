import { useState } from 'react'
import { CallButton, LinkCard, PageHeader, SourceList } from '../components/ui'
import StageTags from '../components/StageTags'
import {
  BackIcon,
  CheckListIcon,
  BrainIcon,
  BuildingIcon,
  CaregiverIcon,
  HandHeartIcon,
  HouseIcon,
  MapIcon,
  PeopleIcon,
  PinIcon,
  QuizIcon,
  SunIcon,
  type IconComp,
} from '../components/icons'
import { CARE_SERVICES, STAGES, type CareService, type ServiceStage } from '../data/services'
import { LINKS } from '../data/sources'

const ICONS: Record<CareService['icon'], IconComp> = {
  brain: BrainIcon,
  caregiver: CaregiverIcon,
  quiz: QuizIcon,
  sun: SunIcon,
  home: HouseIcon,
  handHeart: HandHeartIcon,
  building: BuildingIcon,
  people: PeopleIcon,
}

// 查地點只用衛福部官方地圖，本站不做地點搜尋，也不取得使用者的位置
function OfficialMap() {
  return (
    <div className="cards one">
      <LinkCard to={LINKS.ltcMap} title="長照地理資訊地圖" hint="衛福部官方地圖，可以查附近的長照單位和機構" tone="butter" Icon={MapIcon} />
    </div>
  )
}

function ServiceInfo({ s }: { s: CareService }) {
  return (
    <dl className="svc-info">
      <dt>做什麼</dt>
      <dd>{s.what}</dd>
      <dt>誰可以用</dt>
      <dd>{s.who}</dd>
      <dt>怎麼申請</dt>
      <dd>{s.how}</dd>
    </dl>
  )
}

export default function Nearby() {
  const [type, setType] = useState<CareService | null>(() => {
    const id = new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('type')
    return CARE_SERVICES.find((s) => s.id === id) ?? null
  })
  const [filter, setFilter] = useState<ServiceStage | 'all'>('all')

  if (!type) {
    const list = filter === 'all' ? CARE_SERVICES : CARE_SERVICES.filter((s) => s.stages.includes(filter))
    return (
      <>
        <PageHeader
          title="找附近的服務"
          lead="想找哪一種？先看哪一種適合，再打開官方地圖查地點，或打 1966 問。"
          tone="mint"
          Icon={PinIcon}
        />

        <OfficialMap />
        <div className="cards one">
          <LinkCard to="#/stages" title="依失智程度看建議資源" hint="衛福部依病程整理的照護資源，失智的人和照顧者都有" tone="lavender" Icon={CheckListIcon} />
        </div>

        <section className="stage-filter" aria-label="依失智程度篩選">
          <p className="stage-filter-title">只看適合這個程度的服務：</p>
          <div className="stage-filter-btns">
            <button className={`chip${filter === 'all' ? ' active' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              全部
            </button>
            {STAGES.map((s) => (
              <button key={s.id} className={`chip${filter === s.id ? ' active' : ''}`} aria-pressed={filter === s.id} onClick={() => setFilter(s.id)}>
                {s.label}
                <span className="chip-sub">{s.cdr}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="svc-list">
          {list.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <article key={s.id} className={`svc-card ${s.tone}`}>
                <div className="svc-top">
                  <span className="qcard-icon">
                    <Icon />
                  </span>
                  <div className="svc-head">
                    <h2>{s.label}</h2>
                    <StageTags stages={s.stages} suspected={s.suspected} />
                  </div>
                </div>
                <p className="svc-what">{s.what}</p>
                <details>
                  <summary>誰可以用、怎麼申請</summary>
                  <ServiceInfo s={s} />
                </details>
              </article>
            )
          })}
        </div>

        <p className="sources">適合程度依衛福部依病程整理的參考，實際能用哪些服務，由照管專員或個管師評估。</p>
        <SourceList ids={['dementia1966', 'dementiaPlan', 'groupHome', 'ltcApply']} />

        <CallButton dial="1966">打 1966 請專人幫你找</CallButton>
      </>
    )
  }

  const Icon = ICONS[type.icon]
  return (
    <>
      <PageHeader title={type.label} lead={<StageTags stages={type.stages} suspected={type.suspected} />} tone={type.tone} Icon={Icon} />
      <div className="card">
        <ServiceInfo s={type} />
        <SourceList ids={type.sources} />
      </div>
      <OfficialMap />
      <CallButton dial="1966">打 1966 請專人幫你找</CallButton>
      <button className="back-btn" onClick={() => { setType(null); window.scrollTo(0, 0) }}>
        <BackIcon />
        看全部的服務
      </button>
    </>
  )
}
