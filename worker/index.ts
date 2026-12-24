// 網站入口：靜態網頁由 Cloudflare 直接提供；只有 /api/visits 會進到這裡，用來計算瀏覽人次。
// 只存一個數字（總人次），不存 IP、不存 Cookie、不存任何個人資料。
import { DurableObject } from 'cloudflare:workers'

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> }
  VISITS: DurableObjectNamespace<VisitCounter>
}

export class VisitCounter extends DurableObject {
  async read(): Promise<number> {
    return (await this.ctx.storage.get<number>('count')) ?? 0
  }
  async add(): Promise<number> {
    const n = (await this.read()) + 1
    await this.ctx.storage.put('count', n)
    return n
  }
}

const json = (count: number) =>
  new Response(JSON.stringify({ count }), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/visits') {
      const stub = env.VISITS.get(env.VISITS.idFromName('site'))
      if (request.method === 'POST') {
        // 只接受本站頁面送來的計數
        const origin = request.headers.get('origin')
        if (origin && origin !== url.origin) return new Response('forbidden', { status: 403 })
        return json(await stub.add())
      }
      if (request.method === 'GET') return json(await stub.read())
      return new Response('method not allowed', { status: 405 })
    }
    return env.ASSETS.fetch(request)
  },
}
