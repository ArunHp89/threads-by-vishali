import { ImagePlus, Share2, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { WhatsAppIcon } from '../components/icons'
import { Img } from '../components/Img'
import { StitchLine } from '../components/StitchLine'
import { siteConfig } from '../config/site'
import { categories, getCategory } from '../data/categories'
import { processSteps } from '../data/content'
import { stock } from '../lib/stock'
import { usePageMeta } from '../lib/usePageMeta'
import { buildWhatsAppUrl, customEnquiryMessage, normalizePhone } from '../lib/whatsapp'

const OCCASIONS = ['Wedding', 'Engagement or reception', 'Festival', 'Party', 'Office or daily wear', 'Gift', 'Other']
const BUDGETS = ['Under ₹1,000', '₹1,000 – ₹3,000', '₹3,000 – ₹6,000', '₹6,000 – ₹10,000', 'Above ₹10,000', 'Not sure yet']
const MAX_IMAGES = 5

interface FormState {
  name: string
  phone: string
  workType: string
  description: string
  color: string
  occasion: string
  budget: string
  neededBy: string
}
type Errors = Partial<Record<keyof FormState, string>>

interface Reference {
  file: File
  url: string
}

export default function CustomDesign() {
  usePageMeta(
    'Request a custom design',
    'Describe the outfit, embroidery or gift you want and send the enquiry to Vishali on WhatsApp.',
  )
  const [params] = useSearchParams()
  const preset = getCategory(params.get('type') ?? undefined)
  const uid = useId()

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    workType: preset?.name ?? '',
    description: '',
    color: '',
    occasion: '',
    budget: '',
    neededBy: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [refs, setRefs] = useState<Reference[]>([])
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)

  // Free object URLs when images are removed or the page closes.
  const refsRef = useRef(refs)
  refsRef.current = refs
  useEffect(() => () => refsRef.current.forEach((r) => URL.revokeObjectURL(r.url)), [])

  const set = (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const addFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).filter((f) => f.type.startsWith('image/'))
    setRefs((current) => [...current, ...files.map((file) => ({ file, url: URL.createObjectURL(file) }))].slice(0, MAX_IMAGES))
    e.target.value = ''
  }
  const removeRef = (url: string) => {
    URL.revokeObjectURL(url)
    setRefs((current) => current.filter((r) => r.url !== url))
  }

  const validate = (): Errors => {
    const er: Errors = {}
    if (!form.name.trim()) er.name = 'Enter your name.'
    const digits = normalizePhone(form.phone)
    if (!digits) er.phone = 'Enter your WhatsApp number.'
    else if (digits.length < 10 || digits.length > 13) er.phone = 'Enter a 10-digit number, with country code if outside India.'
    if (!form.workType) er.workType = 'Choose the type of work.'
    if (form.description.trim().length < 10) er.description = 'Describe the design in a sentence or two.'
    return er
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    const firstInvalid = Object.keys(er)[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    const url = buildWhatsAppUrl(
      customEnquiryMessage({
        ...form,
        name: form.name.trim(),
        phone: form.phone.trim(),
        description: form.description.trim(),
        hasReferenceImages: refs.length > 0,
      }),
    )
    setSentUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    requestAnimationFrame(() => doneRef.current?.focus())
  }

  const canShareFiles =
    typeof navigator !== 'undefined' &&
    refs.length > 0 &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: refs.map((r) => r.file) })

  const shareImages = async () => {
    try {
      await navigator.share({ files: refs.map((r) => r.file), text: `Reference images for my custom design enquiry — ${form.name}` })
    } catch {
      /* the person closed the share sheet */
    }
  }

  const reset = () => {
    refs.forEach((r) => URL.revokeObjectURL(r.url))
    setRefs([])
    setForm({ name: '', phone: '', workType: '', description: '', color: '', occasion: '', budget: '', neededBy: '' })
    setSentUrl(null)
  }

  const err = (key: keyof FormState) =>
    errors[key] ? (
      <p id={`${uid}-${key}-err`} className="mt-2 text-[0.95rem] text-madder">
        {errors[key]}
      </p>
    ) : null
  const a11y = (key: keyof FormState) => ({
    id: `${uid}-${key}`,
    name: key,
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-err` : undefined,
  })

  return (
    <>
      <section className="container-page pb-8 pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h1 className="text-[2.6rem] leading-[1.02] sm:text-7xl">Request a custom design</h1>
            <StitchLine variant="wave" className="mt-4 h-8 w-full max-w-md text-madder" />
            <p className="lede mt-5 max-w-xl">
              Tell Vishali what you have in mind. Your answers become a WhatsApp message you can review before sending — nothing is
              stored on this site.
            </p>
          </div>
          <div className="arch hidden aspect-[4/5] max-h-80 justify-self-end bg-cream lg:block lg:w-64">
            <Img image={stock('textures/moodboard-swatches', 'images/brand/studio-1.svg')} sizes="256px" priority />
          </div>
        </div>
      </section>

      <section className="container-page grid gap-12 pb-16 sm:pb-24 lg:grid-cols-[1.4fr_0.8fr] lg:gap-20">
        {sentUrl ? (
          <div ref={doneRef} tabIndex={-1} className="border border-beige bg-cream p-6 focus:outline-none sm:p-10" role="status">
            <h2 className="text-3xl sm:text-4xl">Your enquiry is ready in WhatsApp</h2>
            <p className="lede mt-4">
              Press send in WhatsApp to deliver it. If WhatsApp didn’t open, use the button below.
            </p>
            {refs.length > 0 && (
              <div className="mt-6 border-l-2 border-madder pl-4">
                <p className="font-medium">Send your {refs.length === 1 ? 'reference image' : `${refs.length} reference images`} next</p>
                <p className="mt-1 text-walnut">
                  WhatsApp links can carry text only, so images can’t be attached automatically. After sending the message, attach
                  them in the same chat using the paperclip or camera icon.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {refs.map((r) => (
                    <li key={r.url} className="size-16 overflow-hidden bg-ivory">
                      <img src={r.url} alt={r.file.name} className="h-full w-full object-cover" />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon className="text-lg" />
                Open WhatsApp
              </a>
              {canShareFiles && (
                <button type="button" onClick={shareImages} className="btn-outline">
                  <Share2 size={18} />
                  Share images to WhatsApp
                </button>
              )}
              <button type="button" onClick={reset} className="btn-outline">
                Start a new enquiry
              </button>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-name`} className="field-label">
                  Your name
                </label>
                <input {...a11y('name')} type="text" autoComplete="name" value={form.name} onChange={set('name')} className="field" />
                {err('name')}
              </div>
              <div>
                <label htmlFor={`${uid}-phone`} className="field-label">
                  WhatsApp number
                </label>
                <input
                  {...a11y('phone')}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98765 43210"
                  value={form.phone}
                  onChange={set('phone')}
                  className="field"
                />
                {err('phone')}
              </div>
            </div>

            <div>
              <label htmlFor={`${uid}-workType`} className="field-label">
                Type of work
              </label>
              <select {...a11y('workType')} value={form.workType} onChange={set('workType')} className="field appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat" style={{ backgroundImage: CHEVRON }}>
                <option value="">Choose one</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.name}>
                    {c.name}
                  </option>
                ))}
                <option value="Something else">Something else</option>
              </select>
              {err('workType')}
            </div>

            <div>
              <label htmlFor={`${uid}-description`} className="field-label">
                Describe the design
              </label>
              <textarea
                {...a11y('description')}
                rows={5}
                value={form.description}
                onChange={set('description')}
                placeholder="Neckline, sleeves, length, embroidery, the feel you want…"
                className="field resize-y"
              />
              {err('description')}
            </div>

            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-color`} className="field-label">
                  Preferred colour <span className="font-normal text-brown">(optional)</span>
                </label>
                <input {...a11y('color')} type="text" value={form.color} onChange={set('color')} placeholder="Dusty rose, ivory with gold…" className="field" />
              </div>
              <div>
                <label htmlFor={`${uid}-occasion`} className="field-label">
                  Occasion <span className="font-normal text-brown">(optional)</span>
                </label>
                <select {...a11y('occasion')} value={form.occasion} onChange={set('occasion')} className="field appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat" style={{ backgroundImage: CHEVRON }}>
                  <option value="">Choose one</option>
                  {OCCASIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${uid}-budget`} className="field-label">
                  Budget range <span className="font-normal text-brown">(optional)</span>
                </label>
                <select {...a11y('budget')} value={form.budget} onChange={set('budget')} className="field appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat" style={{ backgroundImage: CHEVRON }}>
                  <option value="">Choose one</option>
                  {BUDGETS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${uid}-neededBy`} className="field-label">
                  Needed by <span className="font-normal text-brown">(optional)</span>
                </label>
                <input {...a11y('neededBy')} type="date" value={form.neededBy} onChange={set('neededBy')} className="field" />
              </div>
            </div>

            <div>
              <p className="field-label" id={`${uid}-ref-label`}>
                Reference images <span className="font-normal text-brown">(optional, up to {MAX_IMAGES})</span>
              </p>
              <p className="-mt-1 mb-3 text-[0.95rem] text-walnut">
                Add screenshots or photos so you have them ready. WhatsApp links carry text only, so you’ll attach the images in
                the chat after the message is sent.
              </p>
              <input
                ref={fileInput}
                id={`${uid}-files`}
                type="file"
                accept="image/*"
                multiple
                onChange={addFiles}
                className="sr-only"
                aria-labelledby={`${uid}-ref-label`}
              />
              <div className="flex flex-wrap gap-3">
                {refs.map((r) => (
                  <div key={r.url} className="relative size-24 overflow-hidden bg-cream">
                    <img src={r.url} alt={r.file.name} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeRef(r.url)}
                      className="absolute right-1 top-1 grid size-7 place-items-center bg-ivory/90 text-charcoal"
                      aria-label={`Remove ${r.file.name}`}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                {refs.length < MAX_IMAGES && (
                  <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    className="flex size-24 flex-col items-center justify-center gap-1 border border-dashed border-brown/60 text-sm text-walnut transition-colors hover:border-charcoal hover:text-charcoal"
                  >
                    <ImagePlus size={22} strokeWidth={1.5} />
                    Add image
                  </button>
                )}
              </div>
            </div>

            <div className="border-t border-beige pt-7">
              <button type="submit" className="btn-whatsapp w-full text-base sm:w-auto sm:px-10">
                <WhatsAppIcon className="text-xl" />
                Send enquiry on WhatsApp
              </button>
              <p className="mt-3 text-sm text-brown">Opens WhatsApp with your answers filled in. You can edit the message before sending.</p>
            </div>
          </form>
        )}

        <aside aria-labelledby="how-title" className="lg:pt-2">
          <h2 id="how-title" className="text-3xl">
            How a custom order works
          </h2>
          <ol className="mt-6 space-y-6">
            {processSteps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-2">
                <span className="font-display text-2xl italic text-madder">{i + 1}</span>
                <div>
                  <h3 className="font-sans text-base font-medium">{s.title}</h3>
                  <p className="mt-1 text-walnut">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-t border-beige pt-6 text-walnut">
            Prefer to talk it through?{' '}
            <a
              href={buildWhatsAppUrl(`Hello ${siteConfig.designerName}! I'd like to discuss a custom design.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-charcoal"
            >
              Message on WhatsApp directly
            </a>
            .
          </p>
        </aside>
      </section>
    </>
  )
}

const CHEVRON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%232E2A27' stroke-width='1.5'/%3E%3C/svg%3E")`
