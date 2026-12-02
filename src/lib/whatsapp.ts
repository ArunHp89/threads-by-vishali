import { siteConfig } from '../config/site'
import type { Category, Product } from '../types'
import { formatPrice } from './format'

/** Digits only, e.g. '+91 98765-43210' -> '919876543210' */
export const normalizePhone = (phone: string) => phone.replace(/\D/g, '')

/**
 * Builds a WhatsApp click-to-chat link: https://wa.me/<number>?text=<message>
 * Works on phones (opens the app) and desktop (opens WhatsApp Web / Desktop).
 */
export function buildWhatsAppUrl(message: string, phone: string = siteConfig.whatsappNumber): string {
  const number = normalizePhone(phone)
  const text = encodeURIComponent(message.trim())
  return `https://wa.me/${number}${text ? `?text=${text}` : ''}`
}

/** The address of the current page, or the configured public site URL + path. */
export function currentPageUrl(): string {
  if (typeof window === 'undefined') return siteConfig.siteUrl
  if (!siteConfig.siteUrl) return window.location.href
  const path = window.location.pathname + window.location.search + window.location.hash
  return siteConfig.siteUrl.replace(/\/$/, '') + path
}

export interface OrderSelection {
  size?: string
  quantity: number
  /** label -> chosen option */
  options: Record<string, string>
  note?: string
  url?: string
}

/** Generic message builder: a greeting, labelled lines, and a closing line. */
export function composeMessage(intro: string, lines: Array<[string, string | number | undefined | null]>, outro: string) {
  const body = lines
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')
  return [intro, body, outro].filter(Boolean).join('\n\n')
}

/** Order message for a specific product. */
export function productOrderMessage(product: Product, selection: OrderSelection): string {
  const optionLines = Object.entries(selection.options).map(([label, value]) => [label, value] as [string, string])
  return composeMessage(
    product.whatsappMessage ?? 'Hello! I am interested in ordering:',
    [
      ['Product', product.name],
      ['Price', formatPrice(product.price)],
      ['Size', selection.size],
      ...(optionLines.length ? optionLines : [['Customization', 'Same as shown'] as [string, string]]),
      ['Quantity', selection.quantity],
      ['Note', selection.note],
      ['Link', selection.url ?? currentPageUrl()],
    ],
    'Please share more details.',
  )
}

/** Enquiry about a whole service category. */
export function categoryEnquiryMessage(category: Category): string {
  return composeMessage(
    'Hello! I would like to know more about:',
    [
      ['Service', category.name],
      ['Link', currentPageUrl()],
    ],
    'Could you share the available designs and prices?',
  )
}

/** A general hello, used by the floating button and contact sections. */
export const generalMessage = () => `Hello ${siteConfig.designerName}! I found you through your website and would like to know more.`

export interface CustomEnquiry {
  name: string
  phone: string
  workType: string
  description: string
  color?: string
  occasion?: string
  budget?: string
  neededBy?: string
  hasReferenceImages: boolean
}

/** Message for the custom design enquiry form. */
export function customEnquiryMessage(e: CustomEnquiry): string {
  return composeMessage(
    'Hello! I would like a custom design.',
    [
      ['Name', e.name],
      ['WhatsApp', e.phone],
      ['Type of work', e.workType],
      ['Design', e.description],
      ['Preferred colour', e.color],
      ['Occasion', e.occasion],
      ['Budget', e.budget],
      ['Needed by', e.neededBy],
      ['Reference images', e.hasReferenceImages ? 'Yes, sending them in this chat next' : undefined],
    ],
    'Please let me know the next steps.',
  )
}
