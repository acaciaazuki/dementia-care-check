// 給不識字的人看的記號：是＝綠圈、否＝紅叉、不確定＝灰問號。字照樣留著，兩種人都看得懂。
export default function YesNoMark({ value }: { value: unknown }) {
  if (value !== 'yes' && value !== 'no' && value !== 'unsure') return null
  return (
    <svg className={`yn-mark yn-${value}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="24" fill="#fff" />
      {value === 'yes' && <circle cx="24" cy="24" r="13.5" fill="none" stroke="#15803d" strokeWidth="6.5" />}
      {value === 'no' && <path d="M13.5 13.5l21 21M34.5 13.5l-21 21" fill="none" stroke="#c81e1e" strokeWidth="6.5" strokeLinecap="round" />}
      {value === 'unsure' && (
        <>
          <path d="M16.5 18.5a7.5 7.5 0 1 1 11.6 6.3c-2.8 1.8-4.1 3-4.1 5.7" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <circle cx="24" cy="38" r="3.2" fill="#475569" />
        </>
      )}
    </svg>
  )
}
