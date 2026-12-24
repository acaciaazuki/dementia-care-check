import type { ReactNode } from 'react'
import { SOURCES } from '../data/sources'
import type { Block, Status } from '../logic/evaluate'
import { ArrowIcon, ExternalIcon, InfoIcon, PhoneIcon, type IconComp } from './icons'

export function go(path: string) {
  window.location.hash = path
  window.scrollTo(0, 0)
}

const isExternal = (to: string) => to.startsWith('http')
const extProps = (to: string) => (isExternal(to) ? { target: '_blank', rel: 'noopener noreferrer' } : {})

export type Tone = 'apricot' | 'lavender' | 'coral' | 'mint' | 'butter' | 'sky'

// 頁面上方的柔和標題區（和首頁主視覺同一套風格）
export function PageHeader({ title, lead, tone = 'sky', Icon }: { title: string; lead?: ReactNode; tone?: Tone; Icon: IconComp }) {
  return (
    <header className={`page-head ${tone}`}>
      <span className="page-head-icon">
        <Icon />
      </span>
      <div>
        <h1>{title}</h1>
        {lead && <p className="page-head-lead">{lead}</p>}
      </div>
    </header>
  )
}

// 粉彩入口卡片（首頁同款）
export function LinkCard({ to, title, hint, tone, Icon }: { to: string; title: string; hint?: string; tone: Tone; Icon: IconComp }) {
  return (
    <a className={`qcard ${tone}`} href={to} {...extProps(to)}>
      <span className="qcard-icon">
        <Icon />
      </span>
      <span className="qcard-text">
        <span className="qcard-title">{title}</span>
        {hint && <span className="qcard-hint">{hint}</span>}
      </span>
      {isExternal(to) && (
        <span className="qcard-ext" aria-label="（開啟官方網站）">
          <ExternalIcon />
        </span>
      )}
    </a>
  )
}

export function BigLink({ to, children, outline, hint }: { to: string; children: ReactNode; outline?: boolean; hint?: string }) {
  return (
    <a className={`big-btn${outline ? ' outline' : ''}`} href={to} {...extProps(to)}>
      <span>
        {children}
        {hint && <span className="hint">{hint}</span>}
      </span>
      {isExternal(to) ? <ExternalIcon /> : !outline && <ArrowIcon />}
    </a>
  )
}

export function CallButton({ dial, children, hint }: { dial: string; children: ReactNode; hint?: string }) {
  return (
    <a className="big-btn call" href={`tel:${dial}`}>
      <span className="call-icon">
        <PhoneIcon />
      </span>
      <span>
        {children}
        {hint && <span className="hint">{hint}</span>}
      </span>
    </a>
  )
}

export function SourceList({ ids }: { ids: string[] }) {
  const uniq = [...new Set(ids)].map((id) => SOURCES[id]).filter(Boolean)
  if (!uniq.length) return null
  return (
    <details className="sources-box">
      <summary>資料來源（{uniq.length} 筆官方資料，點開看）</summary>
      <ul>
        {uniq.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.org}〈{s.title}〉
            </a>
            （{s.date}）
          </li>
        ))}
      </ul>
    </details>
  )
}

export const STATUS_LABEL: Record<Status, string> = {
  likely: '✔ 很可能可以',
  maybe: '？ 可能可以',
  notYet: '— 目前還不符合',
  info: 'ℹ 參考資訊',
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i}>{b.text}</p>
          case 'list':
            return (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            )
          case 'table':
            return (
              <div className="table-wrap" key={i}>
                <table>
                  <thead>
                    <tr>
                      {b.head.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r) => (
                      <tr key={r[0]}>
                        {r.map((c, j) => (
                          <td key={j}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {b.note && <p className="table-note">{b.note}</p>}
              </div>
            )
          case 'call':
            return (
              <CallButton key={i} dial={b.dial}>
                {b.label}
              </CallButton>
            )
          case 'link':
            return (
              <BigLink key={i} to={b.to} outline>
                {b.label}
              </BigLink>
            )
        }
      })}
    </>
  )
}

export function Disclaimer() {
  return (
    <div className="notice">
      <span className="notice-icon">
        <InfoIcon />
      </span>
      <span>
        這裡的結果只是初步參考。能不能申請、可以用哪些服務，最後由長期照顧管理中心、醫院或政府單位評估決定。
        <a className="notice-link" href="#/guide?topic=words">
          看不懂的字，可以查名詞小字典
        </a>
      </span>
    </div>
  )
}
