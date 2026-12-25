import { CARER_RULE, FACILITY_MONTHLY, monthlyLimits, RESPITE, STAGE_LABEL, TRANSPORT, fmt, payExample, selfPay, type IncomeGroup } from '../data/info'
import type { Answers } from './questions'

export type Status = 'likely' | 'maybe' | 'notYet' | 'info'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][]; note?: string }
  | { type: 'call'; label: string; dial: string }
  | { type: 'link'; label: string; to: string } // 站內頁面（#/...）或官方網址

export interface Section {
  id: string
  status: Status
  title: string
  summary: string
  blocks: Block[]
  sources: string[]
}

export interface Result {
  sections: Section[]
  todo: string[]
}

export function incomeGroup(a: Answers): IncomeGroup {
  if (a.income === 'low' || a.income === 'midlow') return a.income
  if (a.subsidy === 'yes') return 'subsidy'
  if (a.income === 'none' && a.subsidy === 'no') return 'none'
  return 'unknown'
}

export function ltcBasis(a: Answers): string[] {
  const age = a.age ?? 0
  const r: string[] = []
  if (age >= 65) r.push('65 歲以上')
  if (a.indigenous === 'yes' && age >= 55) r.push('55 歲以上的原住民')
  if (a.disabilityCard === 'yes') r.push('有身心障礙證明')
  if (a.diagnosed === 'yes') r.push('已確診失智症（不限年齡）')
  return r
}

function ltcSection(a: Answers): Section {
  const basis = ltcBasis(a)
  const group = incomeGroup(a)
  const pay = selfPay(group)
  const hasCarer = a.hasCarer === 'yes'
  const ex = payExample(group, hasCarer)
  const money: Block[] = [
    { type: 'p', text: '照管專員到家評估後，會給一個「長照等級」（第 2 到 8 級）。等級越高，政府每個月給的照顧額度越多。' },
    ...(hasCarer ? ([{ type: 'p', text: `${CARER_RULE}下面的金額已經算成 30%。` }] as Block[]) : []),
    ...(group === 'unknown'
      ? ([{ type: 'table', head: ['長照等級', hasCarer ? '每月可用額度（30%）' : '政府每月額度'], rows: monthlyLimits(hasCarer).map((l) => [`第 ${l.level} 級`, `${fmt(l.amount)} 元`]) }] as Block[])
      : []),
    { type: 'p', text: `自己每個月大概要付多少：${pay.text}` },
    { type: 'table', head: ex.head, rows: ex.rows, note: ex.note },
    {
      type: 'list',
      items: [
        `喘息服務（讓照顧的人休息）：每年 ${fmt(RESPITE.low)} 元（2–6 級）或 ${fmt(RESPITE.high)} 元（7–8 級）`,
        `交通接送（去看醫生、復健）：每月 ${fmt(TRANSPORT[0])}–${fmt(TRANSPORT[3])} 元，看住在哪一區`,
        '輔具和居家無障礙改善：每 3 年有額度可以用（115 年 7 月起可選智慧科技輔具租賃）',
      ],
    },
  ]
  const apply: Block[] = [
    { type: 'p', text: '怎麼申請：' },
    {
      type: 'list',
      items: [
        '打 1966 長照專線（或找縣市長期照顧管理中心），說要申請長照',
        ...(a.inHospital === 'yes' ? ['正在住院：可以直接找醫院的「出院準備服務」，出院前就幫你接好長照'] : []),
        '照管專員（照管中心派來的人）會到家裡評估',
        '個管師（幫你排服務的人）和你一起決定要用哪些服務',
      ],
    },
    { type: 'call', label: '打 1966 申請長照', dial: '1966' },
    { type: 'link', label: '到家評估會做什麼、要準備什麼', to: '#/guide?topic=visit' },
  ]

  if (hasCarer) {
    apply.push({ type: 'p', text: '家裡有外籍看護也可以申請長照，但能用的額度和服務比較少，看下面的說明。114 年 9 月 1 日起，日間照顧和家庭托顧也可以用。' })
  }

  if (a.needsHelp === 'yes' && basis.length > 0) {
    return {
      id: 'ltc',
      status: 'likely',
      title: '長照服務',
      summary: `很可能可以申請。符合的條件：${basis.join('、')}，而且生活需要別人幫忙。`,
      blocks: [...apply, ...money],
      sources: ['ltcLaw', 'ltcApply', 'ltcAmounts', 'ltcIntro', ...(hasCarer ? ['ltcNews'] : [])],
    }
  }
  if (a.needsHelp === 'yes') {
    const blocks: Block[] = [
      { type: 'p', text: '長照的申請條件是「生活需要別人幫忙」，再加上下面任何一項：65 歲以上、55 歲以上原住民、有身心障礙證明、或確診失智症（115 年 1 月 1 日起，49 歲以下確診也可以申請）。' },
    ]
    if (a.diagnosed !== 'yes') blocks.push({ type: 'p', text: '目前還差「確診」這一步。先去看醫生，確診失智症後就可以申請。' })
    if (a.disabilityCard === 'unsure') blocks.push({ type: 'p', text: '如果其實有身心障礙證明，也可以直接申請。' })
    blocks.push(...apply)
    return {
      id: 'ltc',
      status: 'maybe',
      title: '長照服務',
      summary: '還差一個條件。確診失智症或拿到身心障礙證明後，就可以申請。',
      blocks,
      sources: ['ltcLaw', 'ltcApply'],
    }
  }
  if (a.diagnosed === 'yes') {
    return {
      id: 'ltc',
      status: 'maybe',
      title: '長照服務',
      summary: '可以打 1966 申請評估看看。日常生活還能自己來，不一定會評到第 2 級，但照管專員會一起看記憶和照顧需要。',
      blocks: [
        { type: 'p', text: '長照要評估到「第 2 級以上」才會給付。評到的等級不夠時，照管中心會轉介失智共同照護中心，繼續有人幫你。' },
        ...apply,
        ...money,
      ],
      sources: ['ltcLaw', 'dementia1966', 'ltcApply', 'ltcAmounts', 'ltcIntro'],
    }
  }
  return {
    id: 'ltc',
    status: 'notYet',
    title: '長照服務',
    summary: '現在可能還用不到。長照是給生活需要別人幫忙的人；以後需要時再申請就好。',
    blocks: [
      { type: 'p', text: '如果狀況變了，例如洗澡、上廁所開始需要人幫忙，就可以打 1966 申請。' },
      { type: 'call', label: '打 1966 問問看', dial: '1966' },
    ],
    sources: ['ltcLaw'],
  }
}

