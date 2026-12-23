// 地點搜尋：代替網頁向 Google Places API 查詢，API 金鑰只放在伺服器端。
// 需要在 Cloudflare 設定環境變數 GOOGLE_PLACES_API_KEY；沒設定時回傳 503，網頁會改用 Google 地圖連結。

// 只允許查這幾種，避免被拿去查別的東西
const QUERIES: Record<string, string> = {
  'dementia-center': '失智共同照護中心',
  'dementia-point': '失智社區服務據點',
  'community-station': '巷弄長照站',
  'ltc-center': '長期照顧管理中心',
  'day-care': '日間照顧中心',
  'family-care': '家庭托顧',
  'group-home': '失智症團體家屋',
  'residential': '住宿式長照機構',
}

// iOS App（Capacitor）的網頁來源是 capacitor://localhost，只對它開放跨站讀取
const APP_ORIGIN = 'capacitor://localhost'
let corsOrigin: string | null = null

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(corsOrigin ? { 'Access-Control-Allow-Origin': corsOrigin, Vary: 'Origin' } : {}),
    },
  })

export async function handlePlaces(request: Request, apiKey: string | undefined): Promise<Response> {
  corsOrigin = request.headers.get('Origin') === APP_ORIGIN ? APP_ORIGIN : null
  if (!apiKey) return json({ error: 'not_configured' }, 503)

  const url = new URL(request.url)
  const base = QUERIES[url.searchParams.get('type') ?? '']
  if (!base) return json({ error: 'bad_type' }, 400)

  const area = (url.searchParams.get('area') ?? '').slice(0, 40).replace(/[<>"]/g, '')
  const lat = Number(url.searchParams.get('lat'))
  const lng = Number(url.searchParams.get('lng'))
  const hasPoint = Number.isFinite(lat) && Number.isFinite(lng) && lat !== 0 && lng !== 0

  if (!area && !hasPoint) return json({ error: 'need_location' }, 400)

  const body: Record<string, unknown> = {
    textQuery: area ? `${area} ${base}` : base,
    languageCode: 'zh-TW',
    regionCode: 'TW',
    maxResultCount: 10,
  }
  if (hasPoint) body.locationBias = { circle: { center: { latitude: lat, longitude: lng }, radius: 10000 } }

  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.googleMapsUri',
    },
    body: JSON.stringify(body),
  })
  if (!res.ok) return json({ error: 'upstream', status: res.status }, 502)

  const data = (await res.json()) as {
    places?: { displayName?: { text?: string }; formattedAddress?: string; nationalPhoneNumber?: string; googleMapsUri?: string }[]
  }
  return json({
    places: (data.places ?? []).map((p) => ({
      name: p.displayName?.text ?? '',
      address: p.formattedAddress,
      phone: p.nationalPhoneNumber,
      mapUrl: p.googleMapsUri,
    })),
  })
}
