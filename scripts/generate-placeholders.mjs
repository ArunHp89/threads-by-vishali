// Generates the illustrated placeholder images in public/images.
// These are stand-ins until Vishali's own photographs are added.
// Run with:  npm run images
//
// To use real photos instead, drop JPG/WebP files into public/images/...
// and update the paths in src/data/*.ts — this script is then no longer needed.

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')

const C = {
  ivory: '#FBF7F0',
  cream: '#F1E8DA',
  linen: '#E9DDCB',
  beige: '#DCCBB4',
  blush: '#E8C9C0',
  blushDeep: '#D4A59A',
  rose: '#C98B8B',
  madder: '#8C3F45',
  wine: '#6E2F3A',
  brown: '#7A5C48',
  walnut: '#5B4335',
  charcoal: '#2E2A27',
  sage: '#A9AE92',
  olive: '#7C8063',
  mustard: '#C9A35B',
  gold: '#B8925A',
  indigo: '#4A5468',
  teal: '#5F7A76',
}

// ---------- pattern tiles ----------
const patterns = {
  buti: (fg) => `
    <g fill="${fg}">
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="20" cy="13" rx="3.2" ry="6" transform="rotate(${a} 20 20)"/>`).join('')}
      <circle cx="20" cy="20" r="2.4" fill="${fg}" opacity=".6"/>
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="60" cy="53" rx="2.6" ry="5" transform="rotate(${a} 60 60)"/>`).join('')}
    </g>`,
  lattice: (fg) => `
    <path d="M0 40 L40 0 L80 40 L40 80 Z" fill="none" stroke="${fg}" stroke-width="1.6"/>
    <circle cx="40" cy="40" r="4" fill="${fg}"/>
    <circle cx="0" cy="0" r="3" fill="${fg}"/><circle cx="80" cy="0" r="3" fill="${fg}"/>
    <circle cx="0" cy="80" r="3" fill="${fg}"/><circle cx="80" cy="80" r="3" fill="${fg}"/>`,
  stripes: (fg) => `
    <rect x="6" width="6" height="80" fill="${fg}"/>
    <rect x="22" width="2" height="80" fill="${fg}"/>
    <rect x="46" width="6" height="80" fill="${fg}"/>
    <rect x="62" width="2" height="80" fill="${fg}"/>`,
  block: (fg) => `
    <g fill="${fg}">
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="40" cy="27" rx="5" ry="11" transform="rotate(${a} 40 40)"/>`).join('')}
    </g>
    <circle cx="40" cy="40" r="5" fill="${C.ivory}" opacity=".7"/>
    <path d="M0 0 q6 6 0 12 M80 68 q-6 6 0 12" stroke="${fg}" stroke-width="2" fill="none"/>`,
  dots: (fg) => `
    <circle cx="12" cy="12" r="3" fill="${fg}"/><circle cx="52" cy="52" r="3" fill="${fg}"/>
    <circle cx="52" cy="12" r="1.5" fill="${fg}"/><circle cx="12" cy="52" r="1.5" fill="${fg}"/>`,
  chevron: (fg) => `
    <path d="M0 20 L20 8 L40 20 L60 8 L80 20 M0 60 L20 48 L40 60 L60 48 L80 60" stroke="${fg}" stroke-width="2" fill="none" stroke-dasharray="5 4"/>`,
}

const patternDef = (id, name, fg, scale = 1) => {
  const size = name === 'dots' ? 64 : 80
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="scale(${scale})">${patterns[name](fg)}</pattern>`
}

// ---------- reusable motifs ----------
const flower = (cx, cy, r, color, center, dashed = true) => {
  const petals = [0, 60, 120, 180, 240, 300]
    .map(
      (a) =>
        `<ellipse cx="${cx}" cy="${cy - r * 0.55}" rx="${r * 0.26}" ry="${r * 0.48}" transform="rotate(${a} ${cx} ${cy})" fill="none" stroke="${color}" stroke-width="${Math.max(2, r / 14)}" ${dashed ? `stroke-dasharray="${r / 9} ${r / 14}"` : ''} stroke-linecap="round"/>`,
    )
    .join('')
  return `${petals}<circle cx="${cx}" cy="${cy}" r="${r * 0.16}" fill="${center}"/>`
}

