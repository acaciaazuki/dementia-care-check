// 規定內容。每一項後面都標了資料來源（見 sources.ts）。

export interface Hotline {
  name: string
  number: string
  dial: string
  hours: string
  what: string
  source: string
}

export const HOTLINES: Hotline[] = [
  { name: '長照專線', number: '1966', dial: '1966', hours: '週一到週五 8:30–12:00、13:30–17:30', what: '申請長照服務、問長照問題', source: 'hotlines' },
  { name: '失智症關懷專線', number: '0800-474-580', dial: '0800474580', hours: '週一到週五 9:00–21:00', what: '失智症照顧問題、心情支持', source: 'hotlines' },
  { name: '家庭照顧者關懷專線', number: '0800-507-272', dial: '0800507272', hours: '週一到週五 9:00–18:00', what: '照顧的人很累、需要人聽你說', source: 'hotlines' },
  { name: '安心專線', number: '1925', dial: '1925', hours: '每天 24 小時', what: '心情很差、想找人說話', source: 'hotlines' },
  { name: '福利諮詢專線', number: '1957', dial: '1957', hours: '每天 8:00–22:00', what: '低收入戶、補助等社會福利問題', source: 'hotlines' },
]

export const EMERGENCY_NOTE = '家人走失或有危險時，請馬上打 110 或 119。'

// 照顧及專業服務每月額度（元）。來源：ltcAmounts
export const LTC_MONTHLY: { level: number; amount: number }[] = [
  { level: 2, amount: 10020 },
  { level: 3, amount: 15460 },
  { level: 4, amount: 18580 },
  { level: 5, amount: 24100 },
  { level: 6, amount: 28070 },
  { level: 7, amount: 32090 },
  { level: 8, amount: 36180 },
]

// 有請外籍看護的家庭：每月額度只能用 30%，而且只能用在照服員到家的居家照顧以外的服務（到宅沐浴車例外）。
// 來源：ltcLaw 第 10 條
export const CARER_SHARE = 30
export const CARER_RULE = `有請外籍看護的家庭，每月額度只能用 ${CARER_SHARE}%，可以用在日間照顧、家庭托顧、專業服務，不能用照服員到家的居家服務（到宅沐浴車例外）。`
export const monthlyLimits = (hasCarer = false) =>
  hasCarer ? LTC_MONTHLY.map((l) => ({ level: l.level, amount: Math.floor((l.amount * CARER_SHARE) / 100) })) : LTC_MONTHLY

// 住宿式機構的補助。來源：facilitySubsidy（115 到 117 年適用）
export const FACILITY_MONTHLY = 15000

// 喘息服務每年額度。來源：ltcIntro
export const RESPITE = { low: 32340, high: 48510 } // 2–6 級、7–8 級

// 交通接送每月額度依居住地區分四區。來源：ltcAmounts
export const TRANSPORT = [1680, 1840, 2000, 2400]

export type IncomeGroup = 'low' | 'midlow' | 'subsidy' | 'none' | 'unknown'

// 照顧及專業服務、喘息服務的自付比例。來源：ltcLaw 第 14 條、ltcIntro
export function selfPay(income: IncomeGroup): { text: string; percent: string } {
  switch (income) {
    case 'low':
    case 'midlow':
      return { percent: '0%', text: '低收入戶、中低收入戶，照顧服務和喘息服務大多不用自己付錢。' }
    case 'subsidy':
      return { percent: '0% 或 5%', text: '有領老人生活津貼或身心障礙生活補助，照顧服務自己付 5%，有些人不用付，由照管中心核定。' }
    case 'none':
      return { percent: '16%', text: '一般家庭，照顧服務和喘息服務自己付 16%，其他 84% 由政府付。' }
    default:
      return { percent: '0%–16%', text: '自己要付多少，看家裡的經濟狀況：低收入、中低收入大多不用付，一般家庭付 16%。照管中心會幫你確認。' }
  }
}

