import { useEffect, useState } from 'react'
import { BigLink, Blocks, Disclaimer, PageHeader, SourceList, STATUS_LABEL, go } from '../components/ui'
import { ShareResult } from '../components/Share'
import { EditIcon, PrinterIcon, QuizIcon, RefreshIcon, ResultIcon, SaveIcon } from '../components/icons'
import { CHECKED_DATE } from '../data/sources'
import { evaluate } from '../logic/evaluate'
import { isComplete } from '../logic/questions'
import { useStore } from '../store/useStore'

export default function Result() {
  const answers = useStore((s) => s.answers)
  const saveResult = useStore((s) => s.saveResult)
  const resetAnswers = useStore((s) => s.resetAnswers)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    // 列印時把收合的內容全部打開
    const open = () => document.querySelectorAll('details').forEach((d) => d.setAttribute('open', ''))
    window.addEventListener('beforeprint', open)
    return () => window.removeEventListener('beforeprint', open)
  }, [])

  if (!isComplete(answers)) {
    return (
      <>
        <PageHeader title="還沒做完檢測" tone="sky" Icon={QuizIcon} />
        <BigLink to="#/check">繼續回答問題</BigLink>
      </>
    )
  }

  const { sections, todo } = evaluate(answers)
  const top = todo.slice(0, 3)
  const more = todo.slice(3)
  const allSources = sections.flatMap((s) => s.sources)

  return (
    <>
      <PageHeader title="檢測結果" lead="依照你的回答，整理出可以申請的服務和下一步。" tone="mint" Icon={ResultIcon} />
      <Disclaimer />

      <section className="todo-box">
        <h2>接下來最重要的 {top.length} 件事</h2>
        <ol className="todo">
          {top.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        {more.length > 0 && (
          <details className="todo-more">
            <summary>還有 {more.length} 件可以做的事</summary>
            <ol className="todo" start={top.length + 1}>
              {more.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </details>
        )}
        <a className="todo-link" href="#/guide?topic=visit">
          到家評估要準備什麼？點這裡看
        </a>
      </section>

      <ShareResult todo={todo} />

      <h2 className="result-heading">每一項的結果</h2>
      <p className="result-lead">點「看詳細說明」可以看怎麼申請、要付多少錢。</p>

      {sections.map((s) => (
        <section key={s.id} className={`card result-card ${s.status}`}>
          <span className={`badge ${s.status}`}>{STATUS_LABEL[s.status]}</span>
          <h2>{s.title}</h2>
          <p className="summary">{s.summary}</p>
          <details>
            <summary>看詳細說明</summary>
            <Blocks blocks={s.blocks} />
          </details>
        </section>
      ))}

      <SourceList ids={allSources} />
      <p className="sources">規定查證日期：{CHECKED_DATE}。</p>

      <div className="no-print action-grid">
        <button className="big-btn" onClick={() => window.print()}>
          <PrinterIcon />
          <span>印出結果（可帶去照管中心或醫院）</span>
        </button>
        <button
          className="big-btn outline"
          disabled={saved}
          onClick={() => {
            saveResult(`${new Date().toLocaleDateString('zh-TW')} 的檢測`)
            setSaved(true)
          }}
        >
          <SaveIcon />
          <span>{saved ? '✓ 已存到「我的紀錄」' : '存下這次結果'}</span>
        </button>
        <button className="big-btn outline" onClick={() => go('#/edit')}>
          <EditIcon />
          <span>修改答案</span>
        </button>
        <button
          className="big-btn outline"
          onClick={() => {
            resetAnswers()
            go('#/check')
          }}
        >
          <RefreshIcon />
          <span>重新檢測（幫另一位家人）</span>
        </button>
      </div>
    </>
  )
}
