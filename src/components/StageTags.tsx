import { STAGES, type ServiceStage } from '../data/services'

// 標示這項服務適合哪些失智程度：適合的有顏色和勾，不適合的變淡
export default function StageTags({ stages, suspected }: { stages: ServiceStage[]; suspected?: boolean }) {
  const fits = STAGES.filter((s) => stages.includes(s.id)).map((s) => s.label)
  return (
    <span className="stage-tags" aria-label={`適合的失智程度：${suspected ? '疑似、' : ''}${fits.join('、')}`}>
      <span className="stage-label" aria-hidden="true">適合：</span>
      {suspected && (
        <span className="stage on suspected" aria-hidden="true">
          ✓ 疑似
        </span>
      )}
      {STAGES.map((s) => {
        const on = stages.includes(s.id)
        return (
          <span key={s.id} className={`stage ${on ? 'on' : 'off'} ${s.id}`} aria-hidden="true">
            {on ? '✓ ' : ''}
            {s.label}
          </span>
        )
      })}
    </span>
  )
}