const leaf = (x, y, rot, color, s = 1) =>
  `<path d="M0 0 Q ${18 * s} ${-14 * s} ${40 * s} 0 Q ${18 * s} ${14 * s} 0 0 Z" transform="translate(${x} ${y}) rotate(${rot})" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>`

// ---------- garment silhouettes (viewBox 800 x 1000) ----------
const shapes = {
  kurta: {
    body: 'M312 170 Q400 205 488 170 L598 225 L648 478 L590 492 L560 338 L578 885 L222 885 L240 338 L210 492 L152 478 L202 225 Z',
    extra: (c) => `<path d="M352 182 L400 280 L448 182" fill="none" stroke="${c.thread}" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>
      <path d="M232 845 L568 845" stroke="${c.thread}" stroke-width="3" stroke-dasharray="7 6"/>`,
  },
  suit: {
    body: 'M312 170 Q400 205 488 170 L598 225 L648 478 L590 492 L560 338 L578 885 L222 885 L240 338 L210 492 L152 478 L202 225 Z',
    extra: (c) => `<path d="M352 182 L400 280 L448 182" fill="none" stroke="${c.thread}" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>
      <path d="M470 170 C 560 360, 300 520, 330 960 L410 960 C 390 560, 640 380, 545 196 Z" fill="${c.accent}" opacity=".82"/>
      <path d="M335 950 C 310 560, 570 380, 500 190" fill="none" stroke="${c.thread}" stroke-width="3" stroke-dasharray="7 6"/>`,
  },
  anarkali: {
    body: 'M330 170 Q400 205 470 170 L562 215 L612 432 L562 446 L522 322 L516 420 Q640 690 692 905 L108 905 Q160 690 284 420 L278 322 L238 446 L188 432 L238 215 Z',
    extra: (c) => `<path d="M286 420 Q400 445 514 420" fill="none" stroke="${c.thread}" stroke-width="4" stroke-dasharray="8 6"/>
      <path d="M120 880 Q400 915 680 880" fill="none" stroke="${c.thread}" stroke-width="4" stroke-dasharray="8 6"/>
      <path d="M362 182 Q400 250 438 182" fill="none" stroke="${c.thread}" stroke-width="3" stroke-dasharray="6 5"/>`,
  },
  lehenga: {
    body: 'M300 250 Q400 300 500 250 L590 285 L628 395 L570 410 L548 350 L540 450 Q400 470 260 450 L252 350 L230 410 L172 395 L210 285 Z M262 480 Q400 500 538 480 Q640 700 700 910 L100 910 Q160 700 262 480 Z',
    extra: (c) => `<path d="M340 262 Q400 340 460 262" fill="none" stroke="${c.thread}" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M112 875 Q400 915 688 875" fill="none" stroke="${c.thread}" stroke-width="5" stroke-dasharray="9 6"/>
      <path d="M140 800 Q400 835 660 800" fill="none" stroke="${c.thread}" stroke-width="3" stroke-dasharray="6 6"/>`,
  },
  blouse: {
    body: 'M300 330 Q400 405 500 330 L602 372 L642 505 L572 522 L547 452 L547 645 Q400 676 253 645 L253 452 L228 522 L158 505 L198 372 Z',
    extra: (c) => `<path d="M330 346 Q400 475 470 346" fill="none" stroke="${c.thread}" stroke-width="3.5" stroke-dasharray="7 6"/>
      <path d="M160 498 L230 515 M570 515 L640 498" stroke="${c.thread}" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M262 632 Q400 660 538 632" fill="none" stroke="${c.thread}" stroke-width="3" stroke-dasharray="6 5"/>`,
  },
  hanky: {
    body: 'M210 300 L590 300 L590 680 L210 680 Z',
    transform: 'rotate(-6 400 490)',
    extra: (c) => `<g transform="rotate(-6 400 490)">
        <rect x="232" y="322" width="336" height="336" fill="none" stroke="${c.thread}" stroke-width="3" stroke-dasharray="7 6"/>
        ${flower(520, 610, 52, c.thread, c.accent)}
        ${leaf(470, 620, 200, c.thread, 0.9)}${leaf(530, 560, 280, c.thread, 0.9)}
        ${[...Array(19)].map((_, i) => `<circle cx="${210 + i * 21.1}" cy="300" r="7" fill="${c.garment}"/>`).join('')}
        ${[...Array(19)].map((_, i) => `<circle cx="${210 + i * 21.1}" cy="680" r="7" fill="${c.garment}"/>`).join('')}
      </g>`,
  },
  hoop: {
    body: 'M400 230 A250 250 0 1 1 399.9 230 Z',
    extra: (c) => `<circle cx="400" cy="480" r="250" fill="none" stroke="${C.gold}" stroke-width="18"/>
      <circle cx="400" cy="480" r="266" fill="none" stroke="${C.brown}" stroke-width="6" opacity=".55"/>
      <rect x="384" y="196" width="32" height="30" rx="4" fill="${C.brown}"/>
      ${flower(400, 470, 120, c.thread, c.accent)}
      ${flower(285, 575, 50, c.accent, c.thread)}
      ${flower(520, 590, 42, c.accent, c.thread)}
      ${leaf(320, 500, 150, c.thread, 1.3)}${leaf(470, 540, 30, c.thread, 1.3)}${leaf(400, 600, 90, c.thread, 1.1)}`,
  },
  namehoop: {
    body: 'M400 230 A250 250 0 1 1 399.9 230 Z',
    extra: (c) => `<circle cx="400" cy="480" r="250" fill="none" stroke="${C.gold}" stroke-width="18"/>
      <rect x="384" y="196" width="32" height="30" rx="4" fill="${C.brown}"/>
      <text x="400" y="525" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="150" fill="none" stroke="${c.thread}" stroke-width="3.5" stroke-dasharray="7 5">Aanya</text>
      ${flower(300, 360, 34, c.accent, c.thread)}${flower(505, 615, 30, c.accent, c.thread)}
      ${leaf(330, 370, -20, c.thread, 0.8)}${leaf(470, 610, 160, c.thread, 0.8)}`,
  },
  potli: {
    body: 'M298 392 Q252 610 288 770 Q400 830 512 770 Q548 610 502 392 Q400 420 298 392 Z',
    extra: (c) => `<path d="M298 392 Q400 330 502 392" fill="${c.garment}" stroke="${c.thread}" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M330 375 Q300 220 400 210 Q500 220 470 375" fill="none" stroke="${c.accent}" stroke-width="7"/>
      <path d="M300 430 Q400 455 500 430" fill="none" stroke="${c.thread}" stroke-width="4" stroke-dasharray="7 5"/>
      ${flower(400, 610, 80, c.thread, c.accent)}
      <path d="M352 455 L340 560 M448 455 L460 560" stroke="${c.accent}" stroke-width="3"/>
      <circle cx="340" cy="572" r="12" fill="${c.accent}"/><circle cx="460" cy="572" r="12" fill="${c.accent}"/>`,
  },
  clutch: {
    body: 'M190 400 L610 400 Q630 400 630 420 L630 690 Q630 710 610 710 L190 710 Q170 710 170 690 L170 420 Q170 400 190 400 Z',
    extra: (c) => `<path d="M170 410 L400 585 L630 410" fill="none" stroke="${c.thread}" stroke-width="4" stroke-dasharray="8 6"/>
      ${[...Array(7)].map((_, i) => `<circle cx="${250 + i * 50}" cy="${650}" r="11" fill="${C.ivory}" stroke="${c.thread}" stroke-width="2.5"/>`).join('')}
      <circle cx="400" cy="585" r="22" fill="${c.accent}" stroke="${C.ivory}" stroke-width="4"/>`,
  },
}

