import { useState } from 'react'
import { LinkIcon, ShareIcon } from './icons'
import { SITE_URL } from '../data/sources'

const TITLE = '失智照護小幫手：回答幾題，就知道可以申請哪些幫忙'
const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(SITE_URL)}`

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

// 首頁：把網站傳給家人。只傳網址，不帶任何答案。
export function ShareSite() {
  const [msg, setMsg] = useState('')
  return (
    <section className="share-box no-print" aria-label="把這個網站傳給家人">
      <p className="share-title">把這個網站傳給家人，一起看</p>
      <div className="share-btns">
        <a className="share-btn line" href={lineUrl} target="_blank" rel="noopener noreferrer">
          <ShareIcon />
          用 LINE 傳
        </a>
        <button
          className="share-btn"
          onClick={async () => setMsg((await copy(`${TITLE}\n${SITE_URL}`)) ? '網址複製好了，貼到訊息裡就可以' : `請自己複製網址：${SITE_URL}`)}
        >
          <LinkIcon />
          複製網址
        </button>
      </div>
      <p className="share-msg" aria-live="polite">
        {msg}
      </p>
    </section>
  )
}

export function resultText(todo: string[]): string {
  return ['家人的失智照護，接下來要做的事：', ...todo.map((t, i) => `${i + 1}. ${t}`), '', `（用「失智照護小幫手」整理，僅供參考）${SITE_URL}`].join('\n')
}

// 結果頁：把「接下來要做的事」傳給家人。手機會跳出分享選單，可以選 LINE；電腦上改成複製文字。
export function ShareResult({ todo }: { todo: string[] }) {
  const [msg, setMsg] = useState('')
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
  const share = async () => {
    const text = resultText(todo)
    if (canShare) {
      try {
        await navigator.share({ text })
        return
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') return // 使用者自己取消
      }
    }
    setMsg((await copy(text)) ? '複製好了，到 LINE 或訊息裡貼上就可以傳' : '這台裝置不能複製，可以改用「印出結果」或用手機拍下來')
  }
  return (
    <div className="share-result no-print">
      <button className="big-btn" onClick={share}>
        <ShareIcon />
        <span>
          把要做的事傳給家人
          <span className="hint">{canShare ? '可以選 LINE 或訊息' : '按了會複製文字，再貼到 LINE'}</span>
        </span>
      </button>
      <p className="share-msg" aria-live="polite">
        {msg}
      </p>
    </div>
  )
}
