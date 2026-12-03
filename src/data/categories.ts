import { stock } from '../lib/stock'
import type { Category, CategorySlug } from '../types'

// Illustrated placeholder, used as the fallback for each stock photo.
const ph = (slug: string, n: number) => `images/products/${slug}-${n}.svg`

export const categories: Category[] = [
  {
    slug: 'suit-dress-stitching',
    name: 'Suit & Dress Stitching',
    summary: 'Suits, kurtis and dresses cut to your measurements.',
    description:
      'Bring your own fabric or choose from what the studio sources. Every suit, kurti and dress is cut from your measurements, with the neckline, sleeve and length you want — and finished with the kind of hand detailing that ready-made pieces skip.',
    pricingNote: 'Stitching from ₹950 · Complete outfits from ₹1,450',
    offerings: [
      'Salwar, churidar and palazzo suits',
      'Straight, A-line and anarkali kurtis',
      'Anarkali and floor-length dresses',
      'Alterations and refits for outfits you already own',
    ],
    cover: stock('hero/fashion-hero-alt', ph('floral-designer-suit', 1)),
    video: { name: 'phulkari-hands', label: 'Hands embroidering a phulkari border on a suit' },
    gallery: [
      stock('suits/designer-suit-01', ph('floral-designer-suit', 1)),
      stock('fashion/kurti-01', ph('ivory-chikankari-anarkali', 1)),
      stock('fashion/dress-01', ph('sage-straight-kurti', 1)),
      stock('suits/designer-suit-02', ph('mustard-block-print-kurti', 2)),
    ],
  },
  {
    slug: 'blouse-designing',
    name: 'Blouse Designing',
    summary: 'Designer blouses for sarees and lehengas.',
    description:
      'A blouse makes or breaks a saree. Choose a neckline, back design, sleeve and lining, or send a picture of one you love. Bridal blouses with maggam and zardosi work are designed together over a few WhatsApp conversations.',
    pricingNote: 'Designer blouses from ₹1,850',
    offerings: [
      'Princess-cut and padded blouses',
      'Deep back, boat neck and high neck designs',
      'Maggam, zardosi and bead work',
      'Matching blouse for your saree fabric',
    ],
    cover: stock('stitching/blouse-design-02', ph('madder-silk-blouse', 1)),
    video: { name: 'blouse-zardozi', label: 'Close-up of red bridal fabric with gold zardozi work' },
    gallery: [
      stock('stitching/blouse-design-02', ph('madder-silk-blouse', 1)),
      stock('stitching/blouse-design-01', ph('boat-neck-brocade-blouse', 1)),
      stock('fashion/fashion-editorial-02', ph('bridal-maggam-blouse', 1)),
      stock('fashion/fashion-editorial-01', ph('bridal-maggam-blouse', 2)),
    ],
  },
  {
    slug: 'hand-embroidery',
    name: 'Hand Embroidery',
    summary: 'Needle-and-thread work on clothes, hoops and home linen.',
    description:
      'Chain stitch, satin stitch, French knots, lazy daisies — all done by hand. Add embroidery to a neckline or dupatta you already own, or commission a framed hoop as a gift.',
    pricingNote: 'Embroidery add-ons from ₹900 · Hoop art from ₹1,200',
    offerings: [
      'Necklines, yokes and sleeve borders',
      'Dupatta and saree borders',
      'Framed embroidery hoops',
      'Embroidery on fabric you send in',
    ],
    cover: stock('embroidery/hand-embroidery-02', ph('wildflower-hoop-art', 1)),
    video: { name: 'floral-embroidery', label: 'White floral embroidery being stitched by hand' },
    gallery: [
      stock('embroidery/hand-embroidery-02', ph('wildflower-hoop-art', 1)),
      stock('embroidery/hand-embroidery-01', ph('embroidered-yoke-add-on', 1)),
      stock('embroidery/hand-embroidery-03', ph('wildflower-hoop-art', 2)),
      stock('embroidery/needlework-01', ph('embroidered-yoke-add-on', 2)),
    ],
  },
  {
    slug: 'hanky-designing',
    name: 'Hanky Designing',
    summary: 'Embroidered handkerchiefs, monograms and bridal sets.',
    description:
      'Soft cotton and mul handkerchiefs with hand-embroidered initials, flowers and lace edges. A favourite for wedding trousseaus, return gifts and keepsakes.',
    pricingNote: 'From ₹380 per hanky · Gift sets from ₹1,350',
    offerings: [
      'Monogrammed hankies with initials',
      'Bridal and trousseau sets',
      'Lace and scalloped edges',
      'Bulk orders for weddings and events',
    ],
    cover: stock('hanky-designs/embroidered-hanky-01', ph('monogram-hanky', 1)),
    gallery: [
      stock('hanky-designs/embroidered-hanky-01', ph('monogram-hanky', 1)),
      stock('hanky-designs/embroidered-hanky-02', ph('bridal-hanky-set', 1)),
      stock('hanky-designs/embroidered-linen-01', ph('scalloped-lace-hanky', 1)),
      stock('hanky-designs/embroidered-hanky-03', ph('bridal-hanky-set', 2)),
    ],
  },
  {
    slug: 'custom-clothing',
    name: 'Custom Clothing',
    summary: 'Festive sets and one-off pieces designed from scratch.',
    description:
      'For the outfit that does not exist yet. Share an occasion, a colour or a picture, and Vishali sketches options, sources fabric and stitches it to fit — from lehenga sets to everyday co-ords.',
    pricingNote: 'Priced per design after a consultation',
    offerings: [
      'Lehenga and festive sets',
      'Co-ord sets and indo-western pieces',
      'Outfits recreated from a reference picture',
      'Matching family outfits',
    ],
    cover: stock('fashion/fashion-editorial-03', ph('festive-lehenga-set', 1)),
    video: { name: 'boutique-lehenga', label: 'A woman twirling in a red embroidered lehenga in a boutique' },
    gallery: [
      stock('fashion/fashion-editorial-03', ph('festive-lehenga-set', 1)),
      stock('studio/designer-dress-form', ph('linen-co-ord-set', 1)),
      stock('studio/moodboard-01', ph('festive-lehenga-set', 2)),
      stock('fashion/dress-02', ph('linen-co-ord-set', 3)),
    ],
  },
  {
    slug: 'handmade-accessories',
    name: 'Handmade Accessories',
    summary: 'Embroidered totes, juttis and finishing pieces.',
    description:
      'Small handmade pieces that finish an outfit: embroidered totes, juttis, potlis and accessories made to match your suit or blouse.',
    pricingNote: 'From ₹850',
    offerings: [
      'Embroidered totes and potli bags',
      'Hand-embroidered juttis',
      'Accessories matched to your outfit fabric',
    ],
    cover: stock('accessories/embroidered-tote-01', ph('gota-embroidered-potli', 1)),
    gallery: [
      stock('accessories/embroidered-tote-01', ph('gota-embroidered-potli', 1)),
      stock('accessories/embroidered-juttis-01', ph('mirror-work-clutch', 1)),
      stock('accessories/embroidered-juttis-02', ph('gota-embroidered-potli', 2)),
      stock('textures/fabric-texture-01', ph('mirror-work-clutch', 3), 'Folded fabrics in soft natural colours'),
    ],
  },
  {
    slug: 'personalized-creations',
    name: 'Personalized Creations',
    summary: 'Names, dates and initials stitched into keepsakes.',
    description:
      'Gifts that carry a name. Baby names in a hoop, wedding dates on a hanky, initials on a potli — embroidered by hand and packed to give.',
    pricingNote: 'From ₹550',
    offerings: [
      'Name and date embroidery hoops',
      'Baby keepsake hankies',
      'Initials on clothing and accessories',
      'Personalised return gifts',
    ],
    cover: stock('hanky-designs/embroidered-hanky-03', ph('name-hoop-keepsake', 1)),
    video: { name: 'embroidery-hoop', label: 'Flowers being embroidered in a hoop' },
    gallery: [
      stock('hanky-designs/embroidered-hanky-03', ph('name-hoop-keepsake', 1)),
      stock('embroidery/needlework-01', ph('baby-keepsake-hanky', 1)),
      stock('embroidery/hand-embroidery-03', ph('name-hoop-keepsake', 2)),
      stock('hanky-designs/embroidered-hanky-02', ph('baby-keepsake-hanky', 3)),
    ],
  },
]

export const getCategory = (slug: string | undefined) => categories.find((c) => c.slug === slug)

export const categoryName = (slug: CategorySlug) => getCategory(slug)?.name ?? slug