function diagnosisSection(a: Answers): Section | null {
  if (a.diagnosed === 'yes') return null
  if (a.symptoms === 'yes') {
    return {
      id: 'diagnosis',
      status: 'likely',
      title: '先去看醫生',
      summary: '有記憶變差的狀況，建議儘快就醫檢查。確診後能用的資源會多很多。',
      blocks: [
        {
          type: 'list',
          items: [
            '可以掛神經內科、精神科，或醫院的失智症門診',
            '不知道去哪裡看：各縣市「失智共同照護中心」可以幫還沒確診的人安排就醫',
            '看診時可以請醫生寫診斷書，之後申請長照、身障證明、外籍看護都會用到',
          ],
        },
        { type: 'call', label: '打失智症關懷專線 0800-474-580', dial: '0800474580' },
        { type: 'link', label: '找附近的失智共照中心', to: '#/nearby?type=dementia-center' },
        { type: 'link', label: '看醫生前要準備什麼', to: '#/guide?topic=diagnose' },
      ],
      sources: ['dementiaPlan', 'dementia1966', 'hotlines', 'dementiaManual'],
    }
  }
  return {
    id: 'diagnosis',
    status: 'info',
    title: '記憶狀況',
    summary: '目前沒有明顯的記憶問題。如果以後常忘東忘西、迷路或個性改變，再去看醫生。',
    blocks: [
      { type: 'p', text: '衛福部有「失智症簡易辨識問卷」，例如問今天是幾月幾日、現在在哪裡。答不出來時，建議到醫院進一步檢查。' },
      { type: 'link', label: '看失智症的十大警訊', to: '#/guide?topic=signs' },
    ],
    sources: ['dementia1966'],
  }
}

