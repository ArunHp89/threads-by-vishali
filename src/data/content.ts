import { siteConfig } from '../config/site'
import { stock } from '../lib/stock'
import type { InstagramPost, Testimonial } from '../types'

/**
 * Testimonials.
 * These are SAMPLE entries so the layout can be seen. Replace them with real
 * customer words (with permission), then set TESTIMONIALS_ARE_SAMPLES to false.
 * While it is true, the site labels the section as sample content.
 */
export const TESTIMONIALS_ARE_SAMPLES = true

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: 'I sent a screenshot of a blouse I liked and the finished piece fit better than anything I have bought ready-made.',
    name: 'Customer name',
    context: 'Blouse designing',
  },
  {
    id: 't2',
    quote: 'The bridal hanky set with our names was the gift my mother-in-law talked about the most.',
    name: 'Customer name',
    context: 'Bridal hanky set',
  },
  {
    id: 't3',
    quote: 'Everything was sorted on WhatsApp — measurements, fabric photos, delivery. Easy from start to finish.',
    name: 'Customer name',
    context: 'Suit stitching',
  },
]

/**
 * Instagram gallery.
 * The site does NOT fetch posts from Instagram automatically.
 * Replace each image with a photo from the feed and set `href` to that post's link.
 */
export const INSTAGRAM_IS_SAMPLE = true

export const instagramPosts: InstagramPost[] = (
  [
    ['fashion/kurti-01', 'floral-designer-suit-2'],
    ['embroidery/hand-embroidery-02', 'wildflower-hoop-art-1'],
    ['fashion/fashion-editorial-02', 'madder-silk-blouse-2'],
    ['hanky-designs/embroidered-hanky-01', 'monogram-hanky-1'],
    ['accessories/embroidered-juttis-01', 'gota-embroidered-potli-2'],
    ['hanky-designs/embroidered-hanky-03', 'name-hoop-keepsake-1'],
  ] as const
).map(([key, fallback], i) => ({
  id: `ig-${i + 1}`,
  image: stock(key, `images/products/${fallback}.svg`),
  href: siteConfig.instagramUrl,
}))

/** Steps in how a custom order works. */
export const processSteps = [
  { title: 'Share your idea', text: 'Send a picture, a sketch or just a description on WhatsApp.' },
  { title: 'Measurements and fabric', text: 'Get a simple measurement guide, choose fabric or send your own.' },
  { title: 'Design confirmed', text: 'Vishali shares a sketch, the price and a delivery date before work starts.' },
  { title: 'Stitched and delivered', text: 'Progress photos along the way, then it ships to your door.' },
]
