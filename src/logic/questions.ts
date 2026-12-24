import type { IncomeGroup, Stage } from '../data/info'

export type YesNo = 'yes' | 'no' | 'unsure'

export interface Answers {
  diagnosed?: YesNo
  symptoms?: YesNo
  stage?: Stage
  age?: number
  indigenous?: YesNo
  disabilityCard?: YesNo
  needsHelp?: YesNo
  inHospital?: YesNo
  income?: IncomeGroup
  subsidy?: YesNo
  hasCarer?: YesNo
  wantCarer?: YesNo
  usedLtc6m?: YesNo
  carerTired?: YesNo
}

export type QuestionId = keyof Answers

export interface Option {
  label: string
  value: string
  hint?: string
}

export interface Question {
  id: QuestionId
  title: string
  help?: string
  kind: 'choice' | 'number'
  options?: Option[]
  unit?: string
  min?: number
  max?: number
  // 這一題要不要問（依前面的答案）
  when?: (a: Answers) => boolean
}

const YES_NO: Option[] = [
  { label: '是', value: 'yes' },
  { label: '否', value: 'no' },
]
const YES_NO_UNSURE: Option[] = [...YES_NO, { label: '不知道', value: 'unsure' }]

export const QUESTIONS: Question[] = [
  {
    id: 'diagnosed',
    title: '醫生已經說過是「失智症」了嗎？',
    help: '指被照顧的人（也可能是您自己）。',
    kind: 'choice',
    options: YES_NO_UNSURE,
  },
  {
    id: 'symptoms',
    title: '最近常常忘記剛發生的事、一直重複問同樣的問題，或在熟悉的地方迷路嗎？',
    kind: 'choice',
    options: YES_NO,
    when: (a) => a.diagnosed !== 'yes',
  },
  {
    id: 'stage',
    title: '醫生說的失智程度是哪一種？',
    help: '看診單或診斷書上可能寫 CDR 分數。不知道也沒關係。',
    kind: 'choice',
    options: [
      { label: '極輕度', value: 'veryMild', hint: 'CDR 0.5 分' },
      { label: '輕度', value: 'mild', hint: 'CDR 1 分' },
      { label: '中度', value: 'moderate', hint: 'CDR 2 分' },
      { label: '重度', value: 'severe', hint: 'CDR 3 分' },
      { label: '不知道', value: 'unknown' },
    ],
    when: (a) => a.diagnosed === 'yes',
  },
  {
    id: 'age',
    title: '被照顧的人今年幾歲？',
    help: '請輸入數字，例如 78。',
    kind: 'number',
    unit: '歲',
    min: 1,
    max: 120,
  },
  {
    id: 'indigenous',
    title: '是原住民嗎？',
    kind: 'choice',
    options: YES_NO,
    when: (a) => a.age !== undefined && a.age >= 55 && a.age < 65,
  },
  {
    id: 'disabilityCard',
    title: '有「身心障礙證明」嗎？',
    help: '就是以前說的殘障手冊。',
    kind: 'choice',
    options: YES_NO_UNSURE,
  },
  {
    id: 'needsHelp',
    title: '吃飯、洗澡、穿衣服、上廁所或走路，需要別人幫忙嗎？',
    help: '只要其中一件需要幫忙，就選「是」。',
    kind: 'choice',
    options: YES_NO,
  },
  {
    id: 'inHospital',
    title: '現在正在住院嗎？',
    kind: 'choice',
    options: YES_NO,
  },
  {
    id: 'income',
    title: '有沒有政府的「低收入戶」或「中低收入戶」證明？',
    help: '這是向區公所（鄉鎮市公所）申請、政府審核通過的身分，會影響自己要付多少錢。不確定就按「不知道」，照管中心會幫你查。',
    kind: 'choice',
    options: [
      { label: '有，低收入戶', value: 'low' },
      { label: '有，中低收入戶', value: 'midlow' },
      { label: '都沒有', value: 'none' },
      { label: '不知道', value: 'unknown' },
    ],
  },
  {
    id: 'subsidy',
    title: '每個月有沒有領政府的「老人生活津貼」或「身心障礙生活補助」？',
    help: '這兩種是政府每個月匯到帳戶的錢，正式名稱是「中低收入老人生活津貼」和「身心障礙者生活補助」。領國民年金、老農津貼不算。',
    kind: 'choice',
    options: YES_NO_UNSURE,
    when: (a) => a.income === 'none' || a.income === 'unknown',
  },
  {
    id: 'hasCarer',
    title: '家裡已經請了外籍看護嗎？',
    kind: 'choice',
    options: YES_NO,
  },
  {
    id: 'wantCarer',
    title: '想要申請外籍看護嗎？',
    kind: 'choice',
    options: YES_NO_UNSURE,
    when: (a) => a.hasCarer === 'no',
  },
  {
    id: 'usedLtc6m',
    title: '已經用政府補助的居家照顧、日間照顧或家庭托顧，連續 6 個月以上了嗎？',
    kind: 'choice',
    options: YES_NO_UNSURE,
    // 80 歲以上、或已確診輕度以上失智，本來就不用巴氏量表，不必再問
    when: (a) =>
      a.hasCarer === 'no' &&
      a.wantCarer !== 'no' &&
      (a.age ?? 0) < 80 &&
      !(a.diagnosed === 'yes' && (a.stage === 'mild' || a.stage === 'moderate' || a.stage === 'severe')),
  },
  {
    id: 'carerTired',
    title: '照顧的人常常覺得很累、睡不好或壓力很大嗎？',
    kind: 'choice',
    options: YES_NO,
  },
]

export function visibleQuestions(a: Answers): Question[] {
  return QUESTIONS.filter((q) => !q.when || q.when(a))
}

// 改了前面的答案後，把不再需要的答案清掉
export function pruneAnswers(a: Answers): Answers {
  const out: Answers = { ...a }
  for (const q of QUESTIONS) {
    if (q.when && !q.when(out)) delete out[q.id]
  }
  return out
}

export function isComplete(a: Answers): boolean {
  return visibleQuestions(a).every((q) => a[q.id] !== undefined)
}

// 把答案寫成畫面上的字
export function answerLabel(q: Question, a: Answers): string {
  const value = a[q.id]
  if (q.kind === 'number') return `${value} ${q.unit ?? ''}`.trim()
  return q.options?.find((o) => o.value === value)?.label ?? ''
}

// 修改其中一題。改完如果多出沒答過的題目，nextId 就是下一題；沒有 nextId 才算改好
export function editAnswer(draft: Answers, id: QuestionId, value: string | number): { draft: Answers; nextId?: QuestionId } {
  const next = pruneAnswers({ ...draft, [id]: value })
  return { draft: next, nextId: visibleQuestions(next).find((q) => next[q.id] === undefined)?.id }
}
