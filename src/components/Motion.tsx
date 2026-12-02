import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Watches every [data-reveal] element and adds .is-visible as it scrolls into view.
 * Mounted once in the layout; re-scans on route change and when new content renders.
 */
export function RevealObserver() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    const root = document.documentElement
    if (!('IntersectionObserver' in window)) return
    root.classList.add('js-reveal')

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const scan = () =>
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => io.observe(el))
    scan()
    // Lazy-loaded pages render after this effect; pick up their elements too.
    const mo = new MutationObserver(scan)
    mo.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname, search])
  return null
}

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
  image = false,
}: {
  children: ReactNode
  delay?: number
  as?: 'div' | 'li' | 'section' | 'figure'
  className?: string
  /** Wipe-up reveal for photos instead of a fade */
  image?: boolean
}) {
  return (
    <Tag data-reveal={image ? 'image' : ''} className={className} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/** Endless scrolling strip of words separated by a small gold flower. */
export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-xl italic sm:px-9 sm:text-2xl">{item}</span>
          <Buti className="size-4 text-gold" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

/** Small five-petal buti flower, the ornament used across the site. */
export function Buti({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="12" cy="6.5" rx="2.6" ry="5" transform={`rotate(${a} 12 12)`} />
        ))}
      </g>
      <circle cx="12" cy="12" r="2.2" fill="currentColor" opacity=".55" />
    </svg>
  )
}

/** Gold ornamental divider: line, buti, line. */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-current opacity-60" />
      <svg viewBox="0 0 64 24" className="h-5 w-14" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M2 12 C 12 4, 20 4, 26 12 C 20 20, 12 20, 2 12 Z" />
          <path d="M62 12 C 52 4, 44 4, 38 12 C 44 20, 52 20, 62 12 Z" />
        </g>
        <g fill="currentColor">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="32" cy="7" rx="2.2" ry="4.4" transform={`rotate(${a} 32 12)`} />
          ))}
        </g>
      </svg>
      <span className="h-px w-12 bg-current opacity-60" />
    </div>
  )
}
