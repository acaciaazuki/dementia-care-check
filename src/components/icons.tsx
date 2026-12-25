// 統一風格的線條圖示（取代原生表情符號）。全部是 currentColor，顏色由外層決定。
import type { ReactElement } from 'react'

const base = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
}

export const HomeHeartIcon = () => (
  <svg {...base}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9v11h14V9" />
    <path d="M12 17.5s-3.2-1.9-3.2-4a1.7 1.7 0 0 1 3.2-.8 1.7 1.7 0 0 1 3.2.8c0 2.1-3.2 4-3.2 4Z" fill="currentColor" stroke="none" />
  </svg>
)

export const CaregiverIcon = () => (
  <svg {...base}>
    <circle cx="9" cy="7" r="3.2" />
    <path d="M3 20v-1.5A5.5 5.5 0 0 1 8.5 13h1A5.5 5.5 0 0 1 15 18.5V20" />
    <path d="M18.5 13.6s-2.6-1.5-2.6-3.3a1.4 1.4 0 0 1 2.6-.7 1.4 1.4 0 0 1 2.6.7c0 1.8-2.6 3.3-2.6 3.3Z" />
  </svg>
)

export const DocumentIcon = () => (
  <svg {...base}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
    <path d="M14 3v5h5" />
    <path d="M9 13h6M9 17h4" />
  </svg>
)

export const PhoneIcon = () => (
  <svg {...base}>
    <path d="M5 4h3l2 5-2.2 1.3a11 11 0 0 0 5.9 5.9L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
)

export const PinIcon = () => (
  <svg {...base}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
)

export const FolderIcon = () => (
  <svg {...base}>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    <path d="M8 13h8" />
  </svg>
)

export const NotebookIcon = () => (
  <svg {...base}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 3v18M12 8h4M12 12h4" />
  </svg>
)

export const WarningIcon = () => (
  <svg {...base} width={30} height={30}>
    <path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" fill="currentColor" stroke="currentColor" />
    <path d="M12 9.5v4.5" stroke="#fff" />
    <circle cx="12" cy="17" r="0.6" fill="#fff" stroke="#fff" />
  </svg>
)

export const ArrowIcon = () => (
  <svg {...base} width={26} height={26} strokeWidth={2.5}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export type IconComp = () => ReactElement

export const QuizIcon = () => (
  <svg {...base}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14 9.5h2.5M14 15.5h2.5" />
  </svg>
)

export const ResultIcon = () => (
  <svg {...base}>
    <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </svg>
)

export const MapIcon = () => (
  <svg {...base}>
    <path d="m9 4-6 2.5v13L9 17l6 2.5 6-2.5v-13L15 6.5Z" />
    <path d="M9 4v13M15 6.5v13" />
  </svg>
)

export const HandHeartIcon = () => (
  <svg {...base}>
    <path d="M12 11.5s-3.5-2.1-3.5-4.4A1.9 1.9 0 0 1 12 6a1.9 1.9 0 0 1 3.5 1.1c0 2.3-3.5 4.4-3.5 4.4Z" />
    <path d="M3 15h3l4 2.5h4.5a1.5 1.5 0 0 0 0-3H11" />
    <path d="M14.5 14.5 19 13a1.6 1.6 0 0 1 1.5 2.6L15 20H6l-3-1.5" />
  </svg>
)

export const BrainIcon = () => (
  <svg {...base}>
    <path d="M9.5 4A2.5 2.5 0 0 0 7 6.5 3 3 0 0 0 4.5 10a3 3 0 0 0 .8 4.8A3 3 0 0 0 9 19.5a2 2 0 0 0 3-.5V5.5A2.5 2.5 0 0 0 9.5 4Z" />
    <path d="M14.5 4A2.5 2.5 0 0 1 17 6.5a3 3 0 0 1 2.5 3.5 3 3 0 0 1-.8 4.8 3 3 0 0 1-3.7 4.7 2 2 0 0 1-3-.5" />
  </svg>
)

export const BriefcaseIcon = () => (
  <svg {...base}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12.5h18" />
  </svg>
)

export const ShieldIcon = () => (
  <svg {...base}>
    <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z" />
    <path d="M9.5 11V9.5a2.5 2.5 0 0 1 5 0V11M8.5 11h7v5h-7Z" />
  </svg>
)

export const BookIcon = () => (
  <svg {...base}>
    <path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2Z" />
    <path d="M4 20a2 2 0 0 0 2 1h13v-3M8 7h7" />
  </svg>
)

export const ScaleIcon = () => (
  <svg {...base}>
    <path d="M12 3v18M7 21h10M5 7h14" />
    <path d="m5 7-3 6a3 3 0 0 0 6 0Zm14 0-3 6a3 3 0 0 0 6 0Z" />
  </svg>
)

export const PrinterIcon = () => (
  <svg {...base}>
    <path d="M7 9V3h10v6" />
    <rect x="3" y="9" width="18" height="8" rx="2" />
    <path d="M7 14h10v7H7Z" />
  </svg>
)

export const SaveIcon = () => (
  <svg {...base}>
    <path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path d="M7 3v5h8V3M7 21v-7h10v7" />
  </svg>
)

export const ExternalIcon = () => (
  <svg {...base} width={20} height={20}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
)

export const InfoIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
)

