import MiniCheck from '../components/MiniCheck'
import { CallButton, Disclaimer, LinkCard, PageHeader, SourceList } from '../components/ui'
import { BriefcaseIcon, CaregiverIcon } from '../components/icons'
import { BARTHEL_ITEMS, CARER_RULE, LTC_MONTHLY, fmt, monthlyLimits } from '../data/info'
import { LINKS } from '../data/sources'

const Ok = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <>
    <span className="badge likely">✔ 很可能不用做巴氏量表</span>
    <p className="summary">{title}</p>
    {children}
    <CallButton dial="1955">打 1955 問外籍看護申請</CallButton>
  </>
)

export default function Barthel() {
  return (
    <>
      <PageHeader
        title="外籍看護與巴氏量表"
        lead="想請外籍看護（家庭看護工），以前一定要做巴氏量表。現在很多人可以不用做，先用下面幾題判斷。"
        tone="apricot"
        Icon={CaregiverIcon}
      />

      <MiniCheck
        title="我需要做巴氏量表嗎？"
        steps={[
          {
            q: '被照顧的人 80 歲以上嗎？',
            yes: <Ok title="80 歲以上，只要帶身分證明文件（身分證、健保卡、戶籍謄本等）就能申請，不用巴氏量表。114 年 8 月 1 日起實施。" />,
            no: 1,
          },
          {
            q: '醫生診斷是「輕度以上」的失智症嗎？',
            help: '也就是 CDR 1 分以上。',
            yes: <Ok title="輕度失智（CDR 1 分）用神經科或精神科醫生的診斷就能申請；中度以上（CDR 2 分以上）也可以。不用巴氏量表。" />,
            no: 2,
            unsureAsNo: true,
          },
          {
            q: '已經用政府補助的居家照顧、日間照顧或家庭托顧，連續 6 個月以上了嗎？',
            yes: <Ok title="用長照照顧服務連續 6 個月以上，可以用長照紀錄申請，不用巴氏量表。" />,
            no: 3,
            unsureAsNo: true,
          },
          {
            q: '有身心障礙證明嗎？',
            yes: (
              <>
                <span className="badge maybe">？ 可能不用做</span>
                <p className="summary">某些障礙類別和等級（例如中度以上的失智）可以直接用身障證明申請。請打 1955 確認你的證明能不能用。</p>
                <CallButton dial="1955">打 1955 確認</CallButton>
              </>
            ),
            no: (
              <>
                <span className="badge maybe">要做巴氏量表</span>
                <p className="summary">需要到指定醫院做專業評估。未滿 80 歲，要被評為「需要全日照護」才能申請。請看下面的申請步驟。</p>
              </>
            ),
            unsureAsNo: true,
          },
        ]}
      />

      <h2>巴氏量表是什麼？</h2>
      <p>醫院用來評估「日常生活需要別人幫多少」的量表，總分 0 到 100 分，分數越低代表越需要幫忙。共評 10 件事：</p>
      <ul>
        {BARTHEL_ITEMS.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p>申請長照服務不用做巴氏量表，長照是由照管專員（照管中心派來的人）到家裡評估。</p>

      <h2>巴氏量表怎麼申請？</h2>
      <ol className="steps">
        <li>到政府指定的評估醫院掛號。不知道掛哪一科，可以先打電話問醫院「要做外籍看護評估」。</li>
        <li>被照顧的人要本人到醫院讓醫生評估。帶身分證、健保卡，以前的診斷書或病歷也一起帶。</li>
        <li>費用大約 1,500 元（包含病症診斷、失能診斷和巴氏量表）。</li>
        <li>醫院開出評估結果：未滿 80 歲要評為「需要全日照護」，80 歲以上評為「嚴重依賴」，85 歲以上評為「輕度依賴」，就符合資格。</li>
        <li>拿到結果後，先到「台灣就業通」網站做國內求才登記，再向勞動部申請招募許可。也可以請仲介幫忙辦。</li>
      </ol>

      <h2>請了外籍看護，還能用長照嗎？</h2>
      <p>可以，但能用的比較少。{CARER_RULE}</p>
      <p>例如評到第 5 級，原本每月額度 {fmt(LTC_MONTHLY[3].amount)} 元，有請外籍看護時可以用 {fmt(monthlyLimits(true)[3].amount)} 元。</p>

      <div className="cards one">
        <LinkCard to={LINKS.taiwanJobs} title="台灣就業通" hint="外籍看護國內求才登記" tone="apricot" Icon={BriefcaseIcon} />
      </div>
      <CallButton dial="1955">打 1955 勞動部專線</CallButton>
      <SourceList ids={['carer80', 'carerQualify', 'carerExempt', 'ltcLaw', 'ltcNews']} />
      <Disclaimer />
    </>
  )
}
