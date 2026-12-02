/**
 * The Threads by Vishali mark: a "V" made of a needle and a running stitch,
 * framed in an arch. Source files and exports live in /brand.
 */
export function LogoMark({ className = '', ground = '#4A1A22' }: { className?: string; ground?: string }) {
  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden="true" focusable="false">
      <path d="M14 240 V100 A86 86 0 0 1 186 100 V240 Z" fill={ground} />
      <path d="M26 240 V102 A74 74 0 0 1 174 102 V240" fill="none" stroke="#C4A06A" strokeWidth="3" />
      <g transform="translate(12 30) scale(0.88)">
        <path d="M60 62 L100 190" fill="none" stroke="#E3CFA6" strokeWidth="7" strokeLinecap="round" strokeDasharray="13 9" />
        <circle cx="60" cy="60" r="6" fill="#E3CFA6" />
        <path
          d="M134.4,78.2 C 146,40 162,34 158,52 C 155,64 140,62 150,44"
          fill="none"
          stroke="#E3CFA6"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path d="M100,190 L118.5,145.9 L143.3,65.3 L140,60 L134.3,62.5 L109.5,143.1Z" fill="#C4A06A" />
        <ellipse cx="134.4" cy="78.2" rx="7.48" ry="1.71" transform="rotate(-72.9 134.4 78.2)" fill={ground} />
      </g>
    </svg>
  )
}
