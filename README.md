# Threads by Vishali

Website for Threads by Vishali (Instagram: [@threadsbyvishali](https://www.instagram.com/threadsbyvishali/)). It covers custom stitching, hand embroidery, hanky designing and handmade accessories, and every order and enquiry goes to WhatsApp.

Built with React 19, TypeScript, Tailwind CSS 4, React Router 7, Lucide icons and Vite.

---

## Before going live: 4 things to change

1. **WhatsApp number**: open `src/config/site.ts` and replace `whatsappNumber: '919999999999'` with the real number. Use the country code plus the number, digits only (no `+`, no spaces, no leading 0). For example, `98765 43210` in India becomes `919876543210`.
2. **Photos**: the site uses Unsplash stock photos for now (see "Stock photos" below), including on the 17 sample products, where each one is labelled as a reference photo. Replace them with her own photographs as they come in (see "Replacing images"). Once the Instagram grid shows her real posts, set `INSTAGRAM_IS_SAMPLE = false` in `src/data/content.ts`.
3. **Testimonials**: `src/data/content.ts` holds sample testimonials, and the site labels them as samples. Swap in real customer reviews (with permission) and set `TESTIMONIALS_ARE_SAMPLES = false`.
4. **About page story**: `src/pages/About.tsx` has a first draft of Vishali's story written in her voice. Edit it so it tells her real story.

Optional: set `siteUrl` in `src/config/site.ts` to the live domain (for example `https://threadsbyvishali.in`) so product links in WhatsApp messages always use that domain.

---

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev        # starts the dev server at http://localhost:5173
```

Other commands:

```bash
npm run build      # type-checks and builds the production site into dist/
npm run preview    # serves the built site at http://localhost:4173
npm run images     # regenerates the placeholder illustrations
```

---

## Project structure

```
├── index.html                  # SEO meta tags, Open Graph, structured data
├── public/
│   ├── images/products/        # product images  <slug>-1/2/3
│   ├── images/brand/           # hero, designer portrait, studio photos
│   ├── _redirects              # Netlify: send every path to index.html
│   └── robots.txt
├── vercel.json                 # Vercel: send every path to index.html
├── scripts/generate-placeholders.mjs
└── src/
    ├── config/site.ts          # ★ WhatsApp number, Instagram, brand name
    ├── data/
    │   ├── products.ts         # ★ all products and data-access functions
    │   ├── categories.ts       # ★ the 7 service collections
    │   └── content.ts          # testimonials, Instagram grid, process steps
    ├── lib/
    │   ├── whatsapp.ts         # WhatsApp link + message builders
    │   ├── format.ts           # price formatting, asset paths
    │   └── usePageMeta.ts      # per-page <title> and description
    ├── components/             # Header, Footer, Layout, ProductCard, Sections, StitchLine…
    ├── pages/                  # Home, Collections, Category, Product, CustomDesign, About, NotFound
    ├── types.ts                # Product / Category data shapes
    ├── App.tsx                 # routes
    ├── main.tsx
    └── index.css               # Tailwind theme: colours, fonts, buttons
```

### Routes

| Path | Page |
| --- | --- |
| `/` | Homepage |
| `/collections` | All collections plus every design, filterable (`?category=…`) |
| `/collections/:slug` | A collection: gallery, description, pricing, designs, custom order |
| `/design/:slug` | A product: gallery, sizes, customisation, WhatsApp order |
| `/custom-design` | Custom enquiry form (`?type=<collection-slug>` pre-selects the type) |
| `/about` | Designer story, skills, process, studio, best work |

---

## How WhatsApp ordering works

All WhatsApp links are built by `src/lib/whatsapp.ts` using the click-to-chat format:

```
https://wa.me/<number>?text=<url-encoded message>
```

- **Product pages**: `productOrderMessage()` adds the product name, price, size, each customisation choice, quantity, note and page link. The button checks that a size has been chosen first.
- **Collection pages**: `categoryEnquiryMessage()`.
- **Custom design form**: `customEnquiryMessage()`. A WhatsApp link can only carry text, so the reference images can't be attached automatically. The form shows previews, tells the customer to attach the images in the chat after sending, and on phones that support it offers a **Share images to WhatsApp** button (Web Share API).
- **Floating button, header, footer**: `generalMessage()`.

Nothing is stored and no payment is taken on the site; price and delivery are confirmed in the chat.

---

## Adding or editing products

Open `src/data/products.ts`, copy an existing entry and change:

| Field | Notes |
| --- | --- |
| `id`, `slug` | Unique. The slug becomes the URL: `/design/<slug>` |
| `category` | One of the slugs in `categories.ts` |
| `price` | Number in rupees, or `null` for "Price on request" |
| `priceNote` | Optional, for example "Stitching only, your fabric" |
| `images` | Array of `{ src, alt }`. Paths are relative to `public/` |
| `sizes` | `[]` for items without sizes |
| `customizations` | Groups of options shown as choices: `{ id, label, options[] }` |
| `availability` | `'made-to-order'`, `'ready-to-ship'` or `'sold-out'` |
| `featured` / `popular` | Show on the homepage |
| `whatsappMessage` | Optional custom opening line for the order message |

**Moving to a database or admin dashboard later:** pages only read products through the functions at the bottom of `products.ts` (`getAllProducts`, `getProduct`, `getProductsByCategory` and the others). Replace those functions with API calls (for example to Supabase, Firebase, Sanity or Shopify's Storefront API) and the pages stay the same.

---

## Stock photos (image kit)

`scripts/images.data.json` lists 46 free Unsplash photos (Unsplash License). 44 of them are included in `public/images/<folder>/` as WebP files in several sizes. The credits and licence record are in `image-sources.md`.

`src/data/siteImages.js` is generated from the files that are actually on disk, with their real widths for `srcset`. After adding, removing or replacing any photo, run:

```bash
npm run images:sync
```

Two listed photos are not included: `suits/designer-suit-03` (not used) and `embroidery/hand-embroidery-detail` (replaced by `embroidery/needlework-01` in the Hand Embroidery gallery). To fetch everything again from Unsplash, run `npm run images:download`. If a download is blocked, save the photo into `raw/` named with its 11-character ID and run `npm run images:from-raw`.

**Where stock photos are used:** the homepage hero, collection covers and galleries, the sample products, the Instagram preview grid, the About page process and craft sections, and the custom design page. Every place that shows a stock photo also shows an Unsplash credit. On product pages the credit reads "Reference photo … Your piece is stitched to order." That keeps sample listings honest until her real pieces replace them.

Her portrait stays as the maroon "V" monogram placeholder, because no stock photo should stand in for her.

If a stock photo is missing, it falls back to its illustrated placeholder and its credit line is hidden, so the site always looks complete. Included photos not used yet: earrings, necklace, kurti-02, salwar-kameez-01, fabric textures 02 and 03, sewing machine, needle detail, tape and scissors, designer-at-work, designer-measuring and sewing supplies. As her own studio photos arrive, put them in `public/images/portfolio/` and swap them in.

## Replacing images

1. Export photos as **JPG or WebP, about 1200 × 1500 px (4:5 portrait)**, under 250 KB each. [Squoosh](https://squoosh.app) is a free way to compress them.
2. Put them in `public/images/products/` (or `public/images/brand/` for the hero, portrait and studio photos).
3. Update the `src` paths in `src/data/products.ts`, `categories.ts`, `content.ts` and the pages that use brand images (`Home.tsx`, `About.tsx`, `CustomDesign.tsx`). Replace `.svg` with your file names.

All images except the first one on each page are lazy-loaded.

**Instagram gallery:** the site does not pull posts from Instagram automatically. In `src/data/content.ts`, set each item's image to a photo from the feed and `href` to that post's link. A live feed would need the Instagram Graph API (Business account plus an access token) or a widget service such as Behold or LightWidget.

---

## Deploying

The live site is **https://threads-by-vishali.vercel.app**. The Vercel project is connected to this GitHub repository, so every push to `main` builds and deploys it automatically.

To host it somewhere else:

The output in `dist/` is a static site that any host can serve:

- **Netlify** or **Vercel**: connect the repository, build command `npm run build`, output directory `dist`. The `_redirects` and `vercel.json` files already send every route to `index.html`.
- **A host that can't rewrite routes** (GitHub Pages, plain file hosting): build with hash URLs instead:
  ```bash
  VITE_ROUTER=hash VITE_BASE=./ npm run build
  ```
  Pages are then served at `…/#/collections`, `…/#/about` and so on.

---

## Videos

Short silent loops live in `public/videos/` (`name.mp4` plus a `name.jpg` poster). They were cut from the 12 source clips to 5–10 seconds, scaled to 720–1280 px and compressed (about 10 MB in total, from 127 MB).

| Video | Where |
| --- | --- |
| `hero-bridal` | Homepage hero |
| `bridal-henna` | Homepage bridal banner |
| `bg-red-silk` | Background of "Featured creations" |
| `bg-beige-gold` | Background of the WhatsApp contact band |
| `phulkari-hands`, `blouse-zardozi`, `floral-embroidery`, `boutique-lehenga`, `embroidery-hoop` | First gallery tile of the matching collection (`video` in `src/data/categories.ts`) |
| `tailor-chalk`, `threading-needle` | About page, process steps 3 and 4 |
| `hand-embroidery` | About page, "The craft, up close" |

`src/components/LoopVideo.tsx` plays a clip only while it is on screen and pauses it after. Only the hero loads straight away. Visitors with reduced motion or Data Saver turned on see the poster image instead.

To add a clip: `ffmpeg -i in.mp4 -t 8 -an -vf "scale=720:-2,fps=30,format=yuv420p" -c:v libx264 -preset veryfast -crf 28 -movflags +faststart public/videos/name.mp4`, then save one frame as `public/videos/name.jpg`.

## Logo

Vishali's logo set is in `brand/`: the maroon set used on the site (`brand/maroon/`), a teal alternative (`brand/teal/`), `instagram-profile-1080.png` for Instagram or WhatsApp, and `share-image-1200x630.png` for link previews.
The site loads its copies from `public/brand/`: `monogram.svg` and `wordmark-header.svg` (the wordmark without its tagline) in the header, and `logo-circle.svg` in the footer. The favicon and phone icons (`public/favicon.svg`, `favicon-48.png`, `apple-touch-icon.png`, `icon-512.png`) are made from the monogram.

## Design notes

- **Palette** (`src/index.css`): ivory `#FBF7F0`, cream `#F3EBDF`, blush `#ECD5CD`, muted brown `#7A5C48` and charcoal `#2E2A27`, with deep maroon `#4A1A22` bands, antique gold `#C4A06A` ornaments, and madder red `#8C3F45` for WhatsApp actions.
- **Motion** (`src/components/Motion.tsx`): a slow zoom on the hero photo, a stitch line that draws itself, a scrolling ticker of crafts, photos that wipe in as you scroll, a second-photo swap on product hover, and a swipeable testimonial slider on phones. All of it switches off when the device asks for reduced motion.
- **Type**: Bodoni Moda for headings (fashion editorial) and Jost for body text. Both are bundled locally through Fontsource, so no Google Fonts request is made.
- **Signature details**: Vishali's embroidered V monogram, a gold buti flower and paisley ornament (`Ornament`, `Buti`), a dashed running-stitch line, and arch-topped photo frames.
- **Accessibility**: semantic landmarks, skip link, visible focus states, labelled form fields with inline errors, `prefers-reduced-motion` support, 44 px+ touch targets.
