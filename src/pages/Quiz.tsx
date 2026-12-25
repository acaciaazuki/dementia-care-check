import YesNoMark from '../components/YesNoMark'
import { useState } from 'react'
import { go } from '../components/ui'
import { ArrowIcon, BackIcon } from '../components/icons'
import { useStore } from '../store/useStore'
import { pruneAnswers, visibleQuestions, type Answers, type Question } from '../logic/questions'

function firstUnanswered(a: Answers) {
  const v = visibleQuestions(a)
  const i = v.findIndex((q) => a[q.id] === undefined)
  return i === -1 ? 0 : i
}

export default function Quiz() {
  const answers = useStore((s) => s.answers)
  const setAnswer = useStore((s) => s.setAnswer)
  const [idx, setIdx] = useState(() => firstUnanswered(answers))
  const visible = visibleQuestions(answers)
  const q = visible[Math.min(idx, visible.length - 1)]

  function answer(value: string | number) {
    const next = pruneAnswers({ ...answers, [q.id]: value })
    setAnswer(q.id, value as never)
    const v = visibleQuestions(next)
    const pos = v.findIndex((x) => x.id === q.id)
    const nextIdx = v.findIndex((x, i) => i > pos && next[x.id] === undefined)
    if (nextIdx === -1) {
      go('#/result')
    } else {
      setIdx(nextIdx)
      window.scrollTo(0, 0)
    }
  }

  function back() {
    if (idx === 0) go('#/')
    else {
      setIdx(idx - 1)
      window.scrollTo(0, 0)
    }
  }

  return (
    <section className="quiz-panel">
      <div className="progress" aria-live="polite">
        第 {idx + 1} 題
      </div>
      <div className="progress-bar" aria-hidden="true">
        <div style={{ width: `${((idx + 1) / visible.length) * 100}%` }} />
      </div>
      <QuestionView key={q.id} q={q} current={answers[q.id]} onAnswer={answer} />
      <button className="back-btn" onClick={back}>
        <BackIcon />
        上一題
      </button>
    </section>
  )
}

interface QuestionViewProps {
  q: Question
  current: unknown
  onAnswer: (v: string | number) => void
  submitLabel?: string
}

export function QuestionView({ q, current, onAnswer, submitLabel = '下一題' }: QuestionViewProps) {
  const [text, setText] = useState(typeof current === 'number' ? String(current) : '')
  const [err, setErr] = useState('')

  if (q.kind === 'number') {
    const submit = () => {
      const n = Number(text.replace(/[^\d]/g, ''))
      if (!n || n < (q.min ?? 0) || n > (q.max ?? 999)) {
        setErr('請輸入正確的數字，例如 78')
        return
      }
      onAnswer(n)
    }
    return (
      <>
        <h1 className="question" id="q-title">{q.title}</h1>
        {q.help && <p className="help">{q.help}</p>}
        <input
          className="num-input"
          inputMode="numeric"
          pattern="[0-9]*"
          aria-labelledby="q-title"
          value={text}
          autoFocus
          onChange={(e) => {
            setText(e.target.value)
            setErr('')
          }}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
        />
        {err && <p className="error" role="alert">{err}</p>}
        <button className="big-btn" onClick={submit}>
          <span>{submitLabel}</span>
          <ArrowIcon />
        </button>
      </>
    )
  }

  return (
    <>
      <h1 className="question">{q.title}</h1>
      {q.help && <p className="help">{q.help}</p>}
      {q.options!.map((o) => (
        <button
          key={o.value}
          className={`big-btn answer${o.value === 'yes' ? '' : ' outline'}${current === o.value ? ' chosen' : ''}`}
          aria-pressed={current === o.value}
          onClick={() => onAnswer(o.value)}
        >
          <YesNoMark value={o.value} />
          <span>
            {current === o.value ? `✓ ${o.label}（上次選的）` : o.label}
            {o.hint && <span className="hint">{o.hint}</span>}
          </span>
        </button>
      ))}
    </>
  )
}
