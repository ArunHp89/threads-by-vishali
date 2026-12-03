import { Check } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { WhatsAppIcon } from '../components/icons'
import { Img } from '../components/Img'
import { LoopVideo } from '../components/LoopVideo'
import { ProductGrid } from '../components/ProductCard'
import { Breadcrumbs, CustomDesignBand } from '../components/Sections'
import { categories, getCategory } from '../data/categories'
import { getProductsByCategory } from '../data/products'
import { creditLine } from '../lib/stock'
import { usePageMeta } from '../lib/usePageMeta'
import { buildWhatsAppUrl, categoryEnquiryMessage } from '../lib/whatsapp'
import NotFound from './NotFound'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = getCategory(slug)
  const [placeholders, setPlaceholders] = useState(false)
  usePageMeta(category?.name ?? 'Collection not found', category?.description ?? '')

  if (!category) return <NotFound />

  const products = getProductsByCategory(category.slug)
  const photos = category.video ? category.gallery.slice(1) : category.gallery
  const others = categories.filter((c) => c.slug !== category.slug)

  return (
    <>
      <section className="container-page pb-16 pt-8 sm:pt-12">
        <Breadcrumbs items={[{ label: 'Collections', to: '/collections' }, { label: category.name }]} />

        <div className="mt-4 grid gap-8 sm:mt-8 sm:gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h1 className="text-[2.6rem] leading-[1.02] sm:text-6xl">{category.name}</h1>
            <p className="lede mt-5 max-w-xl">{category.description}</p>

            {category.pricingNote && <p className="mt-6 font-display text-xl italic text-madder">{category.pricingNote}</p>}

            <h2 className="mt-8 font-sans text-base font-medium">What you can order</h2>
            <ul className="mt-3 space-y-2">
              {category.offerings.map((o) => (
                <li key={o} className="flex gap-3 text-walnut">
                  <Check size={18} className="mt-1 shrink-0 text-madder" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(categoryEnquiryMessage(category))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon className="text-lg" />
                Enquire on WhatsApp
              </a>
              <Link to={`/custom-design?type=${category.slug}`} className="btn-outline">
                Request a custom order
              </Link>
            </div>
          </div>

          <figure>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {category.gallery.map((image, i) => (
                <div key={image.src + i} className={`overflow-hidden bg-cream ${i === 0 ? 'arch col-span-2 aspect-[4/5] sm:aspect-[5/5]' : 'aspect-[4/5]'} ${i === 3 ? 'hidden sm:block' : ''}`}>
                  {i === 0 && category.video ? (
                    <LoopVideo name={category.video.name} label={category.video.label} priority />
                  ) : (
                    <Img image={image} priority={i === 0} sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} onFallback={() => setPlaceholders(true)} />
                  )}
                </div>
              ))}
            </div>
            {!placeholders && creditLine(photos) && (
              <figcaption className="mt-3 text-sm text-brown">
                Reference photos. {creditLine(photos)}.
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      <section aria-labelledby="designs-title" className="border-t border-beige bg-cream">
        <div className="container-page py-12 sm:py-16 lg:py-24">
          <h2 id="designs-title" className="text-4xl sm:text-5xl">
            Available designs
          </h2>
          <div className="mt-10">
            {products.length > 0 ? (
              <ProductGrid products={products} />
            ) : (
              <div className="max-w-lg">
                <p className="lede">New designs for this collection are on the way. Describe what you have in mind and it can be made for you.</p>
                <Link to={`/custom-design?type=${category.slug}`} className="btn-primary mt-6">
                  Request a custom order
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <CustomDesignBand workType={category.slug} />

      <nav aria-labelledby="more-title" className="container-page py-12 sm:py-16 lg:py-20">
        <h2 id="more-title" className="text-3xl sm:text-4xl">
          More from the studio
        </h2>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {others.map((c) => (
            <li key={c.slug}>
              <Link to={`/collections/${c.slug}`} className="link-underline font-display text-xl">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
