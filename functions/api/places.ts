// Cloudflare Pages 部署時使用。邏輯在 server/places.ts。
import { handlePlaces } from '../../server/places'

interface Env {
  GOOGLE_PLACES_API_KEY?: string
}

export const onRequestGet: PagesFunction<Env> = ({ request, env }) => handlePlaces(request, env.GOOGLE_PLACES_API_KEY)
