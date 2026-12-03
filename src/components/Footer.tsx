import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site'
import { categories } from '../data/categories'
import { buildWhatsAppUrl, generalMessage } from '../lib/whatsapp'
import { asset } from '../lib/format'
import { InstagramIcon, WhatsAppIcon } from './icons'
import { Ornament } from './Motion'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-maroon-deep pb-24 pt-12 sm:pt-16 text-ivory/80 md:pb-12">
      <div className="container-page">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-block" aria-label="Threads by Vishali, home">
              <img src={asset('brand/logo-circle.svg')} alt="Threads by Vishali, Handcrafted Comfort" width={432} height={432} loading="lazy" className="h-36 w-36 sm:h-40 sm:w-40" />
            </Link>
            <Ornament className="mt-5 text-gold" />
            <p className="mt-5 max-w-sm leading-relaxed">
              Custom stitching, hand embroidery and handmade pieces, made one at a time. {siteConfig.location}.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={buildWhatsAppUrl(generalMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-12 place-items-center border border-gold/40 text-xl text-gold-soft transition-colors hover:border-gold hover:text-ivory"
                aria-label="WhatsApp (opens in a new tab)"
              >
                <WhatsAppIcon />
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-12 place-items-center border border-gold/40 text-xl text-gold-soft transition-colors hover:border-gold hover:text-ivory"
                aria-label="Instagram (opens in a new tab)"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          <nav aria-label="Collections">
            <h2 className="font-display text-xl italic text-gold-soft">Collections</h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={`/collections/${c.slug}`} className="transition-colors hover:text-ivory">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Studio">
            <h2 className="font-display text-xl italic text-gold-soft">Studio</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/custom-design" className="transition-colors hover:text-ivory">
                  Request a custom design
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-ivory">
                  About Vishali
                </Link>
              </li>
              <li>
                <Link to="/collections" className="transition-colors hover:text-ivory">
                  All designs
                </Link>
              </li>
              <li>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ivory">
                  @{siteConfig.instagramHandle}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t sm:mt-14 border-gold/20 pt-6 text-sm text-ivory/60 sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.brandName}
          </p>
          <p>Orders and enquiries are handled on WhatsApp.</p>
        </div>
      </div>
    </footer>
  )
}
