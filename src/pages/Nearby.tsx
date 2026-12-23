import { useState } from 'react'
import { BigLink, CallButton } from '../components/ui'
import { LINKS } from '../data/sources'

// iOS App 沒有自己的伺服器，要指到網站的網址（建置時設定 VITE_API_BASE）
const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) ?? ''

const TYPES = [
  { id: 'dementia-point', label: '失智據點', query: '失智社區服務據點', hint: '動腦活動、共餐、照顧者課程' },
  { id: 'dementia-center', label: '失智共同照護中心', query: '失智共同照護中心', hint: '協助就醫、個案管理' },
  { id: 'ltc-center', label: '長期照顧管理中心', query: '長期照顧管理中心', hint: '申請長照、到府評估' },
  { id: 'day-care', label: '日間照顧中心', query: '日間照顧中心', hint: '白天送去照顧，晚上回家' },
] as const

interface Place {
  name: string
  address?: string
  phone?: string
  mapUrl?: string
}

type Loc = { lat: number; lng: number } | { area: string }

export default function Nearby() {
  const [type, setType] = useState<(typeof TYPES)[number] | null>(null)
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

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchText)}`

  if (!type) {
    return (
      <>
        <h1>找附近的服務</h1>
        <p>想找哪一種？</p>
        {TYPES.map((t) => (
          <button key={t.id} className="big-btn outline" onClick={() => setType(t)}>
            <span>
              {t.label}
              <span className="hint">{t.hint}</span>
            </span>
          </button>
        ))}
        <BigLink to={LINKS.ltcMap} outline hint="衛福部官方地圖">
          長照地理資訊地圖
        </BigLink>
        <CallButton dial="1966">打 1966 請專人幫你找</CallButton>
      </>
    )
  }

  return (
    <>
      <h1>找附近的{type.label}</h1>
      {state !== 'done' && state !== 'fallback' && (
        <>
          <button className="big-btn" onClick={useMyLocation} disabled={state === 'loading'}>
            📍 用我現在的位置找
          </button>
          <p>或輸入縣市、鄉鎮區或地址：</p>
          <input
            className="num-input"
            style={{ fontSize: '1.2rem' }}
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
            <div className="place" key={p.name + p.address}>
              <b>{p.name}</b>
              {p.address && <div>{p.address}</div>}
              <div className="row">
                {p.phone && (
                  <a className="small-btn" href={`tel:${p.phone.replace(/[^\d+]/g, '')}`}>
                    📞 {p.phone}
                  </a>
                )}
                {p.mapUrl && (
                  <a className="small-btn" href={p.mapUrl} target="_blank" rel="noopener noreferrer">
                    🗺️ 看地圖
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
      <BigLink to={LINKS.ltcMap} outline hint="衛福部官方地圖">
        長照地理資訊地圖
      </BigLink>
      <CallButton dial="1966">打 1966 請專人幫你找</CallButton>
      <button className="big-btn outline" onClick={() => { setType(null); setState('idle'); setPlaces([]) }}>
        ← 換找別的服務
      </button>
    </>
  )
}
