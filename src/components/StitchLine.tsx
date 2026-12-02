import { useId } from 'react'

interface StitchLineProps {
  className?: string
  /** Draw the thread in once on load (used only in the hero). */
  animate?: boolean
  variant?: 'wave' | 'loop' | 'straight'
}

const paths = {
  wave: 'M2 30 C 120 6, 220 54, 340 28 S 560 4, 698 26',
  loop: 'M2 40 C 140 40, 220 8, 300 22 C 360 34, 340 60, 310 50 C 280 40, 330 14, 420 22 C 520 32, 600 44, 698 18',
  straight: 'M2 30 L 698 30',
}

/**
 * A running stitch — the site's signature mark. A dashed "thread" line used
 * under headings and between a few key sections.
 */
export function StitchLine({ className = '', animate = false, variant = 'wave' }: StitchLineProps) {
  const id = useId().replace(/:/g, '')
  const d = paths[variant]
  return (
    <svg viewBox="0 0 700 64" preserveAspectRatio="none" className={`block ${className}`} aria-hidden="true" focusable="false">
      {animate && (
        <defs>
          <mask id={`m${id}`} maskUnits="userSpaceOnUse">
            <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth="10" className="thread-draw" />
          </mask>
        </defs>
      )}
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeDasharray="9 7"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        mask={animate ? `url(#m${id})` : undefined}
      />
    </svg>
  )
}
