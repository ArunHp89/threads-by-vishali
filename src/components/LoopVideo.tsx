import { useEffect, useRef, useState } from 'react'
import { asset } from '../lib/format'

interface LoopVideoProps {
  /** File name in /public/videos without extension, e.g. 'hero-bridal' (needs .mp4 and .jpg) */
  name: string
  className?: string
  /** Describe the video for screen readers. Leave empty for purely decorative backgrounds. */
  label?: string
  /** Start loading straight away (first screen only). */
  priority?: boolean
}

const prefersStill = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    // Data Saver on Android Chrome
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true)

/**
 * A silent, looping clip that only plays while on screen.
 * Shows its poster image until it can play, and stays a still image for
 * visitors who prefer reduced motion or have Data Saver on.
 */
export function LoopVideo({ name, className = '', label, priority = false }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [still] = useState(prefersStill)
  const poster = asset(`videos/${name}.jpg`)

  useEffect(() => {
    const video = ref.current
    if (!video || still) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload === 'none') video.preload = 'auto'
          video.play().catch(() => {
            /* autoplay refused: the poster stays */
          })
        } else {
          video.pause()
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [still])

  if (still) {
    return <img src={poster} alt={label ?? ''} className={`h-full w-full object-cover ${className}`} loading={priority ? 'eager' : 'lazy'} />
  }

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      src={asset(`videos/${name}.mp4`)}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={priority}
      preload={priority ? 'auto' : 'none'}
      disablePictureInPicture
      aria-label={label}
      aria-hidden={label ? undefined : true}
      tabIndex={-1}
    />
  )
}