// 自己每月最多付多少（用滿當月照顧服務額度時）。比例依 ltcAmounts 附表五：第一類（低收、中低收）0%、第二類 5%、第三類（一般戶）16%。
export function payExample(income: IncomeGroup, hasCarer = false): { head: string[]; rows: string[][]; note: string } {
  const pct = (amount: number, p: number) => `${fmt(Math.round((amount * p) / 100))} 元`
  const limits = monthlyLimits(hasCarer)
  const quota = hasCarer ? `每月可用額度（${CARER_SHARE}%）` : '政府每月額度'
  const note = '這是「當月額度全部用完」時自己最多付的錢；用得少就付得少。實際等級和金額由照管中心核定。'
  if (income === 'low' || income === 'midlow') {
    return {
      head: ['長照等級', quota, '自己要付'],
      rows: limits.map((l) => [`第 ${l.level} 級`, `${fmt(l.amount)} 元`, '大多不用付']),
      note,
    }
  }
  if (income === 'none') {
    return { head: ['長照等級', quota, '自己最多付（16%）'], rows: limits.map((l) => [`第 ${l.level} 級`, `${fmt(l.amount)} 元`, pct(l.amount, 16)]), note }
  }
  if (income === 'subsidy') {
    return { head: ['長照等級', quota, '自己最多付（5%）'], rows: limits.map((l) => [`第 ${l.level} 級`, `${fmt(l.amount)} 元`, pct(l.amount, 5)]), note: `${note}有些人核定為 0%，不用付。` }
  }
  return {
    head: ['長照等級', '一般家庭（16%）', '有領生活津貼（5%）'],
    rows: limits.map((l) => [`第 ${l.level} 級`, pct(l.amount, 16), pct(l.amount, 5)]),
    note: `表格是自己每月最多付的錢。${note}低收入戶、中低收入戶大多不用付。`,
  }
}

export type Stage = 'veryMild' | 'mild' | 'moderate' | 'severe' | 'unknown'

export const STAGE_LABEL: Record<Stage, string> = {
  veryMild: '極輕度',
  mild: '輕度',
  moderate: '中度',
  severe: '重度',
  unknown: '還不知道',
}

// 依病程的照護資源。來源：dementia1966（官方註明僅供參考，實際需經專業評估）
export const STAGE_RESOURCES: Record<Exclude<Stage, 'unknown'>, { person: string[]; carer: string[]; medical: string[] }> = {
  veryMild: {
    person: ['認知促進活動（巷弄長照站、失智據點、文健站）', '失智據點'],
    carer: ['安全看視', '家屬支持團體', '家屬照顧課程'],
    medical: ['看診與用藥', '失智症門診家庭諮詢'],
  },
  mild: {
    person: ['居家服務（照服員到家幫忙）', '家庭托顧', '專業服務（復健、營養等）', '日間照顧', '居家無障礙改善', '輔具', '認知促進活動', '失智據點'],
    carer: ['喘息服務（讓照顧的人休息）', '安全看視', '家屬支持團體', '家屬照顧課程'],
    medical: ['急性醫療', '看診與用藥', '失智症門診家庭諮詢', '安寧緩和醫療'],
  },
  moderate: {
    person: ['居家服務', '家庭托顧', '專業服務', '日間照顧', '居家無障礙改善', '輔具', '團體家屋', '住宿型機構'],
    carer: ['喘息服務', '安全看視', '家屬支持團體', '家屬照顧課程'],
    medical: ['急性醫療', '看診與用藥', '失智症門診家庭諮詢', '安寧緩和醫療'],
  },
  severe: {
    person: ['居家服務', '家庭托顧', '專業服務', '日間照顧', '居家無障礙改善', '輔具', '團體家屋', '住宿型機構'],
    carer: ['喘息服務', '安全看視', '家屬支持團體', '家屬照顧課程'],
    medical: ['急性醫療', '看診與用藥', '失智症門診家庭諮詢', '安寧緩和醫療'],
  },
}

// 巴氏量表的 10 個項目（日常生活活動）
export const BARTHEL_ITEMS = ['吃飯', '從床上坐到椅子（移位）', '洗臉、刷牙等個人衛生', '上廁所', '洗澡', '在平地走動', '上下樓梯', '穿脫衣服', '控制大便', '控制小便']

export const fmt = (n: number) => n.toLocaleString('zh-TW')
