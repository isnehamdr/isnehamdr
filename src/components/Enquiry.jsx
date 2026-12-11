import React, { useRef, useState, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)



/* 👉 Replace with the real Able Travels details */
const WHATSAPP_NUMBER = '9779765045226' // country code + number, digits only
const PHONE_DISPLAY = '+977 9764596098'
const PHONE_HREF = '9779764596098'
const EMAIL = 'abletravels297@gmail.com'
const ADDRESS = 'Paknajol Marg, Thamel-16, kathmandu Nepal'

const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello! I would like to plan a trip with Able Travels.'
)}`

const destinations = [
  'Phewa Lake, Pokhara',
  'Everest Base Camp',
  'Chitwan National Park',
  'Annapurna Base Camp',
  'Boudhanath Stupa, Kathmandu',
  'Lumbini',
  'Rara Lake',
  'Not sure yet, help me choose',
]

/* 👉 Connect this to your backend / email service. Throw an error to show the failure message. */
const sendEnquiry = async (data) => {
  // Example:
  // const res = await fetch('/api/enquiry', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data),
  // })
  // if (!res.ok) throw new Error('Failed')
  console.log('Enquiry', data)
  await new Promise((r) => setTimeout(r, 800))
}

/* ---------- Small icons ---------- */
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'h-5 w-5',
}
const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
)
const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
)
const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

const MaskedWords = ({ text }) => {
  const words = text.split(' ')
  return words.map((word, i) => (
    <React.Fragment key={i}>
      <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em] align-bottom">
        <span data-word className="inline-block will-change-transform">
          {word}
        </span>
      </span>
      {i < words.length - 1 && ' '}
    </React.Fragment>
  ))
}

const inputBase =
  'w-full border border-neutral-300 bg-white px-4 py-3 font-serif text-base text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-[#04653b] focus:outline-none focus:ring-2 focus:ring-[#04653b]/25'

const Field = ({ label, id, error, children }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-base text-[#04653b]">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-1 font-serif text-sm text-red-600">
        {error}
      </p>
    )}
  </div>
)

const initialForm = {
  name: '',
  email: '',
  phone: '',
  destination: '',
  date: '',
  travelers: '2',
  message: '',
}

const Enquiry = () => {
  const sectionRef = useRef(null)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const today = new Date().toISOString().split('T')[0]

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    // Skipped entirely when the visitor prefers reduced motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      /* Scroll-in entrance: plays once, never reverses */
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
        .from('[data-contact]', { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.5')
        .from('[data-card]', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out' }, 0.25)

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => tl.play(),
      })
    })

    return () => mm.revert()
  }, [])

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name.'
    if (!form.email.trim()) er.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Please enter a valid email.'
    if (form.phone && !/^[+\d][\d\s\-()]{6,}$/.test(form.phone)) er.phone = 'Please enter a valid phone number.'
    if (!form.destination) er.destination = 'Please choose a destination.'
    return er
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0]
      sectionRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    try {
      await sendEnquiry(form)
      setStatus('sent')
      setForm(initialForm)
    } catch {
      setStatus('error')
    }
  }

  const ariaFor = (name) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="marcellus-regular relative w-full overflow-hidden bg-[#04653b] py-12 text-white sm:py-16 lg:py-24 "
    >
      {/* Background photo under a deep green wash */}
      <img
        src="/images/img15.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#04653b]/90" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-12 xl:gap-20 xl:px-16 2xl:max-w-[1600px]">
        {/* Left: heading + contact details */}
        <div>
          <h2 className="marcellus-regular text-[clamp(1.85rem,4.4vw,3.5rem)] leading-[1.1]">
            <MaskedWords text="Ready To Plan Your Nepal Trip?" />
          </h2>
          <p
            data-para
            className="mt-5 max-w-xl font-serif text-[15px] leading-relaxed text-white/90 sm:text-lg xl:text-xl xl:leading-[1.8]"
          >
            Tell us where you want to go and when. We will reply with a plan and a clear price, usually within one
            working day.
          </p>

          <ul className="mt-8 space-y-4 lg:mt-10">
            <li data-contact>
              <a
                href={PHONE_HREF}
                className="group inline-flex items-center gap-4 font-serif text-base sm:text-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-[#e58c0c]">
                  <PhoneIcon />
                </span>
                {PHONE_DISPLAY}
              </a>
            </li>
            <li data-contact>
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-4 font-serif text-base sm:text-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-[#e58c0c]">
                  <MailIcon />
                </span>
                {EMAIL}
              </a>
            </li>
            <li data-contact className="inline-flex items-center gap-4 font-serif text-base sm:text-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
                <PinIcon />
              </span>
              {ADDRESS}
            </li>
            <li data-contact className="pt-2">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="marcellus-regular inline-flex items-center gap-3 border border-white/70 px-6 py-2.5 text-base transition-colors hover:bg-white hover:text-[#04653b] lg:text-[18px]"
              >
                <img src="/images/whatsapp.png" alt="" aria-hidden="true" className="h-6 w-6" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        {/* Right: form card */}
        <div data-card className="bg-white p-5 text-neutral-900 shadow-2xl sm:p-8 xl:p-10">
          {status === 'sent' ? (
            <div role="status" aria-live="polite" className="py-10 text-center sm:py-16">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#04653b]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-8 w-8"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <h3 className="marcellus-regular mt-6 text-2xl text-[#04653b] sm:text-3xl">Thank you!</h3>
              <p className="mx-auto mt-3 max-w-sm font-serif text-base leading-relaxed text-neutral-600">
                We have received your enquiry and will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="marcellus-regular mt-8 cursor-pointer bg-[#e58c0c] px-8 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#c97b0a]"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3 className="marcellus-regular text-2xl text-[#04653b] sm:text-3xl">Send Us An Enquiry</h3>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Full Name" id="name" error={errors.name}>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Your name"
                    className={inputBase}
                    {...ariaFor('name')}
                  />
                </Field>

                <Field label="Email" id="email" error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                    className={inputBase}
                    {...ariaFor('email')}
                  />
                </Field>

                <Field label="Phone / WhatsApp" id="phone" error={errors.phone}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update}
                    placeholder="+977 98xxxxxxx"
                    className={inputBase}
                    {...ariaFor('phone')}
                  />
                </Field>

                <Field label="Destination" id="destination" error={errors.destination}>
                  <select
                    id="destination"
                    name="destination"
                    value={form.destination}
                    onChange={update}
                    className={`${inputBase} ${form.destination ? '' : 'text-neutral-400'}`}
                    {...ariaFor('destination')}
                  >
                    <option value="" disabled>
                      Choose a destination
                    </option>
                    {destinations.map((d) => (
                      <option key={d} value={d} className="text-neutral-900">
                        {d}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Travel Date" id="date" error={errors.date}>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={update}
                    className={inputBase}
                  />
                </Field>

                <Field label="Travelers" id="travelers" error={errors.travelers}>
                  <select
                    id="travelers"
                    name="travelers"
                    value={form.travelers}
                    onChange={update}
                    className={inputBase}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                    <option value="9+">9 or more</option>
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Message" id="message">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={update}
                      placeholder="Tell us about your plans, interests or any special requests"
                      className={`${inputBase} resize-y`}
                    />
                  </Field>
                </div>
              </div>

              {status === 'error' && (
                <p role="alert" className="mt-5 font-serif text-sm text-red-600">
                  Something went wrong and your enquiry was not sent. Please try again or message us on WhatsApp.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="marcellus-regular mt-6 inline-block w-full cursor-pointer bg-[#e58c0c] px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-[#c97b0a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e58c0c] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto lg:text-[18px]"
              >
                {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Enquiry