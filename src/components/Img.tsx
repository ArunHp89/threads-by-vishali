import { useState, type ImgHTMLAttributes } from 'react'
import { asset } from '../lib/format'
import type { ImageAsset } from '../types'

interface ImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  image: ImageAsset
  /** Load immediately (use for the first, above-the-fold image only). */
  priority?: boolean
  /** Called if the image falls back to its placeholder */
  onFallback?: () => void
}

const withBase = (srcSet: string) =>
  srcSet
    .split(', ')
    .map((part) => asset(part))
    .join(', ')

/**
 * Image with lazy loading, async decoding, responsive sources and intrinsic size
 * to prevent layout shift. Falls back to `fallbackSrc` if the main file is missing.
 */
export function Img({ image, priority = false, className = '', sizes, onFallback, ...rest }: ImgProps) {
  const [failed, setFailed] = useState(false)
  const useFallback = failed && !!image.fallbackSrc
  return (
    <img
      key={useFallback ? 'fallback' : 'main'}
      src={asset(useFallback ? image.fallbackSrc! : image.src)}
      srcSet={!useFallback && image.srcSet ? withBase(image.srcSet) : undefined}
      sizes={!useFallback && image.srcSet ? (sizes ?? '(max-width: 768px) 100vw, 50vw') : undefined}
      alt={image.alt}
      width={800}
      height={1000}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => {
        if (image.fallbackSrc && !failed) {
          setFailed(true)
          onFallback?.()
        }
      }}
      className={`h-full w-full object-cover ${className}`}
      {...rest}
    />
  )
}
