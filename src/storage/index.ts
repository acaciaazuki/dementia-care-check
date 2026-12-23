// 網頁版存在瀏覽器的 IndexedDB；iOS App 存成 App 裡的檔案。
import type { StateStorage } from 'zustand/middleware'
import { Capacitor } from '@capacitor/core'
import { del, get, set } from 'idb-keyval'

const isNative = () => Capacitor.isNativePlatform()

async function fs() {
  const m = await import('@capacitor/filesystem')
  return m
}

const fileName = (key: string) => `${key}.json`

export const appStorage: StateStorage = {
  async getItem(key) {
    if (isNative()) {
      const { Filesystem, Directory, Encoding } = await fs()
      try {
        const r = await Filesystem.readFile({ path: fileName(key), directory: Directory.Data, encoding: Encoding.UTF8 })
        return typeof r.data === 'string' ? r.data : null
      } catch {
        return null
      }
    }
    return (await get<string>(key)) ?? null
  },
  async setItem(key, value) {
    if (isNative()) {
      const { Filesystem, Directory, Encoding } = await fs()
      await Filesystem.writeFile({ path: fileName(key), data: value, directory: Directory.Data, encoding: Encoding.UTF8 })
      return
    }
    await set(key, value)
  },
  async removeItem(key) {
    if (isNative()) {
      const { Filesystem, Directory } = await fs()
      try {
        await Filesystem.deleteFile({ path: fileName(key), directory: Directory.Data })
      } catch {
        /* 檔案本來就不存在 */
      }
      return
    }
    await del(key)
  },
}
