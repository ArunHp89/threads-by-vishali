import { stock } from '../lib/stock'
import type { CategorySlug, CustomizationGroup, ImageAsset, Product } from '../types'

/**
 * Product catalogue.
 *
 * These are SAMPLE products. Their photos are Unsplash stock photos chosen to
 * match each description, shown with a "reference photo" note on the product page.
 * Replace them with Vishali's real pieces and her own photos as they come in.
 *
 * To add a design: copy one entry, give it a unique id + slug, and set `images`.
 * For her own photos use { src: 'images/portfolio/my-suit-1.webp', alt: '…' }.
 * Prices are in rupees; use null for "Price on request".
 *
 * Pages only read products through the functions at the bottom of this file,
 * so moving to a database or admin dashboard later means replacing just those.
 */

/** Stock photo with the old illustration as a fallback. */
const photo = (key: string, fallback: string, alt: string): ImageAsset =>
  stock(key, `images/products/${fallback}.svg`, alt)

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom measurements']
const BLOUSE_SIZES = ['32', '34', '36', '38', '40', '42', 'Custom measurements']

const finish: CustomizationGroup = {
  id: 'finish',
  label: 'Customization',
  options: ['Same as shown', 'Change colour', 'Change neckline', 'Discuss on WhatsApp'],
}
const sleeves: CustomizationGroup = {
  id: 'sleeves',
  label: 'Sleeve',
  options: ['As shown', 'Sleeveless', 'Elbow length', 'Three-quarter', 'Full length'],
}
const lining: CustomizationGroup = { id: 'lining', label: 'Lining', options: ['With lining', 'Without lining'] }

