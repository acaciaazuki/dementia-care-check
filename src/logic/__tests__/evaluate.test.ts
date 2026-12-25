import { describe, expect, it } from 'vitest'
import { carerPaths, evaluate, incomeGroup, ltcBasis } from '../evaluate'
import { isComplete, pruneAnswers, visibleQuestions, type Answers } from '../questions'

const base: Answers = {
  diagnosed: 'yes', stage: 'mild', age: 78, disabilityCard: 'no', needsHelp: 'yes',
  inHospital: 'no', income: 'none', subsidy: 'no', hasCarer: 'no', wantCarer: 'yes', usedLtc6m: 'no', carerTired: 'yes',
}
const sec = (a: Answers, id: string) => evaluate(a).sections.find((s) => s.id === id)

describe('長照資格', () => {
  it('確診失智、需要幫忙 → 很可能可以（不限年齡）', () => {
    expect(sec({ ...base, age: 45 }, 'ltc')?.status).toBe('likely')
    expect(ltcBasis({ ...base, age: 45 })).toContain('已確診失智症（不限年齡）')
  })
  it('未確診、60 歲、無證明 → 還差條件', () => {
    const a: Answers = { ...base, diagnosed: 'no', symptoms: 'yes', stage: undefined, age: 60, indigenous: 'no' }
    expect(sec(a, 'ltc')?.status).toBe('maybe')
    expect(sec(a, 'diagnosis')?.status).toBe('likely')
  })
  it('原住民 58 歲符合', () => {
    expect(ltcBasis({ diagnosed: 'no', age: 58, indigenous: 'yes' })).toContain('55 歲以上的原住民')
  })
  it('不需要幫忙也沒確診 → 目前還不符合', () => {
    expect(sec({ ...base, diagnosed: 'no', symptoms: 'no', needsHelp: 'no', age: 70 }, 'ltc')?.status).toBe('notYet')
  })
})

describe('外籍看護', () => {
  it('80 歲以上免評', () => expect(carerPaths({ age: 82 }).status).toBe('likely'))
  it('輕度失智免評', () => expect(carerPaths({ age: 70, stage: 'mild' }).status).toBe('likely'))
  it('極輕度、未滿 80、沒用長照 → 要評估', () => expect(carerPaths({ age: 70, stage: 'veryMild', usedLtc6m: 'no' }).status).toBe('maybe'))
  it('已有外籍看護 → 不顯示申請段落', () => expect(sec({ ...base, hasCarer: 'yes', wantCarer: undefined }, 'carer')).toBeUndefined())
})

describe('自付比例', () => {
  it('低收入', () => expect(incomeGroup({ income: 'low' })).toBe('low'))
  it('有生活津貼', () => expect(incomeGroup({ income: 'none', subsidy: 'yes' })).toBe('subsidy'))
  it('一般', () => expect(incomeGroup({ income: 'none', subsidy: 'no' })).toBe('none'))
})

describe('問題流程', () => {
  it('確診的人不問症狀，問程度', () => {
    const ids = visibleQuestions({ diagnosed: 'yes' }).map((q) => q.id)
    expect(ids).toContain('stage')
    expect(ids).not.toContain('symptoms')
  })
  it('改答案後清掉不需要的', () => {
    const a = pruneAnswers({ ...base, diagnosed: 'no' })
    expect(a.stage).toBeUndefined()
  })
  it('80 歲以上不問長照 6 個月', () => {
    expect(visibleQuestions({ ...base, age: 85 }).map((q) => q.id)).not.toContain('usedLtc6m')
  })
  it('輕度以上失智不問長照 6 個月', () => {
    expect(visibleQuestions({ ...base, stage: 'mild' }).map((q) => q.id)).not.toContain('usedLtc6m')
    expect(visibleQuestions({ ...base, stage: 'veryMild' }).map((q) => q.id)).toContain('usedLtc6m')
  })
  it('完整答案', () => expect(isComplete({ ...base, stage: 'veryMild' })).toBe(true))
})

import { payExample } from '../../data/info'
describe('payExample', () => {
  it('一般家庭第 2 級最多付 1,603 元', () => {
    const ex = payExample('none')
    expect(ex.rows[0]).toEqual(['第 2 級', '10,020 元', '1,603 元'])
  })
  it('低收入戶大多不用付', () => {
    expect(payExample('low').rows[0][2]).toBe('大多不用付')
  })
  it('不知道收入時列出 16% 和 5% 兩種', () => {
    expect(payExample('unknown').head).toEqual(['長照等級', '一般家庭（16%）', '有領生活津貼（5%）'])
  })
})

describe('有請外籍看護的額度', () => {
  const text = (a: Answers) => JSON.stringify(sec(a, 'ltc'))
  it('金額是原本的 30%，並說明不能用居家服務', () => {
    const t = text({ ...base, hasCarer: 'yes', wantCarer: undefined })
    expect(t).toContain('3,006 元') // 第 2 級 10,020 的 30%
    expect(t).not.toContain('10,020 元')
    expect(t).toContain('不能用照服員到家的居家服務')
  })
  it('沒有請外籍看護，金額不變', () => {
    expect(text(base)).toContain('10,020 元')
    expect(text(base)).not.toContain('30%')
  })
  it('不知道經濟狀況時也一樣算 30%', () => {
    const t = text({ ...base, hasCarer: 'yes', wantCarer: undefined, income: 'unknown', subsidy: 'unsure' })
    expect(t).toContain('3,006 元')
    expect(t).not.toContain('10,020 元')
  })
})

describe('住機構的補助', () => {
  it('中度以上才提', () => {
    expect(JSON.stringify(sec({ ...base, stage: 'severe' }, 'stage'))).toContain('15,000 元')
    expect(JSON.stringify(sec({ ...base, stage: 'mild' }, 'stage'))).not.toContain('15,000 元')
  })
})
