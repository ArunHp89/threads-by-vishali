import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { siteConfig } from '../config/site'
import { buildWhatsAppUrl, generalMessage } from '../lib/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './icons'
import { asset } from '../lib/format'
import { Buti } from './Motion'

const nav = [
  { to: '/collections', label: 'Collections' },
  { to: '/custom-design', label: 'Custom design' },
  { to: '/about', label: 'About Vishali' },
]

/** Vishali's logo: the embroidered V monogram beside the wordmark (files in /public/brand). */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${className}`}>
      <img src={asset('brand/monogram.svg')} alt="" width={338} height={252} className="h-10 w-auto sm:h-12" />
      <img
        src={asset('brand/wordmark-header.svg')}
        alt="Threads by Vishali"
        width={364}
        height={108}
        className="h-8 w-auto sm:h-10"
      />
    </span>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [menuTop, setMenuTop] = useState(64)
  const location = useLocation()

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [location.pathname])

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const header = document.querySelector('header')
    if (header) setMenuTop(header.getBoundingClientRect().bottom)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
    <div className="bg-maroon text-gold-soft">
      <p className="container-page flex min-h-9 items-center justify-center gap-2 py-1.5 text-center text-[0.8rem] tracking-wide sm:text-sm">
        <Buti className="size-3 shrink-0 text-gold" />
        <span className="sm:hidden">Made to measure. Delivered across India.</span>
        <span className="hidden sm:inline">Custom stitching and hand embroidery, delivered across India. Orders on WhatsApp.</span>
        <Buti className="size-3 shrink-0 text-gold" />
      </p>
    </div>
    <header className="sticky top-0 z-40 border-b border-beige/70 bg-ivory/95 backdrop-blur-sm">
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link to="/" className="min-w-0 shrink py-1" aria-label={`${siteConfig.brandName}, home`}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[0.95rem] transition-colors hover:text-madder ${isActive ? 'text-madder' : 'text-charcoal'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl text-charcoal transition-colors hover:text-madder"
            aria-label="Instagram (opens in a new tab)"
          >
            <InstagramIcon />
          </a>
          <a href={buildWhatsAppUrl(generalMessage())} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-11 px-5">
            <WhatsAppIcon className="text-lg" />
            Order on WhatsApp
          </a>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 place-items-center text-[1.35rem]"
            aria-label="Instagram (opens in a new tab)"
          >
            <InstagramIcon />
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu (outside the header: its backdrop blur would trap a fixed child) */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-ivory md:hidden"
        style={{ top: menuTop }}
      >
        <nav aria-label="Mobile" className="container-page flex flex-col pt-6">
          <NavLink to="/" end className="border-b border-beige py-5 font-display text-3xl">
            Home
          </NavLink>
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className="border-b border-beige py-5 font-display text-3xl">
              {item.label}
            </NavLink>
          ))}
          <div className="mt-10 flex flex-col gap-3 pb-10">
            <a href={buildWhatsAppUrl(generalMessage())} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon className="text-lg" />
              Order on WhatsApp
            </a>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <InstagramIcon className="text-lg" />
              Follow @{siteConfig.instagramHandle}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
