import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { categoryName } from '../data/categories'
import { formatPrice } from '../lib/format'
import type { Product } from '../types'
import { Img } from './Img'

const availabilityLabel = {
  'made-to-order': 'Made to order',
  'ready-to-ship': 'Ready to ship',
  'sold-out': 'Sold out',
} as const

interface ProductCardProps {
  product: Product
  showCategory?: boolean
  size?: 'default' | 'large'
  /** 'dark' for use on maroon bands */
  tone?: 'light' | 'dark'
}

export function ProductCard({ product, showCategory = false, size = 'default', tone = 'light' }: ProductCardProps) {
  const dark = tone === 'dark'
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden bg-cream ${size === 'large' ? 'aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[36rem]' : 'aspect-[4/5]'}`}>
        <Img image={product.images[0]} sizes="(min-width: 1024px) 25vw, 50vw" className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
        {product.images[1] && (
          <Img
            image={{ ...product.images[1], alt: '' }}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {product.availability !== 'made-to-order' && (
          <span
            className={`absolute left-3 top-3 z-10 px-2.5 py-1 text-xs font-medium ${
              product.availability === 'sold-out' ? 'bg-charcoal text-ivory' : 'bg-ivory/90 text-charcoal'
            }`}
          >
            {availabilityLabel[product.availability]}
          </span>
        )}
      </div>
      <div className="pt-3.5">
        {showCategory && <p className={`text-sm ${dark ? 'text-gold' : 'text-brown'}`}>{categoryName(product.category)}</p>}
        <h3 className={`mt-0.5 ${dark ? 'text-ivory' : ''} ${size === 'large' ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}>
          <Link to={`/design/${product.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {product.name}
          </Link>
        </h3>
        <p className={`mt-1 text-[0.95rem] ${dark ? 'text-ivory/75' : 'text-walnut'}`}>{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}

export function ProductGrid({ products, showCategory }: { products: Product[]; showCategory?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.id} data-reveal="" style={{ '--reveal-delay': `${(i % 4) * 90}ms` } as CSSProperties} className="has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-madder">
          <ProductCard product={p} showCategory={showCategory} />
        </li>
      ))}
    </ul>
  )
}
