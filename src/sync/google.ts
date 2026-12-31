// Google 登入與雲端同步（選用功能）。
// 資料只存在使用者自己 Google 雲端硬碟的「應用程式資料夾」（appDataFolder），
// 這個資料夾只有本網站能讀寫，其他人和其他程式都看不到。
import { Capacitor } from '@capacitor/core'
import { useStore, type SavedResult, type SyncData } from '../store/useStore'

const CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined) ?? ''
const SCOPE = 'https://www.googleapis.com/auth/drive.appdata openid email'
const FILE_NAME = 'dementia-care-check.json'

// Google 不允許在 App 內嵌網頁登入，所以 iOS App 先不提供，只在網頁版提供。
export const googleEnabled = () => CLIENT_ID !== '' && !Capacitor.isNativePlatform()

interface TokenResponse {
  access_token?: string
  error?: string
}
interface TokenClient {
  requestAccessToken: (o?: { prompt?: string }) => void
}
declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (c: { client_id: string; scope: string; callback: (r: TokenResponse) => void }) => TokenClient
          revoke: (token: string, done?: () => void) => void
        }
      }
    }
  }
}

let token: string | null = null

function loadScript(): Promise<void> {
  if (window.google?.accounts) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('無法載入 Google 登入'))
    document.head.appendChild(s)
  })
}

export async function signIn(): Promise<string> {
  await loadScript()
  const t = await new Promise<string>((resolve, reject) => {
    const client = window.google!.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPE,
      callback: (r) => (r.access_token ? resolve(r.access_token) : reject(new Error(r.error || '登入沒有完成'))),
    })
    client.requestAccessToken({ prompt: '' })
  })
  token = t
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${t}` } })
  const info = (await res.json()) as { email?: string }
  return info.email ?? 'Google 帳號'
}

export function signOut() {
  if (token && window.google) window.google.accounts.oauth2.revoke(token)
  token = null
}

export const hasToken = () => token !== null

async function api(path: string, init: RequestInit = {}) {
  if (!token) throw new Error('請先登入 Google')
  const res = await fetch(`https://www.googleapis.com${path}`, {
    ...init,
    headers: { ...(init.headers || {}), Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error(`Google 雲端硬碟回應錯誤（${res.status}）`)
  return res
}

async function findFileId(): Promise<string | null> {
  const q = encodeURIComponent(`name='${FILE_NAME}'`)
  const res = await api(`/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id)`)
  const data = (await res.json()) as { files: { id: string }[] }
  return data.files[0]?.id ?? null
}

export async function download(): Promise<SyncData | null> {
  const id = await findFileId()
  if (!id) return null
  const res = await api(`/drive/v3/files/${id}?alt=media`)
  const data = (await res.json()) as Partial<SyncData>
  return { saved: Array.isArray(data.saved) ? data.saved : [], deleted: Array.isArray(data.deleted) ? data.deleted : [] }
}

export async function upload({ saved, deleted }: SyncData) {
  const body = JSON.stringify({ version: 1, saved, deleted })
  const id = await findFileId()
  if (id) {
    await api(`/upload/drive/v3/files/${id}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body })
    return
  }
  const boundary = 'dcc' + Math.random().toString(36).slice(2)
  const meta = JSON.stringify({ name: FILE_NAME, parents: ['appDataFolder'] })
  const multipart = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${boundary}--`
  await api('/upload/drive/v3/files?uploadType=multipart', {
    method: 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
    body: multipart,
  })
}

// 合併雲端和這台裝置：任一邊刪掉過的拿掉，其餘都保留（同一筆以 id 判斷），最多 20 筆
export function merge(a: SyncData, b: SyncData): SyncData {
  const deleted = new Set([...a.deleted, ...b.deleted])
  const map = new Map<string, SavedResult>()
  for (const x of [...a.saved, ...b.saved]) if (!deleted.has(x.id)) map.set(x.id, x)
  const saved = [...map.values()].sort((x, y) => y.savedAt.localeCompare(x.savedAt)).slice(0, 20)
  return { saved, deleted: [...deleted] }
}

// 下載雲端的資料、和這台裝置的合併，再寫回兩邊
export async function syncSaved() {
  const cloud = (await download()) ?? { saved: [], deleted: [] }
  const merged = merge(useStore.getState(), cloud)
  useStore.getState().replaceSaved(merged)
  await upload(merged)
}
