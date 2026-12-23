import { useState } from 'react'
import { BigLink, CallButton, LinkCard, PageHeader, SourceList } from '../components/ui'
import StageTags from '../components/StageTags'
import {
  BackIcon,
  CheckListIcon,
  BrainIcon,
  BuildingIcon,
  CaregiverIcon,
  HandHeartIcon,
  HouseIcon,
  LocateIcon,
  MapIcon,
  PeopleIcon,
  PinIcon,
  QuizIcon,
  SunIcon,
  type IconComp,
} from '../components/icons'
import { CARE_SERVICES, STAGES, type CareService, type ServiceStage } from '../data/services'
import { LINKS } from '../data/sources'

// iOS App 沒有自己的伺服器，要指到網站的網址（建置時設定 VITE_API_BASE）
const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) ?? ''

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

interface Place {
  name: string
  address?: string
  phone?: string
  mapUrl?: string
}

type Loc = { lat: number; lng: number } | { area: string }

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
  const [area, setArea] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'fallback'>('idle')
  const [places, setPlaces] = useState<Place[]>([])
  const [msg, setMsg] = useState('')
  const [searchText, setSearchText] = useState('')

  async function search(loc: Loc) {
    if (!type) return
    setState('loading')
    setMsg('')
    const params = new URLSearchParams({ type: type.id })
    if ('lat' in loc) {
      params.set('lat', loc.lat.toFixed(4))
      params.set('lng', loc.lng.toFixed(4))
      setSearchText(type.query)
    } else {
      params.set('area', loc.area)
      setSearchText(`${loc.area} ${type.query}`)
    }
    try {
      const res = await fetch(`${API_BASE}/api/places?${params}`)
      if (!res.ok) throw new Error(String(res.status))
      const data = (await res.json()) as { places: Place[] }
      setPlaces(data.places)
      setState('done')
    } catch {
      setState('fallback')
    }
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setMsg('這台裝置不能取得位置，請改輸入縣市或地址。')
      return
    }
    setMsg('正在取得位置…（手機可能會問你要不要允許）')
    navigator.geolocation.getCurrentPosition(
      (p) => search({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => setMsg('沒有取得位置。請改輸入縣市或地址，例如「台中市北屯區」。'),
      { timeout: 15000 },
    )
  }

  function pick(s: CareService) {
    setType(s)
    setState('idle')
    setPlaces([])
    window.scrollTo(0, 0)
  }

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchText)}`

  if (!type) {
    const list = filter === 'all' ? CARE_SERVICES : CARE_SERVICES.filter((s) => s.stages.includes(filter))
    return (
      <>
        <PageHeader
          title="找附近的服務"
          lead="想找哪一種？每一種都標了適合的失智程度，點一下就能找你家附近的。"
          tone="mint"
          Icon={PinIcon}
        />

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
                <button className="big-btn svc-go" onClick={() => pick(s)}>
                  <PinIcon />
                  <span>找附近的{s.label}</span>
                </button>
              </article>
            )
          })}
        </div>

        <p className="sources">適合程度依衛福部依病程整理的參考，實際能用哪些服務，由照管專員或個管師評估。</p>
        <SourceList ids={['dementia1966', 'dementiaPlan', 'groupHome', 'ltcApply']} />

        <div className="cards one">
          <LinkCard to={LINKS.ltcMap} title="長照地理資訊地圖" hint="衛福部官方地圖，可查住宿式機構和團體家屋" tone="butter" Icon={MapIcon} />
        </div>
        <CallButton dial="1966">打 1966 請專人幫你找</CallButton>
      </>
    )
  }

  const Icon = ICONS[type.icon]
  return (
    <>
      <PageHeader title={`找附近的${type.label}`} lead={<StageTags stages={type.stages} suspected={type.suspected} />} tone={type.tone} Icon={Icon} />
      <details className="card svc-detail">
        <summary>這是什麼服務？</summary>
        <ServiceInfo s={type} />
        <SourceList ids={type.sources} />
      </details>

      {state !== 'done' && state !== 'fallback' && (
        <>
          <button className="big-btn" onClick={useMyLocation} disabled={state === 'loading'}>
            <LocateIcon />
            <span>用我現在的位置找</span>
          </button>
          <p>或輸入縣市、鄉鎮區或地址：</p>
          <input
            className="num-input text-input"
            placeholder="例如：台中市北屯區"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            aria-label="縣市、鄉鎮區或地址"
          />
          <button className="big-btn outline" disabled={!area.trim() || state === 'loading'} onClick={() => search({ area: area.trim() })}>
            用這個地點找
          </button>
          {state === 'loading' && <p aria-live="polite">搜尋中…</p>}
          {msg && <p aria-live="polite">{msg}</p>}
        </>
      )}

      {state === 'done' && (
        <>
          {places.length === 0 && <p>附近沒有找到。可以換個地點，或打 1966 問。</p>}
          {places.map((p) => (
            <div className="place card" key={p.name + p.address}>
              <b>{p.name}</b>
              {p.address && <div>{p.address}</div>}
              <div className="row">
                {p.phone && (
                  <a className="small-btn" href={`tel:${p.phone.replace(/[^\d+]/g, '')}`}>
                    撥打 {p.phone}
                  </a>
                )}
                {p.mapUrl && (
                  <a className="small-btn" href={p.mapUrl} target="_blank" rel="noopener noreferrer">
                    看地圖
                  </a>
                )}
              </div>
            </div>
          ))}
          <p className="sources">搜尋結果來自 Google 地圖，名稱和電話請以單位實際資訊為準。</p>
        </>
      )}

      {state === 'fallback' && (
        <>
          <p>站內搜尋目前沒有開啟，可以用 Google 地圖直接找：</p>
          <BigLink to={mapsLink}>在 Google 地圖找「{searchText}」</BigLink>
        </>
      )}

      {(state === 'done' || state === 'fallback') && (
        <button className="big-btn outline" onClick={() => setState('idle')}>
          換一個地點
        </button>
      )}
      <div className="cards one">
        <LinkCard to={LINKS.ltcMap} title="長照地理資訊地圖" hint="衛福部官方地圖" tone="butter" Icon={MapIcon} />
      </div>
      <CallButton dial="1966">打 1966 請專人幫你找</CallButton>
      <button className="back-btn" onClick={() => { setType(null); setState('idle'); setPlaces([]) }}>
        <BackIcon />
        換找別的服務
      </button>
    </>
  )
}
