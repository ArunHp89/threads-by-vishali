import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Img } from '../components/Img'
import { LoopVideo } from '../components/LoopVideo'
import { ProductCard } from '../components/ProductCard'
import { ContactBand, InstagramGallery } from '../components/Sections'
import { Ornament, Reveal } from '../components/Motion'
import { StitchLine } from '../components/StitchLine'
import { getFeaturedProducts } from '../data/products'
import { creditLine, stock } from '../lib/stock'
import { usePageMeta } from '../lib/usePageMeta'

/*
 * Story copy below is a starting draft written in Vishali's voice.
 * Edit it with her real story, dates and details.
 */

const skills = [
  { name: 'Pattern cutting', text: 'Drafting from your measurements, not a size chart.' },
  { name: 'Suit and dress stitching', text: 'Kurtis, salwar suits, anarkalis and dresses.' },
  { name: 'Blouse construction', text: 'Princess cuts, padded blouses and deep backs that sit right.' },
  { name: 'Hand embroidery', text: 'Chain, satin, stem, French knot, lazy daisy and mirror work.' },
  { name: 'Maggam and zardosi', text: 'Bridal work with beads, kundan and metallic thread.' },
  { name: 'Finishing', text: 'Hand-rolled hems, piping, latkans, tassels and gota.' },
]

// Replace these with photos of Vishali's own studio when available (public/images/portfolio/).
const studioImages = [
  stock('studio/fashion-studio', 'images/brand/studio-1.svg'),
  stock('stitching/thread-spools-01', 'images/brand/studio-2.svg'),
  stock('stitching/tailoring-tools-01', 'images/brand/studio-3.svg'),
]

const processImages = [
  stock('studio/moodboard-01', 'images/products/festive-lehenga-set-2.svg'),
]

/** Steps 2 to 4 are clips from the studio (files in /public/videos). */
const processVideos = [
  { name: 'ironing-fabric', label: 'Pressing printed fabric before cutting' },
  { name: 'measuring-fabric', label: 'Measuring fabric with a scale and marking it' },
  { name: 'hand-stitching-dupatta', label: 'Hand stitching an embroidered dupatta' },
]

const craftVideo = { name: 'machine-stitching', label: 'Pink fabric being stitched on a sewing machine', caption: 'Stitched on the machine, finished by hand' }

const craftDetails = [
  { ...stock('hanky-designs/embroidered-linen-01', 'images/products/bridal-maggam-blouse-2.svg'), caption: 'Tonal embroidery on linen' },
  { ...stock('stitching/tape-and-scissors', 'images/products/monogram-hanky-2.svg'), caption: 'Measured, cut, finished' },
]

