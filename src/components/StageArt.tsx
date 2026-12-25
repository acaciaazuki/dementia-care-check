// 失智四個程度的插圖：同一位奶奶的一天，陪在旁邊的人越來越多。
// 全部用程式畫（SVG），放大不會糊，也沒有圖片授權問題。
import type { ServiceStage } from '../data/services'

const SKIN = '#f7d3b8'
const SKIN_SHADE = '#eebd9c'
const GRAY = '#d9dbe0'
const GRAY_SHADE = '#c2c5cd'
const DARK = '#4a3b36'

const Face = ({ x, y, smile = true }: { x: number; y: number; smile?: boolean }) => (
  <g fill="none" stroke="#5b4038" strokeWidth={1.6} strokeLinecap="round">
    <path d={`M${x - 8.5} ${y}q2.5 -2.4 5 0M${x + 3.5} ${y}q2.5 -2.4 5 0`} />
    <path d={smile ? `M${x - 4} ${y + 8}q4 3.6 8 0` : `M${x - 3} ${y + 9}h6`} />
    <g fill="#f2a38c" stroke="none" opacity={0.55}>
      <circle cx={x - 10} cy={y + 5.5} r={2.8} />
      <circle cx={x + 10} cy={y + 5.5} r={2.8} />
    </g>
  </g>
)

// 奶奶的頭：灰白頭髮、髮髻
const Granny = ({ x, y, smile }: { x: number; y: number; smile?: boolean }) => (
  <g>
    <circle cx={x + 2} cy={y - 20} r={8} fill={GRAY_SHADE} />
    <circle cx={x} cy={y - 2} r={19} fill={GRAY} />
    <path d={`M${x - 14} ${y - 2}a14 15 0 0 0 28 0q0 -8 -4 -11q-9 6 -20 4q-4 2 -4 7Z`} fill={SKIN} />
    <path d={`M${x - 13} ${y - 8}q10 2 21 -8M${x - 8} ${y - 15}q7 1 13 -4`} fill="none" stroke={GRAY_SHADE} strokeWidth={1.6} strokeLinecap="round" />
    <Face x={x} y={y + 1} smile={smile} />
  </g>
)

// 照顧的家人：深色短髮
const Carer = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path d={`M${x - 18} ${y + 12}q-4 -34 18 -34q22 0 18 34q-4 5 -9 3h-18q-5 2 -9 -3Z`} fill={DARK} />
    <path d={`M${x - 13} ${y - 1}a13 15 0 0 0 26 0q0 -7 -3 -10q-12 1 -17 -4q-1 6 -6 7Z`} fill={SKIN} />
    <Face x={x} y={y + 1} />
  </g>
)

const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 8S-9 2.6 -9 -3a4.8 4.8 0 0 1 9 -2.2A4.8 4.8 0 0 1 9 -3C9 2.6 0 8 0 8Z" fill="#ee8f7f" />
)

