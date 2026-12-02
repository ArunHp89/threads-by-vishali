import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { buildWhatsAppUrl, generalMessage } from '../lib/whatsapp'
import { Footer } from './Footer'
import { Header } from './Header'
import { WhatsAppIcon } from './icons'
import { RevealObserver } from './Motion'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

/** Always-available WhatsApp button. Hidden on mobile product pages, which have their own sticky order bar. */
function FloatingWhatsApp() {
  const { pathname } = useLocation()
  const onProductPage = pathname.startsWith('/design/')
  // On the homepage, wait until the hero (which has its own WhatsApp button) is scrolled past.
  const [shown, setShown] = useState(pathname !== '/')
  useEffect(() => {
    if (pathname !== '/') return setShown(true)
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])
  return (
    <a
      href={buildWhatsAppUrl(generalMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      tabIndex={shown ? undefined : -1}
      aria-hidden={shown ? undefined : true}
      className={`fixed bottom-4 right-4 z-30 items-center gap-2 rounded-full bg-madder p-3.5 text-ivory sm:rounded-none sm:py-3.5 sm:pl-4 sm:pr-5 shadow-[0_10px_30px_-10px_rgba(46,42,39,0.6)] transition-[background-color,opacity,transform] duration-500 hover:bg-[#763339] sm:bottom-7 sm:right-7 ${
        onProductPage ? 'hidden md:flex' : 'flex'
      } ${shown ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      <WhatsAppIcon className="text-2xl" />
      <span className="hidden text-[0.95rem] font-medium sm:inline">Chat</span>
    </a>
  )
}

export function Layout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-charcoal px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <RevealObserver />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
