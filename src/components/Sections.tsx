import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site'
import { INSTAGRAM_IS_SAMPLE, instagramPosts, processSteps, testimonials, TESTIMONIALS_ARE_SAMPLES } from '../data/content'
import { buildWhatsAppUrl, generalMessage } from '../lib/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './icons'
import { Img } from './Img'
import { LoopVideo } from './LoopVideo'
import { Ornament, Reveal } from './Motion'

/* ---------------- Breadcrumbs ---------------- */
export function Breadcrumbs({ items }: { items: Array<{ label: string; to?: string }> }) {
  const parent = [...items].reverse().find((i) => i.to)
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-brown">
      {parent?.to && (
        <Link to={parent.to} className="-ml-1 inline-flex min-h-10 items-center gap-1 hover:text-madder sm:hidden">
          <ChevronLeft size={16} aria-hidden="true" />
          {parent.label}
        </Link>
      )}
      <ol className="hidden flex-wrap items-center gap-1.5 sm:flex">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {item.to ? (
              <Link to={item.to} className="hover:text-madder">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-charcoal">
                {item.label}
              </span>
            )}
            {i < items.length - 1 && <ChevronRight size={14} aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* ---------------- Custom design band (process) ---------------- */
export function CustomDesignBand({ workType }: { workType?: string }) {
  const to = workType ? `/custom-design?type=${encodeURIComponent(workType)}` : '/custom-design'
  return (
    <section aria-labelledby="custom-band-title" className="bg-blush">
      <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-28">
        <Reveal>
          <Ornament className="mb-5 text-madder" />
          <h2 id="custom-band-title" className="text-4xl sm:text-5xl">
            Something that doesn’t exist yet?
          </h2>
          <p className="lede mt-5 max-w-md">
            Send a picture you saved, a colour you love or just the occasion. Vishali will design it with you and stitch it to fit.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={to} className="btn-primary">
              Request a custom design
            </Link>
            <a
              href={buildWhatsAppUrl('Hello! I have an idea for a custom design and would like to discuss it.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <WhatsAppIcon className="text-lg" />
              Discuss on WhatsApp
            </a>
          </div>
        </Reveal>
        <ol className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110} className="border-t border-charcoal/25 pt-5">
              <span className="font-display text-3xl italic text-madder">{i + 1}</span>
              <h3 className="mt-2 font-sans text-lg font-medium">{step.title}</h3>
              <p className="mt-1.5 text-walnut">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Instagram gallery ---------------- */
export function InstagramGallery() {
  return (
    <section aria-labelledby="ig-title" className="container-page py-14 sm:py-20 lg:py-28">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="ig-title" className="text-4xl sm:text-5xl">
            Follow the work
          </h2>
          <p className="lede mt-3 max-w-lg">
            New pieces, fittings and works in progress go up on Instagram first.
          </p>
        </div>
        <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline shrink-0">
          <InstagramIcon className="text-lg" />
          Follow @{siteConfig.instagramHandle}
        </a>
      </div>
      <ul className="mt-10 grid grid-cols-3 gap-1.5 sm:gap-3 lg:grid-cols-6">
        {instagramPosts.map((post, i) => (
          <Reveal as="li" image delay={i * 80} key={post.id}>
            <a
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden bg-cream"
              aria-label="View on Instagram (opens in a new tab)"
            >
              <Img image={{ ...post.image, alt: '' }} sizes="(min-width: 1024px) 16vw, 33vw" className="transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-maroon/55 text-3xl text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <InstagramIcon />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
      {INSTAGRAM_IS_SAMPLE && <p className="mt-3 text-sm text-brown">Preview images. Her latest work is on Instagram.</p>}
    </section>
  )
}

/* ---------------- Testimonials ---------------- */
export function Testimonials() {
  if (testimonials.length === 0) return null
  return (
    <section aria-labelledby="testimonials-title" className="border-y border-beige bg-cream">
      <div className="container-page py-14 sm:py-20 lg:py-28">
        <Ornament className="mb-5 text-gold" />
        <h2 id="testimonials-title" className="max-w-xl text-4xl sm:text-5xl">
          Words from the people who wear it
        </h2>
        {TESTIMONIALS_ARE_SAMPLES && (
          <p className="mt-3 text-sm text-brown">Sample testimonials, to be replaced with real customer reviews.</p>
        )}
        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 120} className="w-[82%] shrink-0 snap-center bg-ivory p-7 md:w-auto md:p-9">
              <figure>
                <span aria-hidden="true" className="block font-display text-6xl leading-none text-gold">“</span>
                <blockquote className="-mt-3 font-display text-[1.4rem] leading-snug text-charcoal">{t.quote}</blockquote>
                <figcaption className="mt-5 text-[0.95rem] text-brown">
                  {t.name}, {t.context}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- WhatsApp contact band ---------------- */
export function ContactBand() {
  return (
    <section aria-labelledby="contact-title" className="relative overflow-hidden bg-blush">
      <div className="absolute inset-0" aria-hidden="true">
        <LoopVideo name="bg-beige-gold" />
      </div>
      <div className="absolute inset-0 bg-blush/80" aria-hidden="true" />
      <Reveal className="container-page relative py-14 text-center sm:py-20 lg:py-28">
      <Ornament className="justify-center text-madder" />
      <h2 id="contact-title" className="mx-auto mt-6 max-w-2xl text-4xl sm:text-6xl">
        Start your order on WhatsApp
      </h2>
      <p className="lede mx-auto mt-5 max-w-lg">
        Ask about a design, share measurements or check a delivery date. {siteConfig.responseTime}.
      </p>
      <a
        href={buildWhatsAppUrl(generalMessage())}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp mt-9 px-8"
      >
        <WhatsAppIcon className="text-xl" />
        Message Vishali
      </a>
      </Reveal>
    </section>
  )
}
