import { Link, useSearchParams } from 'react-router-dom'
import { Img } from '../components/Img'
import { ProductGrid } from '../components/ProductCard'
import { CustomDesignBand } from '../components/Sections'
import { categories, getCategory } from '../data/categories'
import { getAllProducts } from '../data/products'
import { usePageMeta } from '../lib/usePageMeta'

export default function Collections() {
  usePageMeta(
    'Collections',
    'Browse suit and dress stitching, blouse designing, hand embroidery, hanky designing, custom clothing, handmade accessories and personalised gifts.',
  )
  const [params, setParams] = useSearchParams()
  const active = getCategory(params.get('category') ?? undefined)
  const products = getAllProducts().filter((p) => !active || p.category === active.slug)

  const choose = (slug?: string) => {
    const next = new URLSearchParams(params)
    if (slug) next.set('category', slug)
    else next.delete('category')
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <section className="container-page pb-12 pt-10 sm:pb-16 sm:pt-16">
        <h1 className="text-[2.75rem] leading-none sm:text-7xl">Collections</h1>
        <p className="lede mt-5 max-w-xl">
          Each collection is a different craft. Open one to see the work, the prices and what can be made to order.
        </p>

        <ul className="mt-8 grid grid-cols-2 sm:mt-12 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {categories.map((c, i) => (
            <li key={c.slug} className={i === 0 ? 'col-span-2' : ''}>
              <Link to={`/collections/${c.slug}`} className="group block">
                <span className={`block overflow-hidden bg-cream ${i === 0 ? 'aspect-[4/3] lg:aspect-[8/5]' : 'aspect-[4/5]'}`}>
                  <Img image={{ ...c.cover, alt: '' }} className={`transition-transform duration-700 ease-out group-hover:scale-[1.03] ${i === 0 ? 'object-[center_22%]' : ''}`} sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} />
                </span>
                <span className="mt-3.5 block font-display text-xl leading-tight transition-colors group-hover:text-madder sm:text-2xl">
                  {c.name}
                </span>
                <span className="mt-1 block text-[0.95rem] text-walnut">{c.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-title" className="border-t border-beige bg-cream">
        <div className="container-page py-12 sm:py-16 lg:py-24">
          <h2 id="all-title" className="text-4xl sm:text-5xl">
            All designs
          </h2>
          <div role="group" aria-label="Filter by collection" className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <FilterChip label="All" pressed={!active} onClick={() => choose()} />
            {categories.map((c) => (
              <FilterChip key={c.slug} label={c.name} pressed={active?.slug === c.slug} onClick={() => choose(c.slug)} />
            ))}
          </div>
          <p className="mt-6 text-sm text-brown" aria-live="polite">
            {products.length} {products.length === 1 ? 'design' : 'designs'}
            {active ? ` in ${active.name}` : ''}
          </p>
          <div className="mt-6">
            <ProductGrid products={products} showCategory={!active} />
          </div>
        </div>
      </section>

      <CustomDesignBand />
    </>
  )
}

function FilterChip({ label, pressed, onClick }: { label: string; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-10 shrink-0 whitespace-nowrap border px-4 text-[0.9rem] transition-colors ${
        pressed ? 'border-charcoal bg-charcoal text-ivory' : 'border-beige bg-ivory text-charcoal hover:border-charcoal'
      }`}
    >
      {label}
    </button>
  )
}
