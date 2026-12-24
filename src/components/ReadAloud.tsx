import { useEffect, useState } from 'react'
import { SpeakerIcon, StopIcon } from './icons'

// 用瀏覽器內建的語音把目前頁面唸出來。本站不會收到任何資料；
// 優先用裝置本機的語音，有些瀏覽器的線上語音會由該廠商朗讀（見隱私權政策）。
// 收起來的內容（例如資料來源）不會唸。
function pageText(): string {
  const root = document.querySelector<HTMLElement>('main .page, main .home')
  if (!root) return ''
  return root.innerText
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !/^(唸給我聽|停止朗讀)$/.test(l))
    .map((l) => (/[。！？：，、；]$/.test(l) ? l : `${l}。`))
    .join('\n')
}

function chunks(text: string): string[] {
  // 長句子分段唸，部分瀏覽器一次唸太長會中斷
  const parts = text.split(/(?<=[。！？\n])/)
  const out: string[] = []
  let cur = ''
  for (const p of parts) {
    if ((cur + p).length > 120 && cur) {
      out.push(cur)
      cur = ''
    }
    cur += p
  }
  if (cur.trim()) out.push(cur)
  return out
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  const tw = voices.filter((v) => v.lang.replace('_', '-') === 'zh-TW')
  const zh = voices.filter((v) => v.lang.startsWith('zh'))
  return tw.find((v) => v.localService) ?? tw[0] ?? zh.find((v) => v.localService) ?? zh[0]
}

export default function ReadAloud() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    if (!supported) return
    const stop = () => {
      window.speechSynthesis.cancel()
      setSpeaking(false)
    }
    window.addEventListener('hashchange', stop)
    return () => {
      window.removeEventListener('hashchange', stop)
      window.speechSynthesis.cancel()
    }
  }, [supported])

  if (!supported) return null

  const start = () => {
    const synth = window.speechSynthesis
    synth.cancel()
    const list = chunks(pageText())
    if (!list.length) return
    const voice = pickVoice()
    list.forEach((t, i) => {
      const u = new SpeechSynthesisUtterance(t)
      u.lang = 'zh-TW'
      u.rate = 0.9
      if (voice) u.voice = voice
      if (i === list.length - 1) u.onend = () => setSpeaking(false)
      u.onerror = () => setSpeaking(false)
      synth.speak(u)
    })
    setSpeaking(true)
  }

  const stop = () => {
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  return (
    <button className={`read-btn${speaking ? ' on' : ''}`} onClick={speaking ? stop : start} aria-pressed={speaking}>
      {speaking ? <StopIcon /> : <SpeakerIcon />}
      <span>{speaking ? '停止朗讀' : '唸給我聽'}</span>
    </button>
  )
}
