export type CategorySlug =
  | 'suit-dress-stitching'
  | 'blouse-designing'
  | 'hand-embroidery'
  | 'hanky-designing'
  | 'custom-clothing'
  | 'handmade-accessories'
  | 'personalized-creations'

export interface ImageAsset {
  /** Path inside /public, without a leading slash, e.g. 'images/products/x-1.svg' */
  src: string
  alt: string
  /** Responsive sources, paths relative to /public: 'images/a.webp 1200w, images/a-600.webp 600w' */
  srcSet?: string
  /** Shown if `src` hasn't been downloaded yet or fails to load */
  fallbackSrc?: string
  /** Set for stock photos, e.g. 'Photo by Jane Doe on Unsplash' */
  credit?: string
}

export interface Category {
  slug: CategorySlug
  name: string
  /** One line for cards and menus */
  summary: string
  /** Longer copy for the category page */
  description: string
  /** e.g. 'Stitching from ₹950' — leave undefined if pricing varies too much */
  pricingNote?: string
  /** What the customer can ask for, shown as a short list on the category page */
  offerings: string[]
  cover: ImageAsset
  gallery: ImageAsset[]
  /** Optional looping clip shown in place of the first gallery photo (file name in /public/videos) */
  video?: { name: string; label: string }
}

export interface CustomizationGroup {
  id: string
  label: string
  options: string[]
}

export type Availability = 'made-to-order' | 'ready-to-ship' | 'sold-out'

export interface Product {
  id: string
  slug: string
  name: string
  category: CategorySlug
  shortDescription: string
  description: string
  /** Price in rupees. null = "Price on request" */
  price: number | null
  /** Clarifies what the price covers, e.g. 'Stitching only, your fabric' */
  priceNote?: string
  images: ImageAsset[]
  /** Leave empty for items without sizes */
  sizes: string[]
  fabric: string
  details: string[]
  customizations: CustomizationGroup[]
  deliveryTime: string
  availability: Availability
  featured?: boolean
  popular?: boolean
  /** Optional opening line for this product's WhatsApp order message */
  whatsappMessage?: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  context: string
}

export interface InstagramPost {
  id: string
  image: ImageAsset
  /** Link to the actual post. Use the profile URL until real post links are added. */
  href: string
}
