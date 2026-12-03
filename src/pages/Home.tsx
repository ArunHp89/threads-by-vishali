import { Link } from 'react-router-dom'
import { WhatsAppIcon } from '../components/icons'
import { Img } from '../components/Img'
import { LoopVideo } from '../components/LoopVideo'
import { Marquee, Ornament, Reveal } from '../components/Motion'
import { ProductCard, ProductGrid } from '../components/ProductCard'
import { ContactBand, CustomDesignBand, InstagramGallery, Testimonials } from '../components/Sections'
import { StitchLine } from '../components/StitchLine'
import { categories } from '../data/categories'
import { getAllProducts, getPopularProducts } from '../data/products'
import { usePageMeta } from '../lib/usePageMeta'
import { buildWhatsAppUrl, generalMessage } from '../lib/whatsapp'

/** Products shown in the "Featured creations" spread, in order. The first is shown large. */
const FEATURED = ['ivory-block-print-kurta-set', 'deep-back-saree-blouse', 'floral-designer-suit', 'bridal-maggam-blouse', 'blossom-name-hoop']

const CRAFTS = ['Custom suits', 'Designer blouses', 'Hand embroidery', 'Bridal work', 'Embroidered hankies', 'Handmade accessories', 'Personalised gifts']

export default function Home() {
  usePageMeta(
    undefined,
    'Custom suits, kurtis, designer blouses, hand embroidery, embroidered hankies and handmade accessories by Vishali. Order on WhatsApp.',
  )
  const all = getAllProducts()
  const featured = FEATURED.map((slug) => all.find((p) => p.slug === slug)).filter((p) => p !== undefined)
  const popular = getPopularProducts()
    .filter((p) => !FEATURED.includes(p.slug))
    .slice(0, 4)

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative bg-maroon-deep text-ivory lg:grid lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative h-[68svh] min-h-[460px] overflow-hidden lg:order-2 lg:h-auto lg:min-h-0">
          <LoopVideo name="hero-bridal" label="A bride in a red embroidered lehenga and kundan jewellery" priority className="object-[center_22%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep via-maroon-deep/35 to-transparent lg:bg-gradient-to-r lg:from-maroon-deep/70 lg:via-transparent" />
        </div>

        <div className="relative -mt-16 px-5 pb-12 sm:-mt-24 sm:px-8 lg:static lg:mt-0 lg:flex lg:flex-col lg:justify-center lg:px-14 lg:py-20 xl:px-20">
          <Ornament className="hero-rise text-gold" />
          <h1 className="hero-rise mt-5 text-[3.25rem] leading-[0.98] text-ivory [animation-delay:150ms] sm:text-7xl xl:text-[6.25rem]">
            Every stitch tells a story
          </h1>
          <StitchLine animate variant="loop" className="mt-3 h-9 w-full max-w-lg text-gold sm:h-11" />
          <p className="hero-rise mt-4 max-w-md text-lg leading-relaxed text-ivory/85 [animation-delay:350ms] sm:text-xl">
            Suits, blouses and bridal wear stitched to your measure. Hankies, hoops and keepsakes embroidered by hand.
          </p>
          <div className="hero-rise mt-8 flex flex-col gap-3 [animation-delay:500ms] sm:flex-row">
            <Link to="/collections" className="btn-light px-8">
              Explore collections
            </Link>
            <a
              href={buildWhatsAppUrl(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-gold/70 px-8 text-gold-soft hover:bg-gold hover:text-maroon-deep"
            >
              <WhatsAppIcon className="text-lg" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Ticker ---------- */}
      <div className="border-b border-beige bg-cream py-5 text-madder">
        <Marquee items={CRAFTS} />
      </div>

      {/* ---------- What the studio makes ---------- */}
      <section aria-labelledby="services-title" className="container-page py-14 sm:py-20 lg:py-28">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
          <li className="col-span-2 flex flex-col justify-end pb-2 lg:col-span-1">
            <Reveal>
              <Ornament className="text-gold" />
              <h2 id="services-title" className="mt-4 text-4xl sm:text-5xl">
                What the studio makes
              </h2>
              <p className="lede mt-4">Seven crafts, one pair of hands. Choose one to see designs and prices.</p>
            </Reveal>
          </li>
          {categories.map((c, i) => (
            <li key={c.slug} className={i === categories.length - 1 ? 'col-span-2 sm:col-span-1' : ''}>
              <Link to={`/collections/${c.slug}`} className="group block">
                <Reveal image delay={(i % 4) * 100}>
                  <span
                    className={`arch block overflow-hidden bg-cream ${i === categories.length - 1 ? 'aspect-[4/3] sm:aspect-[4/5]' : 'aspect-[4/5]'}`}
                  >
                    <Img
                      image={{ ...c.cover, alt: '' }}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                    />
                  </span>
                </Reveal>
                <span className="mt-4 block text-center font-display text-xl leading-tight transition-colors group-hover:text-madder sm:text-2xl">
                  {c.name}
                </span>
                <span className="mt-1 block text-center text-[0.9rem] text-walnut">{c.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Featured creations ---------- */}
      <section aria-labelledby="featured-title" className="relative overflow-hidden bg-maroon text-ivory">
        <div className="absolute inset-0 opacity-25" aria-hidden="true">
          <LoopVideo name="bg-red-silk" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-maroon/40 via-maroon/75 to-maroon" aria-hidden="true" />
        <div className="container-page relative py-14 sm:py-20 lg:py-28">
          <Reveal className="flex flex-col items-center text-center">
            <Ornament className="text-gold" />
            <h2 id="featured-title" className="mt-4 text-4xl text-ivory sm:text-6xl">
              Featured creations
            </h2>
            <p className="mt-4 max-w-md text-lg text-ivory/75">Pieces made to order, from everyday kurtas to bridal blouses.</p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 sm:mt-14 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
            {featured.map((p, i) => (
              <Reveal as="li" key={p.id} delay={(i % 3) * 100} className={i === 0 ? 'col-span-2 lg:row-span-2' : ''}>
                <ProductCard product={p} showCategory tone="dark" size={i === 0 ? 'large' : 'default'} />
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 text-center sm:mt-14">
            <Link to="/collections" className="btn border border-gold/70 px-8 text-gold-soft hover:bg-gold hover:text-maroon-deep">
              See all designs
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Bridal banner ---------- */}
      <section aria-labelledby="bridal-title" className="relative overflow-hidden bg-maroon-deep text-ivory">
        <div className="absolute inset-0">
          <LoopVideo name="bridal-henna" label="A bride's hennaed hands with red bangles on an embroidered lehenga" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep via-maroon-deep/70 to-maroon-deep/20 sm:bg-gradient-to-r sm:from-maroon-deep/95 sm:via-maroon-deep/60 sm:to-transparent" />
        <Reveal className="container-page relative flex min-h-[30rem] flex-col justify-end py-14 sm:min-h-[34rem] sm:justify-center lg:min-h-[38rem]">
          <Ornament className="text-gold" />
          <h2 id="bridal-title" className="mt-4 max-w-xl text-4xl text-ivory sm:text-6xl">
            Bridal work, stitched for your day
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-ivory/85">
            Zardozi and maggam blouses, lehengas and trousseau hankies, planned with you on WhatsApp from the first sketch.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/custom-design?type=custom-clothing" className="btn-light px-8">
              Plan your bridal order
            </Link>
            <Link to="/collections/blouse-designing" className="btn border border-gold/70 px-8 text-gold-soft hover:bg-gold hover:text-maroon-deep">
              See bridal blouses
            </Link>
          </div>
        </Reveal>
      </section>

      <CustomDesignBand />

      {/* ---------- Popular ---------- */}
      <section aria-labelledby="popular-title" className="container-page py-14 sm:py-20 lg:py-28">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="popular-title" className="text-4xl sm:text-5xl">
              Most ordered
            </h2>
            <p className="lede mt-3">The designs customers ask for again and again.</p>
          </div>
          <Link to="/collections" className="link-underline self-start text-[0.95rem] sm:self-auto">
            See all designs
          </Link>
        </Reveal>
        <div className="mt-10">
          <ProductGrid products={popular} showCategory />
        </div>
      </section>

      {/* ---------- Designer ---------- */}
      <section aria-labelledby="designer-title" className="bg-cream">
        <div className="container-page grid items-center gap-12 py-20 md:grid-cols-[0.8fr_1fr] lg:gap-24 lg:py-28">
          <Reveal image className="arch mx-auto aspect-[4/5] w-3/4 max-w-sm bg-blush md:w-full">
            <Img image={{ src: 'brand/monogram.svg', alt: 'Threads by Vishali monogram' }} className="!object-contain p-10 sm:p-14" />
          </Reveal>
          <Reveal>
            <h2 id="designer-title" className="text-4xl sm:text-5xl">
              Hello, I’m Vishali
            </h2>
            <blockquote className="mt-6 border-l-2 border-gold pl-5 font-display text-2xl italic leading-snug text-madder sm:text-[1.75rem]">
              “Clothes should fit the woman, not a size chart.”
            </blockquote>
            <div className="lede mt-6 max-w-xl space-y-4">
              <p>
                I started by stitching for my family and embroidering hankies as gifts. Today I design for women across India,
                and every piece is cut, stitched and finished in my studio.
              </p>
              <p>Every order starts with a conversation on WhatsApp.</p>
            </div>
            <Link to="/about" className="btn-outline mt-9">
              Read my story
            </Link>
          </Reveal>
        </div>
      </section>

      <Testimonials />
      <InstagramGallery />
      <ContactBand />
    </>
  )
}