export const BackIcon = () => (
  <svg {...base} width={24} height={24} strokeWidth={2.5}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)

export const EditIcon = () => (
  <svg {...base}>
    <path d="M4 20h4L19 9l-4-4L4 16Z" />
    <path d="m13.5 6.5 4 4" />
  </svg>
)

export const RefreshIcon = () => (
  <svg {...base}>
    <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4" />
  </svg>
)

export const CloudIcon = () => (
  <svg {...base}>
    <path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8.5a4.8 4.8 0 0 1-.5 9.5Z" />
  </svg>
)

export const SunIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)

export const HouseIcon = () => (
  <svg {...base}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9v11h14V9" />
    <path d="M10 20v-5h4v5" />
  </svg>
)

export const BuildingIcon = () => (
  <svg {...base}>
    <rect x="4" y="3" width="16" height="18" rx="1.5" />
    <path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2" />
  </svg>
)

export const PeopleIcon = () => (
  <svg {...base}>
    <circle cx="8" cy="8" r="3" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M2.5 20v-1a5.5 5.5 0 0 1 11 0v1M14 20v-1a4 4 0 0 1 7.5-2" />
  </svg>
)

export const CheckListIcon = () => (
  <svg {...base}>
    <path d="M10 6h10M10 12h10M10 18h10" />
    <path d="m3.5 6 1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17" />
  </svg>
)

export const SpeakerIcon = () => (
  <svg {...base}>
    <path d="M4 10v4h4l5 4V6L8 10Z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7" />
    <path d="M19 6a8.5 8.5 0 0 1 0 12" />
  </svg>
)

export const StopIcon = () => (
  <svg {...base}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
  </svg>
)

export const CoinIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.6.8-2.6 2 0 2.8 5.4 1.4 5.4 4.1 0 1.2-1.2 2-2.8 2-1.2 0-2.2-.5-2.7-1.3M12 6.5V8M12 16v1.5" />
  </svg>
)

export const DoorIcon = () => (
  <svg {...base}>
    <path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
    <path d="M3.5 21h17" />
    <circle cx="14.5" cy="12.5" r=".9" fill="currentColor" />
  </svg>
)

export const StethoscopeIcon = () => (
  <svg {...base}>
    <path d="M6 3.5H5a1 1 0 0 0-1 1V9a5 5 0 0 0 10 0V4.5a1 1 0 0 0-1-1h-1" />
    <path d="M9 14v1.5a5 5 0 0 0 10 0V13" />
    <circle cx="19" cy="11" r="2" />
  </svg>
)

export const AlertBulbIcon = () => (
  <svg {...base}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
    <path d="M12 7v3.5M12 12.8v.2" />
  </svg>
)

export const WalkIcon = () => (
  <svg {...base}>
    <circle cx="13" cy="4.5" r="1.8" />
    <path d="M10 21l2.2-6.2L15 17v4M8 12.5l2.5-4.5 3.5 1.2 2 3.3M12.2 14.8l-.7-6" />
  </svg>
)

export const GavelIcon = () => (
  <svg {...base}>
    <path d="M13.5 4.5l6 6M11 7l6 6M12.2 5.8l-4.4 4.4 6 6 4.4-4.4" />
    <path d="M9.8 13.2L3.5 19.5" />
    <path d="M12 21h9" />
  </svg>
)

export const DictionaryIcon = () => (
  <svg {...base}>
    <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5Z" />
    <path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3" />
    <path d="M9.5 13l2.5-6 2.5 6M10.4 11h3.2" />
  </svg>
)

export const ShareIcon = () => (
  <svg {...base}>
    <path d="M12 15V4M8 7.5 12 3.5l4 4" />
    <path d="M7 11H6a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 18 11h-1" />
  </svg>
)

export const LinkIcon = () => (
  <svg {...base}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" />
  </svg>
)
