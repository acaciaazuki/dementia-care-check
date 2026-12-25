import YesNoMark from '../components/YesNoMark'
import { useState } from 'react'
import { BigLink, PageHeader, go } from '../components/ui'
import { BackIcon, EditIcon, QuizIcon } from '../components/icons'
import { QUESTIONS, answerLabel, editAnswer, isComplete, visibleQuestions, type Answers, type QuestionId } from '../logic/questions'
import { useStore } from '../store/useStore'
import { QuestionView } from './Quiz'

/** 正在改的那一題。改到一半的答案只放在 draft，全部答完才存，中途離開原本的答案都還在 */
interface Asking {
  id: QuestionId
  first: boolean
  draft: Answers
}

/** 列出答過的每一題，按哪一題就改哪一題 */
export default function EditAnswers() {
  const answers = useStore((s) => s.answers)
  const [asking, setAsking] = useState<Asking | null>(null)
  const [changed, setChanged] = useState(false)

  if (!isComplete(answers)) {
    return (
      <>
        <PageHeader title="還沒做完檢測" tone="sky" Icon={QuizIcon} />
        <BigLink to="#/check">繼續回答問題</BigLink>
      </>
    )
  }

  function show(next: Asking | null) {
    setAsking(next)
    window.scrollTo(0, 0)
  }

  if (asking) {
    const { id, first, draft } = asking
    return (
      <section className="quiz-panel">
        <div className="progress">{first ? '修改這一題' : '改了答案後，要再多回答這一題'}</div>
        <QuestionView
          key={id}
          q={QUESTIONS.find((q) => q.id === id)!}
          current={draft[id]}
          submitLabel="改好了"
          onAnswer={(value) => {
            const next = editAnswer(draft, id, value)
            if (next.nextId) {
              show({ id: next.nextId, first: false, draft: next.draft })
              return
            }
            if (!first || answers[id] !== value) setChanged(true)
            useStore.setState({ answers: next.draft })
            show(null)
          }}
        />
        <button className="back-btn" onClick={() => show(null)}>
          <BackIcon />
          不改了，回到答案
        </button>
      </section>
    )
  }

  const done = (
    <button className="big-btn" onClick={() => go('#/result')}>
      {changed ? '看新的結果' : '回到結果'}
    </button>
  )

  return (
    <>
      <PageHeader title="修改答案" lead="想改哪一題，就按那一題。" tone="sky" Icon={EditIcon} />
      {changed && (
        <div className="edited-box">
          <p role="status">✓ 答案改好了。還要改的話，再按那一題。</p>
          {done}
        </div>
      )}
      <ol className="answer-list">
        {visibleQuestions(answers).map((q) => (
          <li key={q.id}>
            <button className="answer-row" onClick={() => show({ id: q.id, first: true, draft: answers })}>
              <span className="answer-row-text">
                <span>{q.title}</span>
                <b className="yn-inline">
                  <YesNoMark value={answers[q.id]} />
                  {answerLabel(q, answers)}
                </b>
              </span>
              <span className="answer-row-edit">修改</span>
            </button>
          </li>
        ))}
      </ol>
      {done}
    </>
  )
}
