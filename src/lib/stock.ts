import catalogue from '../../scripts/images.data.json'
import { siteImages } from '../data/siteImages.js'
import type { ImageAsset } from '../types'

/**
 * Stock photos from the image kit (Unsplash License, see image-sources.md).
 *
 * RULE: stock photos set the mood for services, the hero and the process. They are
 * never used for products, the Instagram grid, "Up close" details or the designer
 * portrait, because those must show Vishali's own work.
 *
 * Each stock photo has an illustrated fallback, so the site still looks complete
 * before `npm run images:download` has been run.
 */
const strip = (p: string) => p.replace(/^\//, '')
const photos = siteImages as Record<string, { src: string; srcSet: string; alt: string; credit: string } | undefined>

/** `key` is a file from scripts/images.data.json, e.g. 'hero/fashion-hero'. */
export function stock(key: string, fallbackSrc: string, alt?: string): ImageAsset {
  const s = photos[key]
  if (!s) {
    // Photo not on disk (yet): use the illustration, keep the catalogue's alt text.
    if (import.meta.env.DEV) console.warn(`Stock photo "${key}" not found; using its fallback.`)
    return { src: fallbackSrc, alt: alt ?? catalogue.find((c) => c.file === key)?.alt ?? '' }
  }
  return {
    src: strip(s.src),
    srcSet: s.srcSet
      .split(', ')
      .map((part: string) => strip(part))
      .join(', '),
    alt: alt ?? s.alt,
    fallbackSrc,
    credit: s.credit,
  }
}

/** 'Photos by A, B and C on Unsplash' for a set of images (skips non-stock ones). */
export function creditLine(images: ImageAsset[]): string | null {
  const names = [
    ...new Set(images.map((i) => i.credit?.replace(/^Photo by /, '').replace(/ on Unsplash$/, '')).filter(Boolean) as string[]),
  ]
  if (names.length === 0) return null
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
  return `${names.length === 1 ? 'Photo' : 'Photos'} by ${list} on Unsplash`
}