// ---------- compositions ----------
const frame = (bg, inner, { caption } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  ${inner.defs ? `<defs>${inner.defs}</defs>` : ''}
  <rect width="800" height="1000" fill="${bg}"/>
  ${inner.body}
  ${caption ? `<text x="400" y="972" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="22" fill="${C.brown}" opacity=".7">${caption}</text>` : ''}
</svg>`

const arch = (fill) => `<path d="M140 1000 L140 360 A260 260 0 0 1 660 360 L660 1000 Z" fill="${fill}"/>`

function garmentImage({ kind, bg, archFill, garment, pattern, patternFg, accent, thread }, variant = 1) {
  const s = shapes[kind]
  const c = { garment, accent, thread }
  const id = `p${Math.random().toString(36).slice(2, 7)}`
  const t = s.transform ? ` transform="${s.transform}"` : ''
  if (variant === 2) {
    // close-up of the surface: oversized pattern with a single large embroidered motif
    return frame(garment, {
      defs: patternDef(id, pattern, patternFg, 2.6),
      body: `<rect width="800" height="1000" fill="url(#${id})" opacity=".55"/>
        <circle cx="400" cy="500" r="290" fill="${garment}" opacity=".7"/>
        ${flower(400, 490, 210, thread, accent)}
        ${flower(400, 490, 105, accent, thread)}
        ${leaf(170, 700, -30, thread, 2.4)}${leaf(560, 260, 150, thread, 2.2)}
        <path d="M60 940 C 260 860, 520 980, 760 880" fill="none" stroke="${thread}" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>`,
    })
  }
  const bgColor = variant === 3 ? archFill : bg
  const archColor = variant === 3 ? bg : archFill
  return frame(bgColor, {
    defs: patternDef(id, pattern, patternFg, kind === 'hoop' || kind === 'namehoop' ? 0.8 : 1),
    body: `${arch(archColor)}
      <ellipse cx="400" cy="935" rx="260" ry="18" fill="${C.charcoal}" opacity=".08"/>
      <g${t}>
        <path d="${s.body}" fill="${garment}" fill-rule="evenodd"/>
        <path d="${s.body}" fill="url(#${id})" fill-rule="evenodd" opacity="${kind === 'hoop' || kind === 'namehoop' ? 0.35 : 0.9}"/>
      </g>
      ${s.extra(c)}`,
  })
}

// ---------- product art direction ----------
// slug -> look. Keep slugs in sync with src/data/products.ts
const looks = {
  'floral-designer-suit': { kind: 'suit', bg: C.cream, archFill: C.blush, garment: C.rose, pattern: 'buti', patternFg: C.ivory, accent: C.blushDeep, thread: C.wine },
  'ivory-chikankari-anarkali': { kind: 'anarkali', bg: C.blush, archFill: C.cream, garment: C.ivory, pattern: 'buti', patternFg: C.beige, accent: C.gold, thread: C.brown },
  'sage-straight-kurti': { kind: 'kurta', bg: C.ivory, archFill: C.linen, garment: C.sage, pattern: 'stripes', patternFg: C.olive, accent: C.cream, thread: C.ivory },
  'mustard-block-print-kurti': { kind: 'kurta', bg: C.cream, archFill: C.beige, garment: C.mustard, pattern: 'block', patternFg: C.madder, accent: C.madder, thread: C.ivory },
  'madder-silk-blouse': { kind: 'blouse', bg: C.blush, archFill: C.ivory, garment: C.madder, pattern: 'dots', patternFg: C.gold, accent: C.gold, thread: C.gold },
  'boat-neck-brocade-blouse': { kind: 'blouse', bg: C.linen, archFill: C.cream, garment: C.teal, pattern: 'lattice', patternFg: C.gold, accent: C.gold, thread: C.mustard },
  'bridal-maggam-blouse': { kind: 'blouse', bg: C.cream, archFill: C.blush, garment: C.wine, pattern: 'block', patternFg: C.gold, accent: C.gold, thread: C.gold },
  'wildflower-hoop-art': { kind: 'hoop', bg: C.blush, archFill: C.cream, garment: C.ivory, pattern: 'dots', patternFg: C.beige, accent: C.rose, thread: C.olive },
  'embroidered-yoke-add-on': { kind: 'kurta', bg: C.ivory, archFill: C.blush, garment: C.indigo, pattern: 'chevron', patternFg: C.ivory, accent: C.blush, thread: C.blush },
  'monogram-hanky': { kind: 'hanky', bg: C.beige, archFill: C.cream, garment: C.ivory, pattern: 'dots', patternFg: C.linen, accent: C.rose, thread: C.madder },
  'bridal-hanky-set': { kind: 'hanky', bg: C.blush, archFill: C.ivory, garment: C.cream, pattern: 'lattice', patternFg: C.beige, accent: C.gold, thread: C.wine },
  'scalloped-lace-hanky': { kind: 'hanky', bg: C.cream, archFill: C.linen, garment: C.blush, pattern: 'buti', patternFg: C.ivory, accent: C.ivory, thread: C.brown },
  'festive-lehenga-set': { kind: 'lehenga', bg: C.cream, archFill: C.blush, garment: C.madder, pattern: 'buti', patternFg: C.gold, accent: C.gold, thread: C.gold },
  'linen-co-ord-set': { kind: 'kurta', bg: C.blush, archFill: C.linen, garment: C.beige, pattern: 'stripes', patternFg: C.ivory, accent: C.brown, thread: C.brown },
  'gota-embroidered-potli': { kind: 'potli', bg: C.cream, archFill: C.blush, garment: C.wine, pattern: 'lattice', patternFg: C.gold, accent: C.gold, thread: C.gold },
  'mirror-work-clutch': { kind: 'clutch', bg: C.linen, archFill: C.ivory, garment: C.indigo, pattern: 'chevron', patternFg: C.beige, accent: C.mustard, thread: C.mustard },
  'name-hoop-keepsake': { kind: 'namehoop', bg: C.cream, archFill: C.blush, garment: C.ivory, pattern: 'dots', patternFg: C.linen, accent: C.rose, thread: C.brown },
  'baby-keepsake-hanky': { kind: 'hanky', bg: C.ivory, archFill: C.blush, garment: C.cream, pattern: 'buti', patternFg: C.blush, accent: C.blushDeep, thread: C.teal },
}

// ---------- studio / brand images ----------
function studioImage(n) {
  const spool = (x, y, color) => `<g transform="translate(${x} ${y})">
      <rect x="-34" y="-10" width="68" height="16" rx="4" fill="${C.walnut}"/>
      <rect x="-26" y="6" width="52" height="96" fill="${color}"/>
      ${[...Array(9)].map((_, i) => `<path d="M-26 ${14 + i * 10} L26 ${18 + i * 10}" stroke="${C.ivory}" stroke-width="1" opacity=".35"/>`).join('')}
      <rect x="-34" y="102" width="68" height="16" rx="4" fill="${C.walnut}"/>
    </g>`
  if (n === 1) {
    return frame(C.linen, {
      body: `${arch(C.cream)}
        ${spool(250, 640, C.madder)}${spool(350, 660, C.mustard)}${spool(450, 640, C.teal)}${spool(550, 660, C.rose)}
        <path d="M250 640 C 220 420, 520 520, 600 300" fill="none" stroke="${C.madder}" stroke-width="3"/>
        <circle cx="400" cy="330" r="120" fill="${C.ivory}" stroke="${C.gold}" stroke-width="12"/>
        ${flower(400, 330, 70, C.madder, C.mustard)}
        <rect x="0" y="790" width="800" height="210" fill="${C.beige}"/>`,
    }, { caption: 'Studio photograph' })
  }
  if (n === 2) {
    const bolt = (y, color, w) => `<rect x="${400 - w / 2}" y="${y}" width="${w}" height="70" rx="35" fill="${color}"/><circle cx="${400 + w / 2 - 35}" cy="${y + 35}" r="22" fill="${C.ivory}" opacity=".35"/>`
    return frame(C.blush, {
      body: `${arch(C.ivory)}
        ${bolt(420, C.sage, 420)}${bolt(500, C.madder, 470)}${bolt(580, C.mustard, 440)}${bolt(660, C.indigo, 500)}${bolt(740, C.rose, 460)}
        <rect x="0" y="820" width="800" height="180" fill="${C.beige}"/>`,
    }, { caption: 'Studio photograph' })
  }
  // tape + scissors on the cutting table
  return frame(C.cream, {
    body: `<rect width="800" height="1000" fill="${C.cream}"/>
      <path d="M80 760 C 220 600, 380 820, 520 640 S 760 520, 760 420" fill="none" stroke="${C.mustard}" stroke-width="34" stroke-linecap="round"/>
      <path d="M80 760 C 220 600, 380 820, 520 640 S 760 520, 760 420" fill="none" stroke="${C.walnut}" stroke-width="2" stroke-dasharray="2 14"/>
      <g transform="translate(330 330) rotate(-30)">
        <circle cx="-70" cy="140" r="44" fill="none" stroke="${C.charcoal}" stroke-width="14"/>
        <circle cx="70" cy="140" r="44" fill="none" stroke="${C.charcoal}" stroke-width="14"/>
        <path d="M-40 105 L18 -200 L28 -198 L-20 110 Z M40 105 L-18 -200 L-28 -198 L20 110 Z" fill="${C.beige}" stroke="${C.walnut}" stroke-width="3"/>
      </g>
      ${flower(600, 240, 70, C.madder, C.gold)}`,
  }, { caption: 'Studio photograph' })
}

function portraitImage() {
  // Elegant monogram stand-in until Vishali's portrait is added.
  const buti = (cx, cy, r, color) =>
    [0, 72, 144, 216, 288].map((a) => `<ellipse cx="${cx}" cy="${cy - r * 0.55}" rx="${r * 0.22}" ry="${r * 0.45}" transform="rotate(${a} ${cx} ${cy})" fill="${color}"/>`).join('')
  const dots = [...Array(9)].flatMap((_, y) => [...Array(7)].map((_, x) => buti(60 + x * 115 + (y % 2) * 57, 60 + y * 115, 14, '#5a2430'))).join('')
  return frame('#4A1A22', {
    body: `${dots}
      <path d="M170 1000 L170 380 A230 230 0 0 1 630 380 L630 1000" fill="#3A141B" stroke="#C4A06A" stroke-width="3"/>
      <path d="M200 1000 L200 384 A200 200 0 0 1 600 384 L600 1000" fill="none" stroke="#C4A06A" stroke-width="1.2" stroke-dasharray="8 7"/>
      <text x="400" y="640" text-anchor="middle" font-family="Didot, 'Bodoni 72', Georgia, serif" font-size="300" font-style="italic" fill="#E3CFA6">V</text>
      ${buti(400, 760, 40, '#C4A06A')}`,
  }, { caption: '' })
}

function heroImage() {
  // Wide-ish editorial still life: suit and dupatta on a dress form, hoop beside it.
  const s = shapes.suit
  const c = { garment: C.rose, accent: C.blushDeep, thread: C.wine }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
    <defs>${patternDef('hero', 'buti', C.ivory)}</defs>
    <rect width="800" height="1000" fill="${C.blush}"/>
    ${arch(C.cream)}
    <rect x="388" y="885" width="24" height="70" fill="${C.walnut}"/>
    <rect x="320" y="950" width="160" height="14" rx="7" fill="${C.walnut}"/>
    <path d="${s.body}" fill="${c.garment}"/>
    <path d="${s.body}" fill="url(#hero)" opacity=".9"/>
    ${s.extra(c)}
    <g transform="translate(560 690) scale(.42) translate(-400 -480)">
      <circle cx="400" cy="480" r="250" fill="${C.ivory}"/>
      ${shapes.hoop.extra({ garment: C.ivory, accent: C.rose, thread: C.olive })}
    </g>
  </svg>`
}

