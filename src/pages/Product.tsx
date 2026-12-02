import { Minus, Plus } from 'lucide-react'
import { useId, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { WhatsAppIcon } from '../components/icons'
import { Img } from '../components/Img'
import { ProductGrid } from '../components/ProductCard'
import { Breadcrumbs } from '../components/Sections'
import { getCategory } from '../data/categories'
import { getProduct, getRelatedProducts } from '../data/products'
import { formatPrice } from '../lib/format'
import { creditLine } from '../lib/stock'
import { usePageMeta } from '../lib/usePageMeta'
import { buildWhatsAppUrl, productOrderMessage } from '../lib/whatsapp'
import type { Product } from '../types'
import NotFound from './NotFound'

const availabilityText = {
  'made-to-order': 'Made to order',
  'ready-to-ship': 'Ready to ship',
  'sold-out': 'Sold out — can be made again on request',
} as const

export default function ProductPage() {
  const { slug } = useParams()
  const product = getProduct(slug)
  usePageMeta(product?.name ?? 'Design not found', product?.shortDescription ?? '')
  if (!product) return <NotFound />
  // key resets selections when moving between products
  return <ProductView key={product.id} product={product} />
}

function ProductView({ product }: { product: Product }) {
  const category = getCategory(product.category)
  const related = getRelatedProducts(product)
  const [imageIndex, setImageIndex] = useState(0)
  const [imageFailed, setImageFailed] = useState(false)
  const [size, setSize] = useState('')
  const [sizeError, setSizeError] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')
  const [choices, setChoices] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.customizations.map((g) => [g.id, g.options[0]])),
  )
  const sizeGroupRef = useRef<HTMLFieldSetElement>(null)
  const uid = useId()

  const soldOut = product.availability === 'sold-out'
  const needsSize = product.sizes.length > 0

  const whatsappUrl = useMemo(() => {
    const options = Object.fromEntries(product.customizations.map((g) => [g.label, choices[g.id]]))
    const message = productOrderMessage(product, {
      size: size || undefined,
      quantity,
      options,
      note: note.trim() || undefined,
    })
    return buildWhatsAppUrl(soldOut ? message.replace('I am interested in ordering:', 'I would like this sold-out design made again:') : message)
  }, [product, size, quantity, choices, note, soldOut])

  const onOrder = (e: MouseEvent<HTMLAnchorElement>) => {
    if (needsSize && !size) {
      e.preventDefault()
      setSizeError(true)
      sizeGroupRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      sizeGroupRef.current?.querySelector('input')?.focus({ preventScroll: true })
    }
  }

  const orderLabel = soldOut ? 'Ask to have it made' : 'Order on WhatsApp'

  return (
    <>
      <div className="container-page pb-12 pt-5 sm:pb-16 sm:pt-10 md:pb-20">
        <Breadcrumbs
          items={[
            { label: 'Collections', to: '/collections' },
            ...(category ? [{ label: category.name, to: `/collections/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />

        <div className="mt-4 grid gap-7 sm:mt-6 sm:gap-10 lg:mt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* ---------- Gallery ---------- */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="-mx-5 aspect-[4/5] overflow-hidden bg-cream sm:mx-0">
              <Img key={imageIndex} image={product.images[imageIndex]} sizes="(min-width: 1024px) 55vw, 100vw" priority className="fade-in" onFallback={() => setImageFailed(true)} />
            </div>
            {product.images.length > 1 && (
              <div className="mt-3 flex gap-3" role="group" aria-label="Choose image">
                {product.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={`Show image ${i + 1} of ${product.images.length}`}
                    aria-pressed={i === imageIndex}
                    className={`aspect-[4/5] w-20 overflow-hidden border-2 bg-cream transition-colors sm:w-24 ${
                      i === imageIndex ? 'border-charcoal' : 'border-transparent hover:border-beige'
                    }`}
                  >
                    <Img image={{ ...img, alt: '' }} />
                  </button>
                ))}
              </div>
            )}
            {!imageFailed && creditLine(product.images) && (
              <p className="mt-3 text-sm text-brown">
                Reference photo. {creditLine(product.images)}. Your piece is stitched to order.
              </p>
            )}
          </div>

          {/* ---------- Details & order ---------- */}
          <div>
            {category && (
              <Link to={`/collections/${category.slug}`} className="text-[0.95rem] text-brown hover:text-madder">
                {category.name}
              </Link>
            )}
            <h1 className="mt-1.5 text-[2.4rem] leading-[1.05] sm:mt-2 sm:text-5xl">{product.name}</h1>
            <p className="mt-4 font-display text-2xl">{formatPrice(product.price)}</p>
            {product.priceNote && <p className="mt-1 text-[0.95rem] text-brown">{product.priceNote}</p>}

            <p className="lede mt-5 sm:mt-6">{product.description}</p>

            <form className="mt-7 space-y-6 border-t border-beige pt-7 sm:mt-8 sm:space-y-7 sm:pt-8" onSubmit={(e) => e.preventDefault()}>
              {needsSize && (
                <fieldset ref={sizeGroupRef} aria-describedby={sizeError ? `${uid}-size-err` : undefined}>
                  <legend className="field-label">Size</legend>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <Chip
                        key={s}
                        name={`${uid}-size`}
                        label={s}
                        checked={size === s}
                        onChange={() => {
                          setSize(s)
                          setSizeError(false)
                        }}
                      />
                    ))}
                  </div>
                  {sizeError && (
                    <p id={`${uid}-size-err`} role="alert" className="mt-2 text-[0.95rem] text-madder">
                      Choose a size first. Pick “Custom measurements” to share yours on WhatsApp.
                    </p>
                  )}
                </fieldset>
              )}

              {product.customizations.map((group) =>
                group.options.length === 1 ? (
                  <div key={group.id}>
                    <p className="field-label">{group.label}</p>
                    <p className="text-walnut">{group.options[0]} — you can add it in the note below.</p>
                  </div>
                ) : (
                  <fieldset key={group.id}>
                    <legend className="field-label">{group.label}</legend>
                    <div className="flex flex-wrap gap-2">
                      {group.options.map((opt) => (
                        <Chip
                          key={opt}
                          name={`${uid}-${group.id}`}
                          label={opt}
                          checked={choices[group.id] === opt}
                          onChange={() => setChoices((c) => ({ ...c, [group.id]: opt }))}
                        />
                      ))}
                    </div>
                  </fieldset>
                ),
              )}

              <div>
                <label htmlFor={`${uid}-qty`} className="field-label">
                  Quantity
                </label>
                <div className="inline-flex items-center border border-beige">
                  <button
                    type="button"
                    className="grid size-12 place-items-center disabled:opacity-35"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={18} />
                  </button>
                  <input
                    id={`${uid}-qty`}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={20}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(20, Math.max(1, Number(e.target.value) || 1)))}
                    className="h-12 w-14 border-x border-beige bg-transparent text-center [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    className="grid size-12 place-items-center disabled:opacity-35"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    disabled={quantity >= 20}
                    aria-label="Increase quantity"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor={`${uid}-note`} className="field-label">
                  Note <span className="font-normal text-brown">(optional)</span>
                </label>
                <textarea
                  id={`${uid}-note`}
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Initials, a colour change, the date you need it by…"
                  className="field resize-y"
                />
              </div>

              <div className="hidden md:block">
                <a href={whatsappUrl} onClick={onOrder} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full text-base">
                  <WhatsAppIcon className="text-xl" />
                  {orderLabel}
                </a>
                <p className="mt-3 text-sm text-brown">
                  Opens WhatsApp with your choices filled in. Nothing is charged here — price and delivery are confirmed in the chat.
                </p>
              </div>
            </form>

            <dl className="mt-8 divide-y sm:mt-10 divide-beige border-y border-beige">
              <Row label="Fabric">{product.fabric}</Row>
              <Row label="Delivery">{product.deliveryTime}</Row>
              <Row label="Availability">{availabilityText[product.availability]}</Row>
              {product.details.length > 0 && (
                <Row label="Details">
                  <ul className="space-y-1">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </Row>
              )}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-beige bg-cream">
          <div className="container-page py-12 sm:py-16 lg:py-20">
            <h2 id="related-title" className="text-3xl sm:text-4xl">
              {related.every((r) => r.category === product.category) && category ? `More ${category.name.toLowerCase()}` : 'You may also like'}
            </h2>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}

      {/* ---------- Mobile sticky order bar ---------- */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-beige bg-ivory/97 px-4 py-3 backdrop-blur-sm md:hidden">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-brown">{size ? `Size ${size}` : needsSize ? 'Choose a size' : product.name}</p>
            <p className="font-display text-lg leading-tight">{formatPrice(product.price)}</p>
          </div>
          <a href={whatsappUrl} onClick={onOrder} target="_blank" rel="noopener noreferrer" className="btn-whatsapp shrink-0 px-5">
            <WhatsAppIcon className="text-xl" />
            {soldOut ? 'Ask on WhatsApp' : 'Order on WhatsApp'}
          </a>
        </div>
      </div>
    </>
  )
}

function Chip({ name, label, checked, onChange }: { name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label
      className={`inline-flex min-h-11 cursor-pointer items-center border px-4 text-[0.95rem] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-madder ${
        checked ? 'border-charcoal bg-charcoal text-ivory' : 'border-beige bg-ivory hover:border-charcoal'
      }`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      {label}
    </label>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 text-[0.95rem]">
      <dt className="font-medium">{label}</dt>
      <dd className="text-walnut">{children}</dd>
    </div>
  )
}
