import { useEffect, useState } from 'react'
import { Capacitor } from '@capacitor/core'

// 網站最下面的瀏覽人次。每台裝置每天只算一次（用瀏覽器記住今天算過了），
// 伺服器只存一個總數，不存任何個人資料。iOS App 不顯示。
const KEY = 'dcc-visit-day'

function today(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date())
}

export default function VisitCount() {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    if (Capacitor.isNativePlatform()) return
    let counted = false
    try {
      counted = localStorage.getItem(KEY) === today()
    } catch {
      counted = false
    }
    const ctrl = new AbortController()
    fetch('/api/visits', { method: counted ? 'GET' : 'POST', signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { count?: number }) => {
        if (typeof d.count !== 'number') return
        setCount(d.count)
        if (!counted) {
          try {
            localStorage.setItem(KEY, today())
          } catch {
            /* 不能存就算了 */
          }
        }
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  if (count === null) return null
  return (
    <p className="visit-count">
      累計瀏覽人次：<b>{count.toLocaleString('zh-TW')}</b>
      <span className="visit-note">（每台裝置每天算一次）</span>
    </p>
  )
}