const Leaf = ({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill="#8fb996">
    <path d="M0 0C-3 -14 -14 -18 -20 -18C-19 -8 -12 0 0 0Z" />
    <path d="M0 -2C0 -18 7 -26 13 -29C17 -18 12 -7 0 -2Z" fill="#7aa884" />
    <path d="M0 0C6 -9 15 -11 21 -10C18 -2 10 2 0 0Z" fill="#a5c9a9" />
  </g>
)

// 極輕度：還能自己來，牆上的月曆和便利貼幫忙記
const VeryMild = () => (
  <>
    <rect width="240" height="160" fill="#e3f3ea" />
    <rect y="124" width="240" height="36" fill="#c9e4d4" />
    {/* 窗 */}
    <rect x="16" y="20" width="62" height="62" rx="6" fill="#fff" />
    <rect x="21" y="25" width="52" height="52" rx="3" fill="#bfe0f2" />
    <circle cx="60" cy="40" r="8" fill="#ffd978" />
    <path d="M21 66q12 -12 25 -3t27 -5v19H21Z" fill="#9ccfa6" />
    <path d="M47 25v52M21 51h52" stroke="#fff" strokeWidth="3.5" />
    {/* 月曆，圈起來的日子 */}
    <g>
      <rect x="166" y="16" width="56" height="60" rx="5" fill="#fff" />
      <path d="M166 21a5 5 0 0 1 5 -5h46a5 5 0 0 1 5 5v10h-56Z" fill="#e8745a" />
      <g fill="#c7cfd8">
        {[0, 1, 2, 3].map((c) => [0, 1, 2].map((r) => <rect key={`${c}${r}`} x={172 + c * 12} y={38 + r * 12} width="8" height="7" rx="1.5" />))}
      </g>
      <circle cx="200" cy="53.5" r="8" fill="none" stroke="#e8745a" strokeWidth="2.6" />
    </g>
    {/* 便利貼 */}
    <rect x="152" y="84" width="24" height="24" rx="2" fill="#ffe28a" transform="rotate(-5 164 96)" />
    <rect x="183" y="84" width="24" height="24" rx="2" fill="#ffc9b8" transform="rotate(4 195 96)" />
    <path d="M157 93l13 -1M157 99l9 -1M188 93l13 1M188 99l9 1" stroke="#8a6d55" strokeWidth="1.8" strokeLinecap="round" />
    {/* 奶奶端著茶 */}
    <path d="M84 160q0 -56 34 -56t34 56Z" fill="#b79ac0" />
    <path d="M110 105l8 14l8 -14Z" fill="#fff6ee" />
    <path d="M118 119v41" stroke="#a184ab" strokeWidth="2" />
    <Granny x={118} y={84} />
    <path d="M92 142q10 6 22 0M144 142q-10 6 -20 0" fill="none" stroke="#a184ab" strokeWidth="9" strokeLinecap="round" />
    <path d="M108 132h22v8a9 9 0 0 1 -9 9h-4a9 9 0 0 1 -9 -9Z" fill="#fff" />
    <path d="M130 135q7 0 6 5t-8 4" fill="none" stroke="#fff" strokeWidth="2.6" />
    <path d="M115 126q-3 -4 0 -7M123 126q-3 -4 0 -7" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <Leaf x={34} y={128} />
    <path d="M22 126h24l-3 22H25Z" fill="#d98b62" />
  </>
)

// 輕度：有人在旁邊提醒吃藥
const Mild = () => (
  <>
    <rect width="240" height="160" fill="#e4eefa" />
    {/* 時鐘 */}
    <circle cx="120" cy="32" r="18" fill="#fff" stroke="#5b86bb" strokeWidth="4" />
    <path d="M120 32v-10M120 32l8 5" stroke="#1d4f91" strokeWidth="3" strokeLinecap="round" />
    {/* 掛畫 */}
    <rect x="18" y="18" width="44" height="34" rx="4" fill="#fff" />
    <rect x="22" y="22" width="36" height="26" rx="2" fill="#fbe0c6" />
    <Heart x={40} y={35} s={0.9} />
    {/* 層架 */}
    <rect x="178" y="44" width="48" height="5" rx="2" fill="#b98d68" />
    <rect x="184" y="26" width="8" height="18" rx="1.5" fill="#e8a06f" />
    <rect x="193" y="22" width="8" height="22" rx="1.5" fill="#7fa8d6" />
    <rect x="202" y="28" width="7" height="16" rx="1.5" fill="#9ccfa6" />
    {/* 兩個人 */}
    <path d="M44 160q-2 -58 34 -58t34 58Z" fill="#b79ac0" />
    <path d="M70 103l8 14l8 -14Z" fill="#fff6ee" />
    <Granny x={78} y={82} />
    <path d="M132 160q0 -62 32 -62t36 62Z" fill="#f09a80" />
    <path d="M157 99q7 8 14 0v-6h-14Z" fill={SKIN_SHADE} />
    <Carer x={164} y={76} />
    {/* 說話泡泡：吃藥時間 */}
    <path d="M100 58h30a7 7 0 0 1 7 7v12a7 7 0 0 1 -7 7l-1 0l7 7l-15 -7h-21a7 7 0 0 1 -7 -7V65a7 7 0 0 1 7 -7Z" fill="#fff" />
    <g transform="rotate(-28 115 71)">
      <rect x="103" y="66" width="24" height="10" rx="5" fill="#ffd978" />
      <path d="M115 66h7a5 5 0 0 1 0 10h-7Z" fill="#e8745a" />
    </g>
    {/* 桌子和藥盒 */}
    <rect y="136" width="240" height="24" fill="#dcb58d" />
    <rect y="136" width="240" height="5" fill="#c99d72" />
    <rect x="94" y="122" width="54" height="16" rx="3" fill="#fff" />
    {['#7fa8d6', '#9ccfa6', '#ffd978', '#f09a80'].map((c, i) => (
      <rect key={c} x={97 + i * 12.4} y="125" width="10.6" height="10" rx="2" fill={c} />
    ))}
    <path d="M176 122q-12 6 -24 6" stroke="#f09a80" strokeWidth="11" strokeLinecap="round" fill="none" />
    <circle cx="151" cy="128" r="5.5" fill={SKIN} />
    <path d="M58 128q8 8 24 8" stroke="#a184ab" strokeWidth="10" strokeLinecap="round" fill="none" />
    <circle cx="85" cy="136" r="5.5" fill={SKIN} />
  </>
)

// 中度：出門要有人牽著
const Moderate = () => (
  <>
    <rect width="240" height="160" fill="#fdecd2" />
    <circle cx="198" cy="34" r="16" fill="#ffd27a" />
    <path d="M0 96q40 -30 84 -8t80 -6t76 4v74H0Z" fill="#cfe0b8" />
    <path d="M0 122q60 -14 120 -6t120 -4v48H0Z" fill="#b4d09c" />
    <path d="M70 160q20 -28 52 -34q30 4 54 34Z" fill="#f3dcb8" />
    {/* 樹 */}
    <path d="M30 122V84" stroke="#a3764f" strokeWidth="7" strokeLinecap="round" />
    <circle cx="30" cy="62" r="24" fill="#8fb996" />
    <circle cx="16" cy="74" r="14" fill="#7aa884" />
    <circle cx="46" cy="76" r="14" fill="#a5c9a9" />
    {/* 站牌 */}
    <path d="M214 128V76" stroke="#8c95a1" strokeWidth="4" strokeLinecap="round" />
    <rect x="200" y="62" width="28" height="20" rx="4" fill="#5b86bb" />
    <Heart x={214} y={72} s={0.7} />
    {/* 奶奶拿拐杖 */}
    <path d="M78 146v8M94 146v8" stroke="#6b5a63" strokeWidth="9" strokeLinecap="round" />
    <path d="M62 148q-2 -56 26 -56t24 56q-25 7 -50 0Z" fill="#b79ac0" />
    <path d="M80 93l7 12l7 -12Z" fill="#fff6ee" />
    <Granny x={87} y={72} />
    <path d="M68 106q-10 14 -8 22" stroke="#a184ab" strokeWidth="10" strokeLinecap="round" fill="none" />
    <path d="M57 156V130q0 -7 7 -7" stroke="#8a5a3a" strokeWidth="4" strokeLinecap="round" fill="none" />
    <circle cx="60" cy="128" r="5.5" fill={SKIN} />
    {/* 家人扶著 */}
    <path d="M140 142v12M156 142v12" stroke="#3f5673" strokeWidth="10" strokeLinecap="round" />
    <path d="M124 146q-2 -62 24 -62t26 62q-25 6 -50 0Z" fill="#f09a80" />
    <path d="M142 86q6 7 12 0v-6h-12Z" fill={SKIN_SHADE} />
    <Carer x={148} y={62} />
    <path d="M130 100q-10 16 -24 16" stroke="#e58468" strokeWidth="10" strokeLinecap="round" fill="none" />
    <circle cx="105" cy="116" r="5.5" fill={SKIN} />
    <Leaf x={196} y={150} />
    <Leaf x={24} y={152} flip />
  </>
)

// 重度：吃飯、起身都要人照顧
const Severe = () => (
  <>
    <rect width="240" height="160" fill="#fde7e3" />
    <rect y="130" width="240" height="30" fill="#f6cfc6" />
    {/* 燈 */}
    <path d="M24 130V66" stroke="#b98d68" strokeWidth="4" />
    <path d="M10 66l7 -26h14l7 26Z" fill="#ffd978" />
    <circle cx="24" cy="70" r="30" fill="#ffe9a8" opacity="0.35" />
    {/* 窗簾 */}
    <rect x="176" y="14" width="50" height="58" rx="4" fill="#fff" />
    <rect x="180" y="18" width="42" height="50" fill="#cfe3f3" />
    <path d="M176 12h18q0 34 -14 60h-4ZM226 12h-18q0 34 14 60h4Z" fill="#ee9f92" />
    {/* 床 */}
    <rect x="42" y="62" width="10" height="84" rx="5" fill="#b98d68" />
    <rect x="50" y="78" width="46" height="46" rx="14" fill="#fff" />
    <rect x="48" y="118" width="122" height="22" rx="6" fill="#fff6ee" />
    <path d="M60 122q0 -26 24 -26q22 0 26 26Z" fill="#b79ac0" />
    <Granny x={84} y={82} />
    <path d="M76 116q40 -14 82 -4q12 3 12 14v14H72q-4 -14 4 -24Z" fill="#8fb4d9" />
    <path d="M76 116q40 -14 82 -4l2 9q-44 -9 -86 5Z" fill="#fff" opacity="0.75" />
    <g fill="#fff" opacity="0.7">
      <circle cx="104" cy="130" r="3" />
      <circle cx="126" cy="126" r="3" />
      <circle cx="148" cy="131" r="3" />
    </g>
    <rect x="164" y="104" width="9" height="44" rx="4.5" fill="#b98d68" />
    {/* 家人餵飯 */}
    <path d="M160 160q-2 -62 26 -62t30 62Z" fill="#f09a80" />
    <path d="M180 99q6 7 12 0v-6h-12Z" fill={SKIN_SHADE} />
    <Carer x={186} y={76} />
    <path d="M170 116q-14 2 -26 -10" stroke="#e58468" strokeWidth="10" strokeLinecap="round" fill="none" />
    <circle cx="143" cy="105" r="5.5" fill={SKIN} />
    <path d="M143 105L118 96" stroke="#9aa3ad" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="115" cy="95" rx="5.5" ry="3.6" fill="#c5ccd4" transform="rotate(20 115 95)" />
    <path d="M160 130h28a14 13 0 0 1 -28 0Z" fill="#fff" />
    <ellipse cx="174" cy="130" rx="14" ry="3.6" fill="#ffe3b0" />
    <circle cx="190" cy="134" r="5.5" fill={SKIN} />
    <Heart x={128} y={52} s={1.1} />
    <Heart x={146} y={36} s={0.7} />
  </>
)

const ART: Record<ServiceStage, { el: () => React.ReactElement; alt: string }> = {
  veryMild: { el: VeryMild, alt: '奶奶自己端著茶，牆上有圈起日期的月曆和便利貼幫忙記事' },
  mild: { el: Mild, alt: '家人坐在奶奶旁邊，提醒奶奶吃藥盒裡的藥' },
  moderate: { el: Moderate, alt: '奶奶拿著拐杖散步，家人在旁邊扶著' },
  severe: { el: Severe, alt: '奶奶躺在床上，家人坐在床邊餵飯' },
}

export default function StageArt({ stage }: { stage: ServiceStage }) {
  const { el: Art, alt } = ART[stage]
  return (
    <svg className="stage-art" viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
      <Art />
    </svg>
  )
}