export default function About() {
  usePageMeta('About Vishali', 'The story, skills and working process behind Threads by Vishali.')
  const best = getFeaturedProducts().slice(0, 3)
  const [placeholders, setPlaceholders] = useState(false)
  const [processPlaceholders, setProcessPlaceholders] = useState(false)
  const [craftPlaceholders, setCraftPlaceholders] = useState(false)

  return (
    <>
      <section className="container-page grid items-end gap-10 pb-12 pt-10 sm:pb-16 sm:pt-16 md:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <h1 className="text-[2.6rem] leading-[1.02] sm:text-7xl lg:text-[5.5rem]">A studio built one stitch at a time</h1>
          <StitchLine variant="loop" className="mt-5 h-10 w-full max-w-lg text-madder" />
        </div>
        <div className="arch mx-auto aspect-[4/5] w-4/5 max-w-sm bg-cream md:w-full md:max-w-none">
          <Img image={{ src: 'brand/monogram.svg', alt: 'Threads by Vishali monogram' }} priority className="!object-contain p-10 sm:p-14" />
        </div>
      </section>

      {/* Story */}
      <section aria-labelledby="story-title" className="border-t border-beige">
        <div className="container-page grid gap-10 py-20 lg:grid-cols-[0.6fr_1fr] lg:gap-20 lg:py-24">
          <h2 id="story-title" className="text-4xl sm:text-5xl">
            My story
          </h2>
          <div className="max-w-[38rem] space-y-5 font-display text-[1.3rem] leading-[1.7] text-charcoal sm:text-[1.4rem]">
            <p>
              I learnt to thread a needle at my mother’s sewing machine, long before I knew what a pattern was. The first thing I
              embroidered was a hanky — crooked flowers, too many knots — and I still have it.
            </p>
            <p>
              Over the years I stitched for cousins, then friends, then friends of friends. When I started posting my work on
              Instagram, messages came in from people I had never met, asking for a blouse like this or a suit in that colour.
              Threads by Vishali grew out of those conversations.
            </p>
            <p>
              I still work the same way. You tell me what you want, I listen to how you want to feel wearing it, and I make it for
              you — one piece at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Studio mood (stock photos, not Vishali's studio) */}
      <figure aria-label="The craft" className="container-page">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          <div className="col-span-2 aspect-[4/3] overflow-hidden bg-cream md:col-span-1 md:aspect-[4/5]">
            <Img image={studioImages[0]} sizes="(min-width: 768px) 33vw, 100vw" onFallback={() => setPlaceholders(true)} />
          </div>
          <div className="aspect-[4/5] overflow-hidden bg-cream">
            <Img image={studioImages[1]} sizes="(min-width: 768px) 33vw, 50vw" onFallback={() => setPlaceholders(true)} />
          </div>
          <div className="aspect-[4/5] overflow-hidden bg-cream">
            <Img image={studioImages[2]} sizes="(min-width: 768px) 33vw, 50vw" onFallback={() => setPlaceholders(true)} />
          </div>
        </div>
        {!placeholders && <figcaption className="mt-3 text-sm text-brown">{creditLine(studioImages)}.</figcaption>}
      </figure>

      {/* Skills */}
      <section aria-labelledby="skills-title" className="container-page py-14 sm:py-20 lg:py-28">
        <h2 id="skills-title" className="text-4xl sm:text-5xl">
          What I do with my hands
        </h2>
        <dl className="mt-10 grid gap-x-12 border-t border-charcoal/20 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.name} className="border-b border-charcoal/20 py-6">
              <dt className="font-display text-2xl">{s.name}</dt>
              <dd className="mt-1.5 text-walnut">{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="bg-maroon text-ivory">
        <div className="container-page py-14 sm:py-20 lg:py-28">
          <Ornament className="mb-5 text-gold" />
          <h2 id="process-title" className="max-w-2xl text-4xl text-ivory sm:text-5xl">
            How a piece comes together
          </h2>
          <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-12 md:grid-cols-4 md:gap-8">
            {[
              ['Listening', 'We talk on WhatsApp about the occasion, what you like and what never fits right.'],
              ['Sketch and fabric', 'I sketch the design and share fabric options, or work with fabric you send.'],
              ['Cutting and stitching', 'Your pattern is drafted from your measurements. Progress photos come your way.'],
              ['Hand finishing', 'Embroidery, hems and details are done by hand, then it is pressed, packed and sent.'],
            ].map(([title, text], i) => (
              <li key={title}>
                <div className="mb-4 aspect-square overflow-hidden bg-cream sm:mb-5 sm:aspect-[4/5]">
                  {processImages[i] ? (
                    <Img image={processImages[i]} sizes="(min-width: 768px) 25vw, 100vw" onFallback={() => setProcessPlaceholders(true)} />
                  ) : (
                    <LoopVideo name={processVideos[i - processImages.length].name} label={processVideos[i - processImages.length].label} />
                  )}
                </div>
                <div className="border-t border-gold/40 pt-5">
                <span className="font-display text-3xl italic text-gold">{i + 1}</span>
                <h3 className="mt-2 font-sans text-lg font-medium text-ivory">{title}</h3>
                <p className="mt-1.5 text-ivory/75">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          {!processPlaceholders && <p className="mt-8 text-sm text-ivory/60">{creditLine(processImages)}.</p>}
        </div>
      </section>

      {/* Craftsmanship */}
      <section aria-labelledby="craft-title" className="container-page py-14 sm:py-20 lg:py-28">
        <h2 id="craft-title" className="text-4xl sm:text-5xl">
          The craft, up close
        </h2>
        <p className="lede mt-4 max-w-xl">The part you notice when you hold it: the stitches, the finishing, the inside seams.</p>
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
          <Reveal as="li" image className="w-[72%] shrink-0 snap-start sm:w-auto">
            <figure>
              <div className="aspect-square overflow-hidden bg-cream">
                <LoopVideo name={craftVideo.name} label={craftVideo.label} />
              </div>
              <figcaption className="mt-3 font-display text-lg italic text-walnut">{craftVideo.caption}</figcaption>
            </figure>
          </Reveal>
          {craftDetails.map((d, i) => (
            <Reveal as="li" image delay={(i + 1) * 120} key={d.src} className="w-[72%] shrink-0 snap-start sm:w-auto">
              <figure>
                <div className="aspect-square overflow-hidden bg-cream">
                  <Img image={d} sizes="(min-width: 640px) 33vw, 100vw" onFallback={() => setCraftPlaceholders(true)} />
                </div>
                <figcaption className="mt-3 font-display text-lg italic text-walnut">{d.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        {!craftPlaceholders && <p className="mt-6 text-sm text-brown">{creditLine(craftDetails)}.</p>}
      </section>

      {/* Best projects */}
      <section aria-labelledby="best-title" className="border-t border-beige bg-cream">
        <div className="container-page py-14 sm:py-20 lg:py-28">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="best-title" className="text-4xl sm:text-5xl">
              Designs to order
            </h2>
            <Link to="/collections" className="link-underline self-start text-[0.95rem] sm:self-auto">
              See all designs
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3">
            {best.map((p, i) => (
              <li key={p.id} className={i === 0 ? 'col-span-2 md:col-span-1' : ''}>
                <ProductCard product={p} showCategory />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <InstagramGallery />
      <div className="border-t border-beige">
        <ContactBand />
      </div>
    </>
  )
}
