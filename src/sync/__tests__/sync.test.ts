import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { SavedResult } from '../../store/useStore'

// 假的 Google 雲端硬碟：只有一個檔案
function fakeDrive(initial: string | null = null) {
  let file = initial
  const json = (data: unknown) => new Response(JSON.stringify(data))
  return {
    read: () => JSON.parse(file ?? '{}'),
    fetch: async (url: string, init: RequestInit = {}) => {
      if (url.includes('/userinfo')) return json({ email: 'test@example.com' })
      if (init.method === 'PATCH') {
        file = String(init.body)
        return json({})
      }
      if (init.method === 'POST') {
        // 第一次上傳是 multipart，第二段才是檔案內容
        file = String(init.body).split('\r\n\r\n')[2].split('\r\n--')[0]
        return json({ id: 'f1' })
      }
      if (url.includes('alt=media')) return new Response(file)
      return json({ files: file === null ? [] : [{ id: 'f1' }] })
    },
  }
}

// 一台「裝置」＝自己的儲存空間和自己的一份程式；傳入同一個 disk 就是重新打開網頁
async function openDevice(disk = new Map<string, string>()) {
  vi.resetModules()
  vi.doMock('../../storage', () => ({
    appStorage: {
      getItem: async (k: string) => disk.get(k) ?? null,
      setItem: async (k: string, v: string) => void disk.set(k, v),
      removeItem: async (k: string) => void disk.delete(k),
    },
  }))
  const { useStore } = await import('../../store/useStore')
  const google = await import('../google')
  await useStore.persist.rehydrate()
  await google.signIn()
  return {
    disk,
    store: useStore,
    sync: google.syncSaved,
    merge: google.merge,
    logout: () => {
      google.signOut()
      useStore.getState().clearAll()
    },
  }
}

const record = (id: string): SavedResult => ({ id, savedAt: new Date(Number(id) * 1000).toISOString(), name: `紀錄${id}`, answers: {} })
const ids = (list: SavedResult[]) => list.map((x) => x.id).sort()

let drive: ReturnType<typeof fakeDrive>

function useDrive(d: ReturnType<typeof fakeDrive>) {
  drive = d
  vi.stubGlobal('fetch', d.fetch)
}

beforeEach(() => {
  useDrive(fakeDrive())
  vi.stubGlobal('window', {
    google: {
      accounts: {
        oauth2: {
          initTokenClient: (c: { callback: (r: { access_token: string }) => void }) => ({
            requestAccessToken: () => c.callback({ access_token: 't' }),
          }),
          revoke: () => {},
        },
      },
    },
  })
})
afterEach(() => vi.unstubAllGlobals())

// 手機上有兩筆紀錄，而且已經同步到雲端
async function phoneWithTwoRecords() {
  const phone = await openDevice()
  phone.store.setState({ saved: [record('2'), record('1')] })
  await phone.sync()
  return phone
}

describe('刪除後同步', () => {
  it('同一台裝置：刪掉的紀錄不會回來，雲端那筆也拿掉', async () => {
    const phone = await phoneWithTwoRecords()
    phone.store.getState().removeSaved('1')
    await phone.sync()
    expect(ids(phone.store.getState().saved)).toEqual(['2'])
    expect(ids(drive.read().saved)).toEqual(['2'])
    // 雲端檔案只放紀錄和刪除清單，不會帶到 Email 等其他資料
    expect(Object.keys(drive.read()).sort()).toEqual(['deleted', 'saved', 'version'])
  })

  it('另一台裝置同步後也會消失，而且不會再被傳回雲端', async () => {
    const phone = await phoneWithTwoRecords()
    const tablet = await openDevice()
    await tablet.sync()
    expect(ids(tablet.store.getState().saved)).toEqual(['1', '2'])

    phone.store.getState().removeSaved('1')
    await phone.sync()
    await tablet.sync()
    expect(ids(tablet.store.getState().saved)).toEqual(['2'])
    expect(ids(drive.read().saved)).toEqual(['2'])
    await phone.sync()
    expect(ids(phone.store.getState().saved)).toEqual(['2'])
  })

  it('刪掉後關掉網頁，之後重新打開才同步，也不會回來', async () => {
    const phone = await phoneWithTwoRecords()
    phone.store.getState().removeSaved('1')
    const reopened = await openDevice(phone.disk)
    await reopened.sync()
    expect(ids(reopened.store.getState().saved)).toEqual(['2'])
    expect(ids(drive.read().saved)).toEqual(['2'])
  })

  it('刪掉後還沒同步就登出，再登入同步也不會回來', async () => {
    const phone = await phoneWithTwoRecords()
    phone.store.getState().removeSaved('1')
    phone.logout()
    expect(phone.store.getState().saved).toEqual([])
    const again = await openDevice(phone.disk)
    await again.sync()
    expect(ids(again.store.getState().saved)).toEqual(['2'])
    expect(ids(drive.read().saved)).toEqual(['2'])
  })

  it('刪掉的紀錄不佔 20 筆的名額', async () => {
    const { merge } = await openDevice()
    const all = Array.from({ length: 21 }, (_, i) => record(String(i + 1)))
    const { saved } = merge({ saved: all, deleted: [] }, { saved: [], deleted: ['21'] })
    expect(saved).toHaveLength(20)
    expect(ids(saved)).toContain('1')
  })

  it('以前存的雲端檔案（沒有刪除清單）照樣讀得到', async () => {
    useDrive(fakeDrive(JSON.stringify({ version: 1, saved: [record('1')] })))
    const phone = await openDevice()
    await phone.sync()
    expect(ids(phone.store.getState().saved)).toEqual(['1'])
  })
})
