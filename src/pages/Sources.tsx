import { CHECKED_DATE, SOURCES } from '../data/sources'
import { PageHeader } from '../components/ui'
import { BookIcon } from '../components/icons'

export default function Sources() {
  return (
    <>
      <PageHeader
        title="資料來源"
        lead={`本站的規定都整理自下面的政府官方資料，查證日期：${CHECKED_DATE}。規定可能會改，申請前請以官方公告和承辦單位說明為準。`}
        tone="apricot"
        Icon={BookIcon}
      />
      <ul className="source-list">
        {Object.values(SOURCES).map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.org}〈{s.title}〉
            </a>
            （{s.date}）
          </li>
        ))}
      </ul>
      <h2>還沒辦法確認的事</h2>
      <ul>
        <li>交通接送、輔具的自付比例依居住地區和服務項目不同，本站只列照顧服務和喘息服務的比例。</li>
        <li>哪些身心障礙類別和等級可以免做巴氏量表，項目很多，本站只列失智相關；其他請打 1955 確認。</li>
        <li>到宅鑑定的條件各縣市不同，請問戶籍地區公所。</li>
      </ul>
    </>
  )
}
