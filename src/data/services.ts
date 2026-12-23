// 失智照顧服務資源：每一種適合哪些失智程度。
// 程度對照依衛福部 1966「失智症照護與服務資源」依病程表（dementia1966），
// 失智共照中心、失智據點依「失智照護服務計畫」（dementiaPlan），團體家屋依衛福部團體家屋說明（groupHome）。
// 官方註明僅供參考，實際由照管專員或個管師評估。
import type { Stage } from './info'

export type ServiceStage = Exclude<Stage, 'unknown'>

export interface CareService {
  id: string
  label: string
  query: string // 地圖搜尋用的關鍵字
  what: string // 做什麼
  who: string // 誰可以用、注意事項
  how: string // 怎麼申請
  stages: ServiceStage[]
  suspected?: boolean // 還沒確診、疑似也可以
  tone: 'apricot' | 'lavender' | 'coral' | 'mint' | 'butter' | 'sky'
  icon: 'brain' | 'caregiver' | 'quiz' | 'sun' | 'home' | 'handHeart' | 'building' | 'people'
  sources: string[]
}

export const STAGES: { id: ServiceStage; label: string; cdr: string }[] = [
  { id: 'veryMild', label: '極輕度', cdr: 'CDR 0.5' },
  { id: 'mild', label: '輕度', cdr: 'CDR 1' },
  { id: 'moderate', label: '中度', cdr: 'CDR 2' },
  { id: 'severe', label: '重度', cdr: 'CDR 3' },
]

export const CARE_SERVICES: CareService[] = [
  {
    id: 'dementia-center',
    label: '失智共同照護中心',
    query: '失智共同照護中心',
    what: '有個案管理師，幫疑似失智的人安排就醫確診，確診後在不同階段幫你連結醫療和長照服務。',
    who: '疑似失智、已確診的人和家屬都可以找。',
    how: '直接打電話給縣市的共照中心，或請醫院、1966 轉介。',
    stages: ['veryMild', 'mild', 'moderate', 'severe'],
    suspected: true,
    tone: 'lavender',
    icon: 'caregiver',
    sources: ['dementiaPlan'],
  },
  {
    id: 'dementia-point',
    label: '失智社區服務據點',
    query: '失智社區服務據點',
    what: '在社區裡的據點，有動腦的認知促進活動、一起吃飯、社會參與，也有照顧者課程和支持團體。',
    who: '疑似失智、極輕度到輕度失智的人，以及照顧他們的家人。',
    how: '直接打電話或到據點詢問，也可以請共照中心介紹。',
    stages: ['veryMild', 'mild'],
    suspected: true,
    tone: 'mint',
    icon: 'brain',
    sources: ['dementiaPlan', 'dementia1966'],
  },
  {
    id: 'community-station',
    label: '巷弄長照站、文健站',
    query: '巷弄長照站',
    what: '住家附近的社區活動站，提供認知促進、健康促進活動，讓長輩多出門、多動腦。',
    who: '極輕度失智的長輩很適合；輕度也可以參加認知促進活動。原住民族地區是文化健康站（文健站）。',
    how: '直接到站點詢問，或打 1966 問附近哪裡有。',
    stages: ['veryMild', 'mild'],
    tone: 'butter',
    icon: 'people',
    sources: ['dementia1966'],
  },
  {
    id: 'ltc-center',
    label: '長期照顧管理中心',
    query: '長期照顧管理中心',
    what: '申請長照服務的窗口。照管專員會到家評估長照等級，再安排居家服務、日照、喘息、輔具等。',
    who: '生活需要別人幫忙的人。依衛福部對照，輕度以上能用的長照服務最多；極輕度也可以先打電話問。',
    how: '打 1966，或直接打給縣市照管中心。住院中可以找醫院的出院準備服務。',
    stages: ['mild', 'moderate', 'severe'],
    tone: 'sky',
    icon: 'quiz',
    sources: ['ltcApply', 'dementia1966'],
  },
  {
    id: 'day-care',
    label: '日間照顧中心',
    query: '日間照顧中心',
    what: '白天把長輩送去，有照服員照顧、活動和用餐，晚上接回家。家人白天可以上班或休息。',
    who: '輕度到重度失智的人。要先通過長照評估。',
    how: '打 1966 申請長照評估，由個管員安排。',
    stages: ['mild', 'moderate', 'severe'],
    tone: 'apricot',
    icon: 'sun',
    sources: ['dementia1966', 'ltcApply'],
  },
  {
    id: 'family-care',
    label: '家庭托顧',
    query: '家庭托顧',
    what: '白天送到受過訓練的照顧服務員家裡照顧，人數少、像在家一樣。',
    who: '輕度到重度失智的人。要先通過長照評估。',
    how: '打 1966 申請長照評估，由個管員安排。',
    stages: ['mild', 'moderate', 'severe'],
    tone: 'coral',
    icon: 'handHeart',
    sources: ['dementia1966', 'ltcApply'],
  },
  {
    id: 'group-home',
    label: '失智症團體家屋',
    query: '失智症團體家屋',
    what: '在社區裡、像家一樣的小型住宿照顧，有自己的房間，24 小時有受過失智訓練的人員照顧。',
    who: '中度以上、還能自己走動的失智長輩。照管專員會到家評估是否符合。',
    how: '打 1966 或縣市照管中心申請評估。政府依失智程度和家庭經濟狀況補助。',
    stages: ['moderate', 'severe'],
    tone: 'lavender',
    icon: 'home',
    sources: ['groupHome', 'dementia1966'],
  },
  {
    id: 'residential',
    label: '住宿式長照機構',
    query: '住宿式長照機構',
    what: '24 小時住在機構裡，有專業人員照顧。部分機構有失智專區。',
    who: '中度到重度失智、家裡很難照顧的人。',
    how: '可以先打 1966，或用長照地理資訊地圖查住宿式機構。',
    stages: ['moderate', 'severe'],
    tone: 'butter',
    icon: 'building',
    sources: ['dementia1966'],
  },
]
