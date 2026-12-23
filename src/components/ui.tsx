import type { ReactNode } from 'react'
import { SOURCES } from '../data/sources'
import type { Block, Status } from '../logic/evaluate'

export function go(path: string) {
  window.location.hash = path
  window.scrollTo(0, 0)
}

export function BigLink({ to, children, outline, icon, hint }: { to: string; children: ReactNode; outline?: boolean; icon?: string; hint?: string }) {
  const external = to.startsWith('http')
  return (
    <a className={`big-btn${outline ? ' outline' : ''}`} href={to} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {icon && <span className="icon" aria-hidden="true">{icon}</span>}
      <span>
        {children}
        {hint && <span className="hint">{hint}</span>}
      </span>
    </a>
  )
}

export function CallButton({ dial, children }: { dial: string; children: ReactNode }) {
  return (
    <a className="big-btn call" href={`tel:${dial}`}>
      <span aria-hidden="true">📞</span>
      <span>{children}</span>
    </a>
  )
}

export function SourceList({ ids }: { ids: string[] }) {
  const uniq = [...new Set(ids)].map((id) => SOURCES[id]).filter(Boolean)
  if (!uniq.length) return null
  return (
    <div className="sources">
      資料來源：
      {uniq.map((s, i) => (
        <span key={s.id}>
          {i > 0 && '；'}
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            {s.org}〈{s.title}〉
          </a>
          （{s.date}）
        </span>
      ))}
    </div>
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
              <table key={i}>
                <thead>
                  <tr>
                    <th>{b.head[0]}</th>
                    <th>{b.head[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r) => (
                    <tr key={r[0]}>
                      <td>{r[0]}</td>
                      <td>{r[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
      這裡的結果只是初步參考。能不能申請、可以用哪些服務，最後由長期照顧管理中心、醫院或政府單位評估決定。
    </div>
  )
}
