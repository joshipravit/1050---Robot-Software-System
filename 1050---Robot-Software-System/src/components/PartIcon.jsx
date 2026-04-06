function PartIcon({ part, dimmed = false }) {
  const stroke = dimmed ? '#9ca3af' : '#0f172a'
  const fill = dimmed ? '#e5e7eb' : '#dbeafe'

  switch (part) {
    case 'batteryModule':
      return (
        <svg className="part-icon" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="12" y="18" width="38" height="28" rx="6" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x="50" y="27" width="4" height="10" rx="1.5" fill={stroke} />
          <path d="M26 24 V40 M20 32 H32" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M38 24 H44 V40 H38" fill="none" stroke={stroke} strokeWidth="2" />
        </svg>
      )
    case 'plow':
      return (
        <svg className="part-icon" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="8" y="20" width="18" height="8" rx="2" fill={fill} stroke={stroke} strokeWidth="2" />
          <path d="M24 28 L56 38 L56 50 L24 40 Z" fill={fill} stroke={stroke} strokeWidth="2" />
          <circle cx="16" cy="34" r="4" fill="#fff" stroke={stroke} strokeWidth="2" />
        </svg>
      )
    case 'saltDispenser':
      return (
        <svg className="part-icon" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="18" y="10" width="28" height="34" rx="6" fill={fill} stroke={stroke} strokeWidth="2" />
          <path d="M24 20 H40" stroke={stroke} strokeWidth="2" />
          <path d="M32 44 V54" stroke={stroke} strokeWidth="2" />
          <circle cx="32" cy="58" r="2" fill={stroke} />
          <circle cx="26" cy="58" r="2" fill={stroke} />
          <circle cx="38" cy="58" r="2" fill={stroke} />
        </svg>
      )
    case 'liquidSaltDispenser':
      return (
        <svg className="part-icon" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="20" y="8" width="24" height="40" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
          <path d="M26 20 C28 26, 36 26, 38 20" fill="none" stroke={stroke} strokeWidth="2" />
          <path d="M32 48 V58" stroke={stroke} strokeWidth="2" />
          <rect x="26" y="56" width="12" height="4" rx="2" fill={stroke} />
        </svg>
      )
    case 'brush':
      return (
        <svg className="part-icon" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="10" y="16" width="36" height="10" rx="4" fill={fill} stroke={stroke} strokeWidth="2" />
          <path d="M46 18 L56 10" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M14 28 V44 M20 28 V46 M26 28 V46 M32 28 V45 M38 28 V43" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case 'trackWheels':
      return (
        <svg className="part-icon" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="12" y="14" width="40" height="36" rx="16" fill={fill} stroke={stroke} strokeWidth="2" />
          <circle cx="24" cy="32" r="6" fill="#fff" stroke={stroke} strokeWidth="2" />
          <circle cx="40" cy="32" r="6" fill="#fff" stroke={stroke} strokeWidth="2" />
          <path d="M16 22 H48 M16 42 H48" stroke={stroke} strokeWidth="2" />
        </svg>
      )
    case 'lcdScreen':
      return (
        <svg className="part-icon" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="10" y="12" width="44" height="30" rx="4" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x="16" y="18" width="32" height="18" rx="2" fill="#fff" stroke={stroke} strokeWidth="1.5" />
          <rect x="28" y="42" width="8" height="8" rx="1" fill={stroke} />
          <rect x="22" y="50" width="20" height="3" rx="1.5" fill={stroke} />
        </svg>
      )
    default:
      return null
  }
}

export default PartIcon
