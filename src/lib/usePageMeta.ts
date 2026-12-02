import { useEffect } from 'react'
import { siteConfig } from '../config/site'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

/** Sets the page title and description for SEO and link previews. */
export function usePageMeta(title: string | undefined, description: string) {
  useEffect(() => {
    const full = title ? `${title} | ${siteConfig.brandName}` : `${siteConfig.brandName} — ${siteConfig.tagline}`
    document.title = full
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
  }, [title, description])
}