function ogImage() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
    <rect width="1200" height="630" fill="${C.ivory}"/>
    <path d="M80 470 C 300 380, 520 560, 760 440 S 1080 420, 1140 470" fill="none" stroke="${C.madder}" stroke-width="4" stroke-dasharray="12 10" stroke-linecap="round"/>
    <text x="600" y="300" text-anchor="middle" font-family="Georgia, serif" font-size="92" fill="${C.charcoal}">Threads by Vishali</text>
    <text x="600" y="370" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="38" fill="${C.brown}">Every stitch tells a story</text>
  </svg>`
}

function favicon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${C.ivory}"/><text x="32" y="46" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="42" fill="${C.madder}">V</text><path d="M10 54 L54 54" stroke="${C.madder}" stroke-width="2.5" stroke-dasharray="4 3"/></svg>`
}

// ---------- write files ----------
function write(rel, content) {
  const path = join(root, rel)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content.replace(/\n\s+/g, '\n'))
}

for (const [slug, look] of Object.entries(looks)) {
  write(`products/${slug}-1.svg`, garmentImage(look, 1))
  write(`products/${slug}-2.svg`, garmentImage(look, 2))
  write(`products/${slug}-3.svg`, garmentImage(look, 3))
}
write('brand/hero.svg', heroImage())
write('brand/designer.svg', portraitImage())
write('brand/studio-1.svg', studioImage(1))
write('brand/studio-2.svg', studioImage(2))
write('brand/studio-3.svg', studioImage(3))
write('og-cover.svg', ogImage())
writeFileSync(join(root, '..', 'favicon.svg'), favicon())

console.log(`Wrote ${Object.keys(looks).length * 3 + 6} images to public/images`)
