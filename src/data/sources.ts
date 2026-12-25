// 本站每一條規定都來自下列官方資料。查證日期：民國 115 年 12 月 23–24 日。
// 規定若有更新，請以官方公告與各縣市照管中心、醫院的說明為準。

export interface Source {
  id: string
  title: string
  org: string
  url: string
  date: string // 官方頁面標示的發布或更新日期
}

export const CHECKED_DATE = '115 年 12 月 24 日'

export const SOURCES: Record<string, Source> = {
  dementia1966: {
    id: 'dementia1966',
    title: '失智症照護與服務資源',
    org: '衛福部長照專區（1966）',
    url: 'https://1966.gov.tw/LTC/cp-6456-69825-207.html',
    date: '115-06-04 更新',
  },
  ltcLaw: {
    id: 'ltcLaw',
    title: '長期照顧服務申請及給付辦法（第 2 條申請資格、第 10 條外籍看護家庭額度、第 14 條部分負擔）',
    org: '全國法規資料庫',
    url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0070059',
    date: '114-06-19 修正',
  },
  ltcAmounts: {
    id: 'ltcAmounts',
    title: '長期照顧服務申請及給付辦法部分條文修正條文（給付額度附表）',
    org: '衛生福利部',
    url: 'https://www.mohw.gov.tw/dl-95450-0fdec091-da73-42eb-9828-b897fac2a165.html',
    date: '114-06-19 發布',
  },
  ltcIntro: {
    id: 'ltcIntro',
    title: '認識長照（服務對象、給付額度、申請流程）',
    org: '衛生福利部',
    url: 'https://www.mohw.gov.tw/dl-102933-bb6a9ed0-3b37-4a82-9577-92ce6b6fecfd.html',
    date: '含 115-07-01 新制',
  },
  ltcApply: {
    id: 'ltcApply',
    title: '如何申請長照服務',
    org: '衛福部長照專區（1966）',
    url: 'https://1966.gov.tw/LTC/cp-6533-70777-207.html',
    date: '含 115-01-01 新制',
  },
  ltcNews: {
    id: 'ltcNews',
    title: '長照 3.0 給付辦法修正新聞稿',
    org: '衛生福利部',
    url: 'https://www.mohw.gov.tw/cp-7177-82811-1.html',
    date: '114-06-19 發布，114-11-12 更新',
  },
  dementiaPlan: {
    id: 'dementiaPlan',
    title: '失智照護服務計畫（失智共同照護中心、失智社區服務據點）',
    org: '衛福部長照專區（1966）',
    url: 'https://1966.gov.tw/LTC/cp-6456-70024-207.html',
    date: '114-10-08 更新',
  },
  carer80: {
    id: 'carer80',
    title: '80 歲免評聘僱外籍家庭看護工相關問答',
    org: '勞動部',
    url: 'https://www.mol.gov.tw/media/nn0gnwx0/%E9%99%84%E4%BB%B67-80%E6%AD%B2%E5%85%8D%E8%A9%95%E8%81%98%E5%83%B1%E5%A4%96%E7%B1%8D%E5%AE%B6%E5%BA%AD%E7%9C%8B%E8%AD%B7%E5%B7%A5%E7%9B%B8%E9%97%9C%E5%95%8F%E7%AD%94-114-09-04.pdf?mediaDL=true',
    date: '114-09-04',
  },
  carerQualify: {
    id: 'carerQualify',
    title: '家庭看護工申請資格',
    org: '勞動部勞動力發展署',
    url: 'https://lrsc.wda.gov.tw/ApplicationProcess/Qualification/2',
    date: '查證於 115-12-23',
  },
  carerExempt: {
    id: 'carerExempt',
    title: '多元免評說明（含評估費用約 1,500 元）',
    org: '勞動部勞動力發展署',
    url: 'https://www.mol.gov.tw/1607/1632/2660/69982/',
    date: '113-06-09',
  },
  disability: {
    id: 'disability',
    title: '身心障礙鑑定與證明申辦說明',
    org: '衛生福利部',
    url: 'https://mohw.gov.tw/dl-74257-67162a01-0501-4db6-9ac2-56b0e62a2e72.html',
    date: '112-07 更新',
  },
  disabilityGov: {
    id: 'disabilityGov',
    title: '帶您看身心障礙證明申請流程',
    org: '我的E政府',
    url: 'https://www.gov.tw/News_Content_26_677435',
    date: '114-05-27',
  },
  groupHome: {
    id: 'groupHome',
    title: '打造失智症長者在社區中第二個家：團體家屋',
    org: '衛生福利部',
    url: 'https://www.mohw.gov.tw/cp-2772-16968-1.html',
    date: '106-05-19',
  },
  fee1966: {
    id: 'fee1966',
    title: '1966 長照服務專線使用小秘訣（手機、市話都可撥，前 5 分鐘免付費）',
    org: '衛生福利部',
    url: 'https://dep.mohw.gov.tw/DONAHC/cp-1089-47380-104.html',
    date: '112-07-11 更新',
  },
  hotlines: {
    id: 'hotlines',
    title: '諮詢服務專線',
    org: '衛生福利部',
    url: 'https://www.mohw.gov.tw/cp-23-135-1.html',
    date: '查證於 115-12-23',
  },
  warningSigns: {
    id: 'warningSigns',
    title: '響應國際失智症月（失智症十大警訊）',
    org: '衛生福利部',
    url: 'https://mohw.gov.tw/cp-16-76016-1.html',
    date: '112-09-21',
  },
  dementiaManual: {
    id: 'dementiaManual',
    title: '失智共同照護中心及社區服務據點參考手冊',
    org: '衛生福利部',
    url: 'https://www.mohw.gov.tw/dl-77864-b1f0096b-9616-4bad-82b0-76a00c606c6f.html',
    date: '108-06',
  },
  clinicTainan: {
    id: 'clinicTainan',
    title: '失智醫療照護（失智相關門診）',
    org: '臺南市中西區衛生所',
    url: 'https://tncwest.tainan.gov.tw/News_Content.aspx?n=26641&s=7717753',
    date: '115-12-22 更新',
  },
  ltcQA: {
    id: 'ltcQA',
    title: '為民服務 Q&A 長照業務篇',
    org: '臺南市政府衛生局',
    url: 'https://health.tainan.gov.tw/warehouse/8EC851FE-5785-4D59-BA12-25249B203DF7/F_1764053728372e.pdf',
    date: '114-11',
  },
  facilitySubsidy: {
    id: 'facilitySubsidy',
    title: '住宿式服務機構使用者補助方案（核定本）',
    org: '衛生福利部',
    url: 'https://www.mohw.gov.tw/dl-102464-0fdda332-2964-4525-a998-cb55761c255c.html',
    date: '115-08-28',
  },
  fingerprint: {
    id: 'fingerprint',
    title: '申請自願捺印指紋建檔',
    org: '內政部警政署刑事警察局',
    url: 'https://www.cib.npa.gov.tw/ch/app/data/view?id=1954&module=wg124&serno=277da556-d2f1-4bef-b10d-79c1aefc1f95',
    date: '110-04-14',
  },
  braceletTY: {
    id: 'braceletTY',
    title: '預防走失愛的手鍊',
    org: '桃園市政府社會局',
    url: 'https://sab.tycg.gov.tw/home.jsp?id=30545&parentpath=0%2C30484%2C30489&mcustomize=onemessages_view.jsp&dataserno=201208290011&aplistdn=ou%3Ddata%2Cou%3Daged%2Cou%3Dchsocial%2Cou%3Dap_root%2Co%3Dtycg%2Cc%3Dtw&toolsflag=Y',
    date: '115-12-23 更新',
  },
  braceletTC: {
    id: 'braceletTC',
    title: '預防走失愛心手鍊實施計畫',
    org: '臺中市政府社會局',
    url: 'https://www.heping.taichung.gov.tw/media/1034071/%E8%87%BA%E4%B8%AD%E5%B8%82%E6%94%BF%E5%BA%9C%E7%A4%BE%E6%9C%83%E5%B1%80%E9%A0%90%E9%98%B2%E8%B5%B0%E5%A4%B1%E6%84%9B%E5%BF%83%E6%89%8B%E9%8D%8A%E5%AF%A6%E6%96%BD%E8%A8%88%E7%95%AB.pdf',
    date: '112-10-19 修訂',
  },
  guardianship: {
    id: 'guardianship',
    title: '監護宣告及輔助宣告',
    org: '司法院',
    url: 'https://www.judicial.gov.tw/tw/np-107-1.html',
    date: '115-11-24 更新',
  },
  guardianshipHow: {
    id: 'guardianshipHow',
    title: '如何聲請監護宣告',
    org: '司法院',
    url: 'https://www.judicial.gov.tw/tw/dl-51078-612c42ab4a654e00a8e1118e102a8eb8.html',
    date: '查證於 115-12-24',
  },
  assistanceHow: {
    id: 'assistanceHow',
    title: '如何聲請輔助宣告',
    org: '司法院',
    url: 'https://www.judicial.gov.tw/tw/dl-51079-fd7b1d179c2c48eeb9e115f78ea771cb.html',
    date: '查證於 115-12-24',
  },
}

export const SITE_URL = 'https://dementia-care-check.s3311453038.workers.dev/'

export const LINKS = {
  // 同一位作者做的長照網站
  ltcHelper: 'https://ltc-helper.s3311453038.workers.dev/',
  ltcHelperFacility: 'https://ltc-helper.s3311453038.workers.dev/#/facility',
  ltcHelperCost: 'https://ltc-helper.s3311453038.workers.dev/#/cost',
  ltcMap: 'https://ltcpgis.mohw.gov.tw/',
  ltcOnlineApply: 'https://1966.gov.tw/LTC/cp-6533-70777-207.html',
  dementiaCare: 'https://1966.gov.tw/LTC/cp-6456-69825-207.html',
  carerSupport: 'https://1966.gov.tw/LTC/lp-6455-207.html',
  disabilityOnline: 'https://dpws.sfaa.gov.tw/online_apply_menu.jsp',
  taiwanJobs: 'https://www.taiwanjobs.gov.tw/',
  guardianSubsidy: 'https://www.judicial.gov.tw/tw/dl-85296-c12447c7cde54685b10ed4ed085a4f80.html',
  guardianHospitals: 'https://www.judicial.gov.tw/tw/lp-1717-1.html',
}