const products: Product[] = [
  // ---------------- Suit & Dress Stitching ----------------
  {
    id: 'p-001',
    slug: 'floral-designer-suit',
    name: 'Floral Designer Suit',
    category: 'suit-dress-stitching',
    shortDescription: 'Blush cotton kurta and pants with a soft floral print.',
    description:
      'A straight kurta in blush cotton with a scattered floral print, paired with matching straight pants. The neckline and sleeve hems are finished with a hand-run stitch. Light enough for summer afternoons, dressy enough for a family function.',
    price: 3500,
    priceNote: 'Complete outfit: kurta and pants (dupatta on request)',
    images: [photo('fashion/kurti-01', 'floral-designer-suit-1', 'Blush floral kurta and pants, front view')],
    sizes: SIZES,
    fabric: 'Pure cotton',
    details: ['Round neck with button placket', 'Side slits with piping', 'Hand-run stitch at neckline and hems'],
    customizations: [finish, sleeves, lining],
    deliveryTime: '10–12 days after measurements',
    availability: 'made-to-order',
    featured: true,
    popular: true,
  },
  {
    id: 'p-002',
    slug: 'ivory-block-print-kurta-set',
    name: 'Ivory Block-Print Kurta Set',
    category: 'suit-dress-stitching',
    shortDescription: 'Ivory kurta set with rose block-print and an embroidered placket.',
    description:
      'A calf-length ivory kurta with hand block-printed rose motifs, an embroidered green placket and lace-trimmed sleeves, paired with straight pants. Easy elegance for day functions and pujas.',
    price: 4200,
    images: [photo('hero/fashion-hero-alt', 'ivory-chikankari-anarkali-1', 'Ivory block-print kurta set with an embroidered placket')],
    sizes: SIZES,
    fabric: 'Cotton cambric with cotton lining',
    details: ['Embroidered placket', 'Lace at sleeve hems', 'Calf length'],
    customizations: [finish, sleeves],
    deliveryTime: '12–14 days',
    availability: 'made-to-order',
    featured: true,
  },
  {
    id: 'p-003',
    slug: 'printed-straight-kurti',
    name: 'Printed Straight Kurti',
    category: 'suit-dress-stitching',
    shortDescription: 'An everyday straight kurti in a bright floral print.',
    description:
      'A relaxed straight kurti in a coral and aqua floral print with three-quarter sleeves. Easy to wear to work or out for lunch, with pants or jeans.',
    price: 1450,
    images: [photo('fashion/kurti-02', 'sage-straight-kurti-1', 'Bright floral printed kurti')],
    sizes: SIZES,
    fabric: 'Rayon cotton',
    details: ['Knee length', 'Side pockets', 'Three-quarter sleeves'],
    customizations: [finish, sleeves],
    deliveryTime: '7–10 days',
    availability: 'ready-to-ship',
    popular: true,
  },
  {
    id: 'p-004',
    slug: 'yellow-tiered-dress',
    name: 'Yellow Tiered Dress',
    category: 'suit-dress-stitching',
    shortDescription: 'Sunshine-yellow tiered dress with an embroidered yoke.',
    description:
      'A floor-length tiered dress in sunshine yellow with tonal embroidery around the neckline and yoke. Made for haldi, mehendi and summer festivities.',
    price: 3200,
    images: [photo('fashion/dress-01', 'mustard-block-print-kurti-1', 'Yellow tiered dress with an embroidered neckline')],
    sizes: SIZES,
    fabric: 'Cotton mul with lining',
    details: ['Embroidered yoke', 'Three tiers', 'Floor length'],
    customizations: [finish, sleeves],
    deliveryTime: '10–12 days',
    availability: 'sold-out',
  },

  // ---------------- Blouse Designing ----------------
  {
    id: 'p-005',
    slug: 'deep-back-saree-blouse',
    name: 'Deep-Back Saree Blouse',
    category: 'blouse-designing',
    shortDescription: 'Red blouse with a deep U back, tie-up and embroidered borders.',
    description:
      'A red raw-silk blouse with a deep U back and tie-up, a V front and embroidered borders on the neckline and sleeves. Designed to make a plain ivory or gold saree feel festive.',
    price: 2200,
    priceNote: 'Stitching with studio fabric',
    images: [
      photo('fashion/fashion-editorial-02', 'madder-silk-blouse-1', 'Red deep-back blouse with an ivory saree, back view'),
      photo('stitching/blouse-design-02', 'madder-silk-blouse-2', 'Red blouse with an ivory saree, front view'),
      photo('stitching/blouse-design-01', 'madder-silk-blouse-3', 'Close-up of the embroidered blouse borders'),
    ],
    sizes: BLOUSE_SIZES,
    fabric: 'Raw silk with cotton lining',
    details: ['Princess cut', 'Deep U back with tie-up', 'Embroidered neckline and sleeve borders'],
    customizations: [
      { id: 'back', label: 'Back design', options: ['Deep U (as shown)', 'Boat back', 'Keyhole with latkans', 'Discuss on WhatsApp'] },
      { id: 'padding', label: 'Padding', options: ['With padding', 'Without padding'] },
      sleeves,
    ],
    deliveryTime: '7–10 days',
    availability: 'made-to-order',
    featured: true,
    popular: true,
  },
  {
    id: 'p-007',
    slug: 'bridal-maggam-blouse',
    name: 'Bridal Maggam Work Blouse',
    category: 'blouse-designing',
    shortDescription: 'Bridal blouse with hand maggam and zari work, designed around your saree.',
    description:
      'A bridal blouse designed around your saree. Gold maggam work with zari, beads and kundan placed across the sleeves, back and neckline. The design is sketched with you over WhatsApp before any work begins.',
    price: null,
    images: [photo('fashion/fashion-editorial-01', 'bridal-maggam-blouse-1', 'Red bridal blouse with a white and red saree')],
    sizes: BLOUSE_SIZES,
    fabric: 'Raw silk or your saree blouse piece',
    details: ['Hand maggam and zari', 'Design sketched before work begins', 'Two fittings recommended'],
    customizations: [
      { id: 'work', label: 'Work density', options: ['Light (sleeves and neckline)', 'Medium', 'Heavy (full back)', 'Discuss on WhatsApp'] },
      sleeves,
    ],
    deliveryTime: '3–5 weeks',
    availability: 'made-to-order',
    featured: true,
  },

  // ---------------- Hand Embroidery ----------------
  {
    id: 'p-008',
    slug: 'rose-hoop-art',
    name: 'Rose Hoop Art',
    category: 'hand-embroidery',
    shortDescription: 'A yellow rose embroidered in satin stitch, framed in a hoop.',
    description:
      'A yellow rose with blue outline leaves, embroidered in long-and-short and stem stitch on natural linen, finished in a wooden hoop with a felt back. Ready to hang.',
    price: 1200,
    images: [photo('embroidery/hand-embroidery-02', 'wildflower-hoop-art-1', 'Yellow rose embroidered in a hoop with thread skeins')],
    sizes: ['6 inch', '8 inch', '10 inch'],
    fabric: 'Linen on beech-wood hoop',
    details: ['Felt-backed', 'Hanging loop included', 'Each piece is unique'],
    customizations: [
      { id: 'palette', label: 'Thread colours', options: ['As shown', 'Blush and gold', 'Blue and white', 'Discuss on WhatsApp'] },
    ],
    deliveryTime: '6–8 days',
    availability: 'ready-to-ship',
    popular: true,
  },
  {
    id: 'p-009',
    slug: 'embroidered-yoke-add-on',
    name: 'Embroidered Yoke Add-On',
    category: 'hand-embroidery',
    shortDescription: 'Hand embroidery added to the yoke or border of your outfit.',
    description:
      'Send in a kurti or dupatta, or add this to a stitching order, and the yoke or border is embroidered by hand. Pricing depends on the area covered.',
    price: 900,
    priceNote: 'Starting price, depends on area',
    images: [photo('embroidery/needlework-01', 'embroidered-yoke-add-on-1', 'Red hand embroidery being stitched on fabric')],
    sizes: [],
    fabric: 'On your garment',
    details: ['Cotton or silk thread', 'Design shared for approval first'],
    customizations: [
      { id: 'area', label: 'Area', options: ['Neckline only', 'Full yoke', 'Yoke and sleeve borders', 'Dupatta border'] },
      { id: 'thread', label: 'Thread', options: ['Cotton thread', 'Silk thread', 'With mirror work'] },
    ],
    deliveryTime: '5–7 days after the garment arrives',
    availability: 'made-to-order',
  },

  // ---------------- Hanky Designing ----------------
  {
    id: 'p-010',
    slug: 'floral-corner-hanky',
    name: 'Floral Corner Hanky',
    category: 'hanky-designing',
    shortDescription: 'Soft cotton hanky with a hand-embroidered flower cluster.',
    description:
      'A soft cotton handkerchief with a cluster of red, orange and gold flowers embroidered by hand in one corner. An initial can be added. Finished with a hand-rolled hem.',
    price: 450,
    images: [photo('hanky-designs/embroidered-hanky-01', 'monogram-hanky-1', 'Handkerchief with embroidered flowers held in hands')],
    sizes: [],
    fabric: 'Fine cotton',
    details: ['Approx. 11 x 11 inches', 'Hand-rolled hem', 'Gift-wrapped'],
    customizations: [
      { id: 'initial', label: 'Initial', options: ['Tell me on WhatsApp', 'No initial'] },
      { id: 'thread', label: 'Thread colours', options: ['As shown', 'Blush', 'Navy', 'Gold'] },
    ],
    deliveryTime: '4–6 days',
    availability: 'ready-to-ship',
    featured: true,
    popular: true,
  },
  {
    id: 'p-011',
    slug: 'bridal-hanky-set',
    name: 'Bridal Hanky Set of 3',
    category: 'hanky-designing',
    shortDescription: 'Three tonal-embroidered hankies for the trousseau, boxed.',
    description:
      'Three handkerchiefs in natural linen with tonal white floral embroidery, packed in a fabric-covered box. Names or the wedding date can be added.',
    price: 1350,
    images: [photo('hanky-designs/embroidered-linen-01', 'bridal-hanky-set-1', 'Natural linen with white floral embroidery')],
    sizes: [],
    fabric: 'Linen',
    details: ['Set of 3', 'Fabric gift box', 'Names or date optional'],
    customizations: [
      { id: 'personal', label: 'Personalisation', options: ['None', 'Bride’s name', 'Couple’s names', 'Wedding date'] },
    ],
    deliveryTime: '8–10 days',
    availability: 'made-to-order',
    popular: true,
  },
  {
    id: 'p-012',
    slug: 'bird-motif-hanky',
    name: 'Bird Motif Hanky',
    category: 'hanky-designing',
    shortDescription: 'Marigold-yellow hanky with a tiny embroidered bird.',
    description: 'A marigold-yellow cotton hanky with a small bird embroidered by hand near the edge. Simple, cheerful and easy to gift.',
    price: 380,
    images: [photo('hanky-designs/embroidered-hanky-02', 'scalloped-lace-hanky-1', 'Yellow handkerchief with a small embroidered bird')],
    sizes: [],
    fabric: 'Cotton',
    details: ['Approx. 10 x 10 inches', 'Hand-rolled hem'],
    customizations: [{ id: 'colour', label: 'Base colour', options: ['Marigold', 'Ivory', 'Sage'] }],
    deliveryTime: '4–6 days',
    availability: 'ready-to-ship',
  },

  // ---------------- Custom Clothing ----------------
  {
    id: 'p-013',
    slug: 'bridal-lehenga-set',
    name: 'Bridal Lehenga Set',
    category: 'custom-clothing',
    shortDescription: 'Red bridal lehenga, blouse and net dupatta with gold work, designed with you.',
    description:
      'A three-piece bridal set in red with gold zari and sequin work across the lehenga, blouse and a sheer net dupatta. Colours, flare and embroidery are planned together with you.',
    price: null,
    images: [photo('hero/fashion-hero', 'festive-lehenga-set-1', 'Bride in a red lehenga with a gold-embroidered net dupatta')],
    sizes: SIZES,
    fabric: 'Silk-blend lehenga, net dupatta (can change)',
    details: ['Can-can optional', 'Hand-embroidered borders', 'Fittings arranged on WhatsApp'],
    customizations: [
      { id: 'colour', label: 'Colour', options: ['As shown', 'Pastel', 'Emerald', 'Discuss on WhatsApp'] },
      { id: 'flare', label: 'Flare', options: ['Medium', 'Full', 'Extra full with can-can'] },
    ],
    deliveryTime: '5–8 weeks',
    availability: 'made-to-order',
    featured: true,
  },
  {
    id: 'p-014',
    slug: 'indigo-paisley-dress',
    name: 'Indigo Paisley Dress',
    category: 'custom-clothing',
    shortDescription: 'Fit-and-flare indigo dress in a paisley print.',
    description:
      'A fit-and-flare dress in deep indigo with a red and ivory paisley print, a round neck and full sleeves. Made to your measurements and preferred length.',
    price: 2900,
    images: [photo('fashion/dress-02', 'linen-co-ord-set-1', 'Indigo paisley print dress on a dress form')],
    sizes: SIZES,
    fabric: 'Printed cotton with lining',
    details: ['Fit-and-flare', 'Concealed side zip', 'Length to your choice'],
    customizations: [finish, sleeves],
    deliveryTime: '10–12 days',
    availability: 'made-to-order',
  },

  // ---------------- Handmade Accessories ----------------
  {
    id: 'p-015',
    slug: 'embroidered-tote',
    name: 'Embroidered Tote',
    category: 'handmade-accessories',
    shortDescription: 'Cotton canvas tote with hand-embroidered blue flowers.',
    description:
      'An ivory cotton canvas tote with a spray of blue flowers embroidered by hand. Roomy enough for a laptop or a day’s shopping.',
    price: 850,
    images: [photo('accessories/embroidered-tote-01', 'gota-embroidered-potli-1', 'Ivory tote with blue floral embroidery')],
    sizes: [],
    fabric: 'Cotton canvas, cotton lining',
    details: ['Approx. 14 x 16 inches', 'Inside pocket', 'Lined'],
    customizations: [
      { id: 'motif', label: 'Motif', options: ['Blue flowers (as shown)', 'Your initials', 'Discuss on WhatsApp'] },
    ],
    deliveryTime: '5–7 days',
    availability: 'ready-to-ship',
    popular: true,
  },
  {
    id: 'p-016',
    slug: 'embroidered-juttis',
    name: 'Embroidered Juttis',
    category: 'handmade-accessories',
    shortDescription: 'Hand-embroidered juttis in festive red or ivory.',
    description:
      'Leather-sole juttis with hand embroidery, sequins and gold accents. Choose festive red for weddings or ivory for everyday ethnic wear.',
    price: 1100,
    images: [
      photo('accessories/embroidered-juttis-01', 'mirror-work-clutch-1', 'Red embroidered juttis with gold accents'),
      photo('accessories/embroidered-juttis-02', 'mirror-work-clutch-2', 'Ivory embroidered juttis'),
    ],
    sizes: ['36', '37', '38', '39', '40', '41'],
    fabric: 'Leather sole, embroidered upper',
    details: ['Cushioned insole', 'Hand embroidery and sequins'],
    customizations: [{ id: 'colour', label: 'Colour', options: ['Festive red', 'Ivory'] }],
    deliveryTime: '7–9 days',
    availability: 'made-to-order',
  },

  // ---------------- Personalized Creations ----------------
  {
    id: 'p-017',
    slug: 'blossom-name-hoop',
    name: 'Blossom Name Hoop',
    category: 'personalized-creations',
    shortDescription: 'A blossom branch with a name or date, in an oval hoop.',
    description:
      'A branch of pink blossoms embroidered on ivory cotton in an oval wooden hoop, with a name or special date stitched beneath. A gift people keep on the wall for years.',
    price: 1500,
    images: [photo('hanky-designs/embroidered-hanky-03', 'name-hoop-keepsake-1', 'Oval hoop with pink blossom embroidery held in hands')],
    sizes: ['6 inch oval', '8 inch oval'],
    fabric: 'Cotton on beech-wood hoop',
    details: ['Name of up to 10 letters', 'Date can be added', 'Gift-wrapped'],
    customizations: [
      { id: 'name', label: 'Name', options: ['Tell me on WhatsApp'] },
      { id: 'palette', label: 'Thread colours', options: ['Pink and brown (as shown)', 'Pastel blue', 'Lilac', 'Gold'] },
    ],
    deliveryTime: '6–8 days',
    availability: 'made-to-order',
    featured: true,
    popular: true,
  },
  {
    id: 'p-018',
    slug: 'keepsake-floral-hoop',
    name: 'Keepsake Floral Hoop',
    category: 'personalized-creations',
    shortDescription: 'Morning glories in a hoop, with initials or a date added.',
    description:
      'Pink and blue morning glories embroidered on linen in a round hoop, with initials or a date stitched into the vine. Made for anniversaries, new homes and new babies.',
    price: 1350,
    images: [photo('embroidery/hand-embroidery-03', 'baby-keepsake-hanky-1', 'Hoop with pink and blue morning glory embroidery')],
    sizes: ['8 inch', '10 inch'],
    fabric: 'Linen on beech-wood hoop',
    details: ['Initials or date', 'Felt-backed', 'Gift-wrapped'],
    customizations: [
      { id: 'name', label: 'Initials or date', options: ['Tell me on WhatsApp'] },
      { id: 'thread', label: 'Thread colours', options: ['As shown', 'All blues', 'All pinks'] },
    ],
    deliveryTime: '6–8 days',
    availability: 'ready-to-ship',
  },
]

// ---------- data access (swap these for API calls later) ----------
export const getAllProducts = (): Product[] => products
export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug)
export const getProductsByCategory = (category: CategorySlug) => products.filter((p) => p.category === category)
export const getFeaturedProducts = () => products.filter((p) => p.featured)
export const getPopularProducts = () => products.filter((p) => p.popular && p.availability !== 'sold-out')
/** Same-collection designs first, topped up with popular ones so the row is never half empty. */
export const getRelatedProducts = (product: Product, limit = 4) => {
  const same = products.filter((p) => p.category === product.category && p.id !== product.id)
  const others = products.filter((p) => p.category !== product.category && p.popular && p.availability !== 'sold-out')
  return [...same, ...others].slice(0, limit)
}
