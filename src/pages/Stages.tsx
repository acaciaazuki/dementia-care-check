import { useState } from 'react'
import { BigLink, CallButton, PageHeader, SourceList } from '../components/ui'
import { CheckListIcon } from '../components/icons'
import StageArt from '../components/StageArt'
import { FACILITY_MONTHLY, fmt } from '../data/info'
import { STAGES, type ServiceStage } from '../data/services'
import { STAGE_TABLE } from '../data/stageTable'

const STAGE_NOTE: Record<ServiceStage, string> = {
  veryMild: '剛開始有記憶變差，生活大多還能自己來。',
  mild: '生活開始需要別人提醒或幫忙。',
  moderate: '很多日常生活需要別人幫忙，需要有人看著。',
  severe: '大部分生活都需要別人照顧。',
}

function readStage(): ServiceStage | null {
  const q = new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const s = q.get('stage')
  return STAGES.some((x) => x.id === s) ? (s as ServiceStage) : null
}

export default function Stages() {
  const [stage, setStage] = useState<ServiceStage | null>(readStage)
  const [view, setView] = useState<'stage' | 'table'>('stage')

  const choose = (s: ServiceStage) => {
    setStage(s)
    setView('stage')
    history.replaceState(null, '', `#/stages?stage=${s}`)
  }
  const current = STAGES.find((s) => s.id === stage)

  return (
    <>
      <PageHeader
        title="依失智程度找服務"
        lead="選擇失智的程度，就能看到衛福部建議失智的人和照顧的家人可以使用哪些資源。"
        tone="lavender"
        Icon={CheckListIcon}
      />
      <BigLink to="#/nearby" outline hint="失智據點、共照中心、日照、團體家屋等，也標出適合的程度">
        直接找附近的服務
      </BigLink>

      <section className="stage-filter" aria-label="選擇失智程度">
        <p className="stage-filter-title">失智程度是？（看診單上的「CDR」就是失智程度的分數）</p>
        <div className="stage-cards">
          {STAGES.map((s) => {
            const on = stage === s.id && view === 'stage'
            return (
              <button key={s.id} className={`stage-card ${s.id}${on ? ' active' : ''}`} aria-pressed={on} onClick={() => choose(s.id)}>
                <StageArt stage={s.id} />
                <span className="stage-card-text">
                  <span className="stage-card-name">
                    {s.label}
                    <span className="stage-card-cdr">{s.cdr}</span>
                  </span>
                  <span className="stage-card-note">{STAGE_NOTE[s.id]}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div className="stage-filter-btns">
          <button className={`chip big${view === 'table' ? ' active' : ''}`} aria-pressed={view === 'table'} onClick={() => setView('table')}>
            四個程度一次對照
          </button>
          <a className="chip big" href="/stages.png" target="_blank" rel="noopener noreferrer">
            打開圖片版，可以存下來傳給家人
          </a>
        </div>
      </section>

      {view === 'stage' && !current && (
        <div className="empty-box">請先點上面的失智程度。不知道程度的話，可以問醫生，或點「四個程度一次對照」。</div>
      )}

      {view === 'stage' && current && (
        <>
          <p className="stage-intro">
            <span className={`stage on ${current.id}`}>
              {current.label}（{current.cdr}）
            </span>
            {STAGE_NOTE[current.id]}
          </p>
          {(current.id === 'moderate' || current.id === 'severe') && (
            <BigLink to="#/guide?topic=facility" outline hint="看條件和怎麼申請">
              要住機構，每月最多補助 {fmt(FACILITY_MONTHLY)} 元
            </BigLink>
          )}
          <div className="res-groups">
            {STAGE_TABLE.map((g) => {
              const items = g.items.filter((it) => it.stages.includes(current.id))
              return (
                <section key={g.id} className={`res-group ${g.tone}`}>
                  <h2>
                    {g.who}
                    <span className="res-group-sub">{g.title}</span>
                  </h2>
                  <ul>
                    {items.map((it) => (
                      <li key={it.name}>
                        <b>{it.name}</b>
                        <span className="res-plain">{it.plain}</span>
                        {it.nearby && (
                          <a className="res-link" href={`#/nearby?type=${it.nearby}`}>
                            {it.nearby === 'ltc-center' ? '找附近的照管中心申請 →' : '找附近哪裡有 →'}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </>
      )}

      {view === 'table' && (
        <section className="matrix-card">
          <h2>失智者及照顧者於不同病程建議使用照護資源</h2>
          <div className="table-wrap">
            <table className="matrix">
              <thead>
                <tr>
                  <th scope="col">資源</th>
                  {STAGES.map((s) => (
                    <th key={s.id} scope="col">
                      {s.label}
                    </th>
                  ))}
                </tr>
              </thead>
              {STAGE_TABLE.map((g) => (
                <tbody key={g.id}>
                  <tr className="matrix-group">
                    <th colSpan={5} scope="colgroup">
                      {g.who}（{g.title}）
                    </th>
                  </tr>
                  {g.items.map((it) => (
                    <tr key={it.name}>
                      <th scope="row">{it.name}</th>
                      {STAGES.map((s) => (
                        <td key={s.id} className={it.stages.includes(s.id) ? 'yes' : 'no'}>
                          {it.stages.includes(s.id) ? <span aria-label="適合">✓</span> : <span aria-label="不適用">—</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </section>
      )}

      <div className="notice">
        <span>衛福部註明：以上僅供參考，實際照顧需要需經專業評估個案需求。想知道能用哪些，可以打 1966，請照管專員（照管中心派來的人）到家評估。</span>
      </div>
      <SourceList ids={['dementia1966', 'facilitySubsidy']} />
      <CallButton dial="1966">打 1966 問長照服務</CallButton>
    </>
  )
}
