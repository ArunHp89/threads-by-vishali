const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export const formatPrice = (price: number | null) => (price === null ? 'Price on request' : inr.format(price))

/** Resolves a /public path against the app's base URL so the site works from sub-folders too. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