function stageSection(a: Answers): Section | null {
  if (a.diagnosed !== 'yes') return null
  const stage = a.stage ?? 'unknown'
  const common: Block[] = [
    { type: 'p', text: '失智共同照護中心：已確診的人和家屬都可以找，有個案管理師幫你在不同階段安排醫療和照顧。' },
    { type: 'p', text: '失智社區服務據點：給疑似、極輕度、輕度失智的人，有動腦活動、一起吃飯，也有照顧者課程和支持團體。' },
    { type: 'link', label: stage === 'unknown' ? '依失智程度看照護資源' : `看${STAGE_LABEL[stage]}失智能用的照護資源`, to: stage === 'unknown' ? '#/stages' : `#/stages?stage=${stage}` },
    { type: 'link', label: '找附近的失智據點、共照中心', to: '#/nearby' },
  ]
  if (stage === 'unknown') {
    return {
      id: 'stage',
      status: 'info',
      title: '依失智程度能用的資源',
      summary: '下次看診時可以問醫生「失智程度」或「CDR 分數」，就能知道適合哪些服務。',
      blocks: common,
      sources: ['dementiaPlan', 'dementia1966'],
    }
  }
  const facility: Block[] =
    stage === 'moderate' || stage === 'severe'
      ? [
          { type: 'p', text: `家裡照顧不來，要住機構時：長照等級第 4 級以上，或有中度以上的身心障礙證明，每個月最多補助 ${fmt(FACILITY_MONTHLY)} 元。` },
          { type: 'link', label: '看住機構的補助怎麼申請', to: '#/guide?topic=facility' },
        ]
      : []
  return {
    id: 'stage',
    status: 'info',
    title: `${STAGE_LABEL[stage]}失智可以用的資源`,
    summary: `衛福部有整理${STAGE_LABEL[stage]}失智適合用的照護資源。打開「看詳細說明」，點按鈕就能看，也能找附近哪裡有。`,
    blocks: [...common, ...facility],
    sources: ['dementia1966', 'dementiaPlan', ...(facility.length ? ['facilitySubsidy'] : [])],
  }
}

function disabilitySection(a: Answers): Section {
  if (a.disabilityCard === 'yes') {
    return {
      id: 'disability',
      status: 'info',
      title: '身心障礙證明',
      summary: '已經有證明了。證明到期前 90 天起，可以申請重新鑑定。',
      blocks: [{ type: 'link', label: '看身障證明怎麼申請、怎麼換', to: '#/disability' }],
      sources: ['disability'],
    }
  }
  if (a.diagnosed === 'yes') {
    return {
      id: 'disability',
      status: 'maybe',
      title: '身心障礙證明',
      summary: '可以去申請鑑定。失智症經過治療後仍影響生活，就可能拿到身障證明。',
      blocks: [
        { type: 'p', text: '有了證明，申請長照就不受年齡限制；失智程度達中度以上，申請外籍看護也可以不用做巴氏量表。鑑定本身免費。' },
        { type: 'link', label: '看申請步驟', to: '#/disability' },
      ],
      sources: ['disability', 'ltcLaw', 'carer80'],
    }
  }
  return {
    id: 'disability',
    status: 'notYet',
    title: '身心障礙證明',
    summary: '要先看醫生、經過治療後仍影響生活，才能申請鑑定。',
    blocks: [{ type: 'link', label: '看申請條件和步驟', to: '#/disability' }],
    sources: ['disability'],
  }
}

export function carerPaths(a: Answers): { status: Status; reasons: string[] } {
  const age = a.age ?? 0
  const reasons: string[] = []
  if (age >= 80) reasons.push('80 歲以上：只要帶身分證明文件就能申請，不用巴氏量表（114 年 8 月 1 日起）')
  if (a.stage === 'moderate' || a.stage === 'severe') reasons.push('失智中度以上（CDR 2 分以上）：用醫生診斷或身障證明申請，不用巴氏量表')
  if (a.stage === 'mild') reasons.push('輕度失智（CDR 1 分）：用神經科或精神科醫生的診斷申請，不用巴氏量表')
  if (a.usedLtc6m === 'yes') reasons.push('已用政府補助的照顧服務連續 6 個月以上：可以用長照紀錄申請，不用巴氏量表')
  return { status: reasons.length ? 'likely' : 'maybe', reasons }
}

