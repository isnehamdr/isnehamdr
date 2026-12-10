import React, { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ---------- Icons (white strokes, sit inside the green circle) ---------- */

const iconProps = {
  viewBox: '0 0 32 32',
  fill: 'none',
  stroke: 'white',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'h-6 w-6 sm:h-7 sm:w-7',
}

const GuideIcon = () => (
  <svg {...iconProps}>
    <circle cx="16" cy="11" r="5" />
    <path d="M6 27c0-5.5 4.5-9 10-9s10 3.5 10 9" />
    <path d="M13.5 11l1.8 1.8 3.2-3.6" />
  </svg>
)

const RouteIcon = () => (
  <svg {...iconProps}>
    <circle cx="8" cy="24" r="2.5" />
    <path d="M16 6a5 5 0 0 1 5 5c0 4-5 9-5 9s-5-5-5-9a5 5 0 0 1 5-5z" />
    <circle cx="16" cy="11" r="1.6" />
    <path d="M10.5 24h9a3.5 3.5 0 0 0 0-7h-1" />
  </svg>
)

const PriceIcon = () => (
  <svg {...iconProps}>
    <path d="M4 16.5V5h11.5L28 17.5 17.5 28 4 16.5z" />
    <circle cx="10" cy="11" r="1.6" />
    <path d="M14.5 21l5-5" />
  </svg>
)

const StayIcon = () => (
  <svg {...iconProps}>
    <path d="M5 14L16 5l11 9v13H5V14z" />
    <path d="M13 27v-7h6v7" />
    <path d="M16 11v3" />
  </svg>
)

const ShieldIcon = () => (
  <svg {...iconProps}>
    <path d="M16 4l10 4v7c0 6.5-4.2 10.8-10 13C10.2 25.8 6 21.5 6 15V8l10-4z" />
    <path d="M11.5 16l3.2 3.2L21 12.8" />
  </svg>
)

const SupportIcon = () => (
  <svg {...iconProps}>
    <path d="M5 17v-3a11 11 0 0 1 22 0v3" />
    <rect x="3.5" y="16" width="5" height="8" rx="2" />
    <rect x="23.5" y="16" width="5" height="8" rx="2" />
    <path d="M26 24c0 2.5-3 4-7 4" />
  </svg>
)

const reasons = [
  {
    title: 'Local Expert Guides',
    text: 'Nepali guides who grew up here and know the trails, villages and stories first-hand.',
    icon: <GuideIcon />,
  },
  {
    title: 'Tailor-Made Trips',
    text: 'Your pace, your budget, your interests. Every itinerary is shaped around you.',
    icon: <RouteIcon />,
  },
  {
    title: 'Honest Pricing',
    text: 'Clear costs upfront, with no hidden fees turning up at the end of your trip.',
    icon: <PriceIcon />,
  },
  {
    title: 'Handpicked Stays',
    text: 'Homestays, lodges and hotels we know and trust, from village homes to lakeside rooms.',
    icon: <StayIcon />,
  },
  {
    title: 'Safe & Responsible',
    text: 'Safety-first planning that respects local communities and the mountains you came to see.',
    icon: <ShieldIcon />,
  },
  {
    title: 'Support On The Way',
    text: 'Reach us on WhatsApp before, during and after your trip. A real person replies.',
    icon: <SupportIcon />,
  },
]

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

const WhyChooseUs = () => {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    // Skipped entirely when the visitor prefers reduced motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      /* Scroll-in entrance: plays once, never reverses */
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
        .from('[data-reason]', { y: 28, opacity: 0, duration: 0.8, stagger: 0.1 }, '-=0.5')
        .from('[data-btn]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.4')
        .from('[data-img-wrap]', { xPercent: -12, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.2)
        .from(
          '[data-stripe]',
          { scaleY: 0, transformOrigin: 'top center', duration: 1, ease: 'power3.inOut' },
          0.2
        )
        .fromTo('[data-img]', { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'power2.out' }, 0.2)

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => tl.play(),
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="marcellus-regular w-full overflow-hidden bg-white py-12 text-neutral-900 sm:py-16 lg:py-24 "
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-stretch lg:gap-12 xl:gap-16 lg:pr-[max(3rem,calc((100vw-1400px)/2+3rem))]">
        {/* Image with slanted edge + orange stripe (mirror of "We Organize Your Trip") */}
        <div
          data-img-wrap
          className="relative h-[280px] sm:h-[380px] md:h-[460px] lg:h-auto lg:min-h-[560px] 2xl:min-h-[640px]"
        >
          <div
            data-stripe
            className="absolute inset-0 bg-[#e58c0c]"
            style={{ clipPath: 'polygon(85.5% 0, 89% 0, 100% 100%, 96.5% 100%)' }}
          />
          <div
            className="absolute inset-0"
            style={{ clipPath: 'polygon(0 0, 85.5% 0, 96.5% 100%, 0 100%)' }}
          >
            <img
              data-img
              src="/images/img13.jpg"
              alt="Travellers enjoying the Nepal mountains"
              className="h-full w-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col items-start px-5 sm:px-8 lg:px-0">
          <h2 className="marcellus-regular text-[clamp(1.85rem,4.4vw,3.5rem)] leading-[1.1] text-[#04653b]">
            <MaskedWords text="Why Choose Able Travels" />
          </h2>

          <p
            data-para
            className="mt-5 max-w-xl font-serif text-[15px] leading-relaxed text-neutral-700 sm:text-lg xl:max-w-2xl xl:text-xl xl:leading-[1.8]"
          >
            We plan every journey the way we would plan it for family: with local knowledge, honest advice and
            room to enjoy Nepal at your own pace.
          </p>

          <ul className="mt-10 grid w-full grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-12 xl:gap-x-14 xl:gap-y-10">
            {reasons.map((item) => (
              <li key={item.title} data-reason className="group flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#04653b] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#e58c0c] sm:h-14 sm:w-14">
                  {item.icon}
                </span>
                <div>
                  <h3 className="marcellus-regular text-xl text-[#04653b] sm:text-[22px]">{item.title}</h3>
                  <p className="mt-1 font-serif text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href="#"
            data-btn
            className="marcellus-regular mt-10 inline-block bg-[#e58c0c] px-8 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#c97b0a] lg:mt-12 lg:text-[18px]"
          >
            Plan Your Trip
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs