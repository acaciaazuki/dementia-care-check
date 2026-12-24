// 衛福部 1966「失智症照護與服務資源」頁的表格：
// 「失智者及照顧者於不同病程建議使用照護資源」（115-06-04 更新）。
// 官方註明：僅供參考，實際照顧需要需經專業評估個案需求。
// name 是官方表上的名稱；plain 是本站加上的白話說明；nearby 對應「找附近的服務」的種類。
import type { ServiceStage } from './services'

export interface StageResource {
  name: string
  plain: string
  stages: ServiceStage[]
  nearby?: string
}

export interface StageGroup {
  id: 'person' | 'carer' | 'medical'
  title: string
  who: string
  tone: 'apricot' | 'coral' | 'sky'
  items: StageResource[]
}

const ALL: ServiceStage[] = ['veryMild', 'mild', 'moderate', 'severe']
const MILD_UP: ServiceStage[] = ['mild', 'moderate', 'severe']
const MOD_UP: ServiceStage[] = ['moderate', 'severe']
const EARLY: ServiceStage[] = ['veryMild', 'mild']

export const STAGE_TABLE: StageGroup[] = [
  {
    id: 'person',
    title: '個案服務',
    who: '給失智的人',
    tone: 'apricot',
    items: [
      { name: '認知促進（巷弄長照站、失智據點、文健站）', plain: '到社區據點參加動腦、健康促進活動，多出門、多和人互動。', stages: EARLY, nearby: 'community-station' },
      { name: '失智據點（權責型失智據點）', plain: '失智社區服務據點，有認知促進、共餐、社會參與等活動。', stages: EARLY, nearby: 'dementia-point' },
      { name: '居家服務', plain: '照顧服務員到家裡，協助洗澡、吃飯、穿衣等日常照顧。', stages: MILD_UP, nearby: 'ltc-center' },
      { name: '家庭托顧', plain: '白天送到受過訓練的照顧服務員家裡照顧，人數少、像在家一樣。', stages: MILD_UP, nearby: 'family-care' },
      { name: '專業服務', plain: '復健、護理、營養等專業人員到家指導，幫助維持身體功能。', stages: MILD_UP, nearby: 'ltc-center' },
      { name: '日間照顧', plain: '白天到日照中心，有人照顧、有活動和餐點，晚上回家。', stages: MILD_UP, nearby: 'day-care' },
      { name: '居家無障礙環境改善', plain: '在家裡加裝扶手、改善浴室等，讓生活更安全。', stages: MILD_UP, nearby: 'ltc-center' },
      { name: '輔具服務', plain: '租借或購買輪椅、助行器等輔具。', stages: MILD_UP, nearby: 'ltc-center' },
      { name: '團體家屋', plain: '在社區裡、像家一樣的小型住宿照顧，24 小時有人照顧。', stages: MOD_UP, nearby: 'group-home' },
      { name: '住宿型機構', plain: '24 小時住在機構裡，由專業人員照顧。', stages: MOD_UP, nearby: 'residential' },
    ],
  },
  {
    id: 'carer',
    title: '照顧者支持',
    who: '給照顧的家人',
    tone: 'coral',
    items: [
      { name: '安全看視', plain: '有人陪伴、看著失智的家人，避免走失或發生危險。', stages: ALL },
      { name: '家屬支持團體', plain: '和其他照顧者聊聊、互相打氣，不再一個人扛。', stages: ALL, nearby: 'dementia-point' },
      { name: '家屬照顧課程', plain: '學習怎麼照顧失智的家人、怎麼和他溝通。', stages: ALL, nearby: 'dementia-point' },
      { name: '喘息服務', plain: '請照顧服務員到家，或讓家人短期住進機構，讓照顧者休息。', stages: MILD_UP, nearby: 'ltc-center' },
    ],
  },
  {
    id: 'medical',
    title: '醫療照護',
    who: '看病與治療',
    tone: 'sky',
    items: [
      { name: '診療及用藥', plain: '定期回診、按時吃藥，延緩退化。', stages: ALL },
      { name: '失智症門診照護家庭諮詢', plain: '看門診時，醫療人員給家屬照顧上的建議和諮詢。', stages: ALL },
      { name: '急性醫療照護', plain: '生病或突然狀況變差時，到醫院治療。', stages: MILD_UP },
      { name: '安寧緩和醫療', plain: '以舒適和生活品質為主的照顧，可以和醫生討論。', stages: MILD_UP },
    ],
  },
]
