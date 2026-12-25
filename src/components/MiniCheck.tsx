import YesNoMark from './YesNoMark'
import { useState, type ReactNode } from 'react'
import { BackIcon } from './icons'

// 小型的是/否判斷：每一步一題，答完直接顯示結果
export interface MiniStep {
  q: string
  help?: string
  yes: number | ReactNode // 下一步的編號，或結果
  no: number | ReactNode
  unsureAsNo?: boolean
}

export default function MiniCheck({ steps, title }: { steps: MiniStep[]; title: string }) {
  const [path, setPath] = useState<number[]>([0])
  const [result, setResult] = useState<ReactNode | null>(null)
  const step = steps[path[path.length - 1]]

  const pick = (next: number | ReactNode) => {
    if (typeof next === 'number') setPath([...path, next])
    else setResult(next)
  }
  const back = () => {
    if (result) setResult(null)
    else if (path.length > 1) setPath(path.slice(0, -1))
  }
  const restart = () => {
    setResult(null)
    setPath([0])
  }

  return (
    <section className="card mini-check" aria-live="polite">
      <h2>{title}</h2>
      {result ? (
        <>
          {result}
          <button className="big-btn outline" onClick={restart}>
            重新判斷
          </button>
        </>
      ) : (
        <>
          <p className="question">{step.q}</p>
          {step.help && <p className="help">{step.help}</p>}
          <div className="mini-btns">
            <button className="big-btn" onClick={() => pick(step.yes)}>
              <YesNoMark value="yes" />
              是
            </button>
            <button className="big-btn outline" onClick={() => pick(step.no)}>
              <YesNoMark value="no" />
              {step.unsureAsNo ? '否／不知道' : '否'}
            </button>
          </div>
        </>
      )}
      {(path.length > 1 || result) && (
        <button className="back-btn" onClick={back}>
          <BackIcon />
          上一步
        </button>
      )}
    </section>
  )
}