function carerSection(a: Answers): Section | null {
  if (a.hasCarer === 'yes') return null
  if (a.wantCarer === 'no') return null
  const { status, reasons } = carerPaths(a)
  if (status === 'likely') {
    return {
      id: 'carer',
      status: 'likely',
      title: '外籍看護（巴氏量表）',
      summary: '很可能可以申請，而且不用做巴氏量表。',
      blocks: [
        { type: 'list', items: reasons },
        { type: 'p', text: '申請要先在「台灣就業通」做國內求才登記，再向勞動部申請招募許可，也可以請仲介幫忙。' },
        { type: 'call', label: '打 1955 問外籍看護申請', dial: '1955' },
        { type: 'link', label: '看外籍看護、巴氏量表完整說明', to: '#/barthel' },
      ],
      sources: ['carer80', 'carerQualify'],
    }
  }
  return {
    id: 'carer',
    status: 'maybe',
    title: '外籍看護（巴氏量表）',
    summary: '需要先到指定醫院做專業評估（巴氏量表）。未滿 80 歲要被評為「需要全日照護」才能申請。',
    blocks: [
      { type: 'p', text: '評估費用大約 1,500 元。另外，確診輕度以上失智、或使用長照照顧服務滿 6 個月，也可以不用做巴氏量表。' },
      { type: 'link', label: '看巴氏量表怎麼申請', to: '#/barthel' },
    ],
    sources: ['carer80', 'carerQualify', 'carerExempt'],
  }
}

function carerSupportSection(a: Answers): Section {
  const tired = a.carerTired === 'yes'
  return {
    id: 'support',
    status: tired ? 'likely' : 'info',
    title: '照顧的人也需要被照顧',
    summary: tired ? '照顧很辛苦，你不是一個人。可以申請喘息服務，也有專線可以聊聊。' : '照顧的路很長，累的時候記得有人可以幫忙。',
    blocks: [
      {
        type: 'list',
        items: [
          '喘息服務：通過長照評估就能用，請照服員到家或送到機構幾天，讓你休息',
          '失智據點有家屬照顧課程和支持團體',
          '家庭照顧者支持服務：照顧技巧指導、心理支持',
        ],
      },
      { type: 'call', label: '家庭照顧者關懷專線 0800-507-272', dial: '0800507272' },
      ...(tired ? [{ type: 'call', label: '安心專線 1925（24 小時）', dial: '1925' } as Block] : []),
    ],
    sources: ['ltcIntro', 'dementia1966', 'hotlines'],
  }
}

export function evaluate(a: Answers): Result {
  const sections = [
    diagnosisSection(a),
    ltcSection(a),
    stageSection(a),
    carerSection(a),
    disabilitySection(a),
    carerSupportSection(a),
  ].filter((s): s is Section => s !== null)

  const todo: string[] = []
  if (a.diagnosed !== 'yes' && a.symptoms === 'yes') todo.push('去醫院神經內科、精神科或失智症門診檢查')
  const ltc = sections.find((s) => s.id === 'ltc')
  if (ltc && ltc.status !== 'notYet') todo.push(a.inHospital === 'yes' ? '找醫院出院準備服務，或打 1966 申請長照評估' : '打 1966 申請長照評估')
  if (a.diagnosed === 'yes') todo.push('找附近的失智共同照護中心或失智據點')
  if (a.diagnosed === 'yes' && a.disabilityCard !== 'yes') todo.push('到戶籍地的區公所（或上網）申請身心障礙鑑定')
  const carer = sections.find((s) => s.id === 'carer')
  if (carer?.status === 'likely') todo.push('想請外籍看護：打 1955 或到台灣就業通辦理')
  if (carer?.status === 'maybe') todo.push('想請外籍看護：到指定醫院做巴氏量表評估')
  return { sections, todo }
}
