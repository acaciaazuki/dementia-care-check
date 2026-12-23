// Cloudflare Workers（含靜態檔案）部署時使用：/api/places 由這裡處理，其他交給網站檔案。
import { handlePlaces } from '../server/places'

interface Env {
  ASSETS: Fetcher
  GOOGLE_PLACES_API_KEY?: string
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/places') {
      if (request.method !== 'GET') return new Response('Method Not Allowed', { status: 405 })
      return handlePlaces(request, env.GOOGLE_PLACES_API_KEY)
    }
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
