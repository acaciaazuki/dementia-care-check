import { describe, expect, it } from 'vitest'
import { QUESTIONS, answerLabel, editAnswer, isComplete, visibleQuestions, type Answers, type Question } from '../questions'

const values = (q: Question): (string | number)[] => (q.kind === 'number' ? [50, 60, 78, 85] : q.options!.map((o) => o.value))

// 沒答過的題目都選第 pick 個答案，直到答完
function finish(start: Answers, pick: number): Answers {
  let a = start
  for (let i = 0; i < 30; i++) {
    const q = visibleQuestions(a).find((x) => a[x.id] === undefined)
    if (!q) return a
    const v = values(q)
    a = editAnswer(a, q.id, v[pick % v.length]).draft
  }
  throw new Error('題目問不完')
}

describe('修改答案', () => {
  it('每一題都能改成任何一個答案，改完可以看結果', () => {
    for (const pick of [0, 1, 2, 3]) {
      const original = finish({}, pick)
      for (const q of visibleQuestions(original)) {
        for (const value of values(q)) {
          const first = editAnswer(original, q.id, value)
          // 只會多問原本沒答過的題目
          if (first.nextId) expect(original[first.nextId]).toBeUndefined()
          const edited = finish(first.draft, pick)
          expect(isComplete(edited)).toBe(true)
          expect(edited[q.id]).toBe(value)
          for (const v of visibleQuestions(edited)) expect(answerLabel(v, edited)).not.toBe('')
        }
      }
    }
  })

  it('只改一題時，其他答案都留著', () => {
    const original = finish({}, 0)
    const last = QUESTIONS[QUESTIONS.length - 1].id
    expect(editAnswer(original, last, 'no')).toEqual({ draft: { ...original, [last]: 'no' }, nextId: undefined })
  })
})
