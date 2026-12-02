/**
 * Central site configuration.
 * Change the values here and they update everywhere on the site.
 */
export const siteConfig = {
  brandName: 'Threads by Vishali',
  designerName: 'Vishali',
  tagline: 'Every stitch tells a story',

  /**
   * WhatsApp number in international format: country code + number,
   * digits only — no "+", spaces, dashes or leading zero.
   * Example for an Indian number 98765 43210  ->  '919876543210'
   *
   * Vishali's WhatsApp: +91 82198 88147
   */
  whatsappNumber: '918219888147',

  instagramHandle: 'threadsbyvishali',
  instagramUrl: 'https://www.instagram.com/threadsbyvishali/',

  /** Public site address, used in WhatsApp messages when a page URL is shared. Leave '' to use the current address. */
  siteUrl: 'https://threads-by-vishali.vercel.app' as string,

  /** Shown in the footer and contact section. */
  location: 'Ships across India',
  responseTime: 'Replies on WhatsApp within a day',
  currency: 'INR',
} as const

export type SiteConfig = typeof siteConfig
