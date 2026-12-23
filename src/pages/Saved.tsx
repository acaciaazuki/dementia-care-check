import { useState } from 'react'
import { PageHeader, go } from '../components/ui'
import { CloudIcon, FolderIcon } from '../components/icons'
import { useStore } from '../store/useStore'
import { download, googleEnabled, hasToken, merge, signIn, signOut, upload } from '../sync/google'

export default function Saved() {
  const saved = useStore((s) => s.saved)
  const removeSaved = useStore((s) => s.removeSaved)
  const googleEmail = useStore((s) => s.googleEmail)
  const lastSync = useStore((s) => s.lastSync)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  function open(id: string) {
    const item = useStore.getState().saved.find((x) => x.id === id)
    if (!item) return
    useStore.setState({ answers: item.answers })
    go('#/result')
  }

  async function sync() {
    setBusy(true)
    setMsg('')
    try {
      if (!hasToken()) {
        const email = await signIn()
        useStore.getState().setGoogle(email)
      }
      const cloud = (await download()) ?? []
      const merged = merge(useStore.getState().saved, cloud)
      useStore.getState().replaceSaved(merged)
      await upload(merged)
      useStore.getState().setLastSync(new Date().toISOString())
      setMsg('✓ 已同步到你的 Google 雲端硬碟')
    } catch (e) {
      setMsg(`同步沒有成功：${(e as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  function logout() {
    signOut()
    // 登出後清掉這台裝置上的紀錄，資料只留在你的 Google 帳號裡
    useStore.getState().clearAll()
    setMsg('已登出，這台裝置上的紀錄已清除。')
  }

  return (
    <>
      <PageHeader
        title="我的紀錄"
        lead={`存下來的檢測結果只放在這台裝置上${googleEnabled() ? '；登入 Google 後，也會存到你自己的 Google 雲端硬碟，換手機也看得到' : ''}。`}
        tone="butter"
        Icon={FolderIcon}
      />

      {saved.length === 0 && <div className="empty-box">還沒有存任何結果。做完檢測後，按「存下這次結果」。</div>}
      {saved.map((s) => (
        <div className="card saved-card" key={s.id}>
          <b>{s.name}</b>
          <div className="help">{new Date(s.savedAt).toLocaleString('zh-TW')}</div>
          <div className="row">
            <button className="small-btn" onClick={() => open(s.id)}>
              打開
            </button>
            <button className="small-btn" onClick={() => removeSaved(s.id)}>
              刪除
            </button>
          </div>
        </div>
      ))}

      {googleEnabled() && (
        <section className="card">
          <h2 className="section-title">
            <span className="section-icon">
              <CloudIcon />
            </span>
            Google 雲端同步
          </h2>
          {googleEmail ? <p>已登入：{googleEmail}</p> : <p>登入後，紀錄會存在你自己的 Google 雲端硬碟（只有本網站能讀取的專用資料夾）。</p>}
          {lastSync && <p className="help">上次同步：{new Date(lastSync).toLocaleString('zh-TW')}</p>}
          <button className="big-btn" onClick={sync} disabled={busy}>
            {googleEmail ? '立即同步' : '用 Google 登入並同步'}
          </button>
          {googleEmail && (
            <button className="big-btn outline" onClick={logout}>
              登出（並清除這台裝置上的紀錄）
            </button>
          )}
          {msg && <p aria-live="polite">{msg}</p>}
        </section>
      )}
    </>
  )
}
