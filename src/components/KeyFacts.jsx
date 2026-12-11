import React, { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const facts = [
  { value: 5000, suffix: '+', label: 'Happy Travellers' },
  { value: 50, suffix: '+', label: 'Tour Packages' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
  { value: 10, suffix: '+', label: 'Years of Experience' },
]

/*
  Cell spacing per position, so it works in both layouts:
  - phones/tablets: 2 columns (left cells sit flush with the heading, right cells get space after the divider)
  - desktop (lg): 4 columns, first cell flush left, the rest padded around their divider
*/
const cellSpacing = (i) => {
  if (i === 0) return 'pl-0 pr-3 sm:pr-6 lg:pr-8 xl:pr-12'
  if (i % 2 === 0) return 'pl-0 pr-3 sm:pr-6 lg:pl-8 lg:pr-8 xl:pl-12 xl:pr-12'
  return 'pl-4 pr-0 sm:pl-6 sm:pr-6 lg:px-8 xl:px-12'
}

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

const KeyFacts = () => {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    // Skipped entirely when the visitor prefers reduced motion: the final numbers just show
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const counters = gsap.utils.toArray('[data-count]')
      counters.forEach((el) => {
        el.textContent = '0'
      })

      /* Scroll-in entrance: plays once, never reverses */
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
        .from('[data-fact]', { y: 40, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=0.5')
        .from(
          '[data-bar]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.9, stagger: 0.12, ease: 'power3.inOut' },
          '<0.1'
        )

      counters.forEach((el, i) => {
        const target = Number(el.dataset.count)
        const obj = { n: 0 }
        tl.to(
          obj,
          {
            n: target,
            duration: 2.2,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = Math.round(obj.n)
            },
            onComplete: () => {
              el.textContent = target
            },
          },
          0.9 + i * 0.12
        )
      })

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
      id="key-facts"
      className="marcellus-regular w-full overflow-hidden bg-[#04653b] py-14 text-white sm:pt-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:max-w-[1600px]">
        {/* Heading row */}
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 className="marcellus-regular text-[clamp(2.25rem,4.5vw,4.5rem)] leading-tight">
            <MaskedWords text="Our Key Facts" />
          </h2>
          <p
            data-para
            className="max-w-xl font-serif text-base leading-relaxed text-white/90 sm:text-xl lg:pb-3 xl:max-w-2xl xl:text-[22px] xl:leading-[1.8]"
          >
            Years of exploring Nepal with travelers from around the world, told in a few numbers.
          </p>
        </div>

        {/* Stats */}
        <dl className="mt-10 grid grid-cols-2 border-t border-white/25 sm:mt-12 lg:mt-16 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              data-fact
              className={`relative min-w-0 py-7 sm:py-12 lg:py-14 ${cellSpacing(i)}
                ${i % 2 === 1 ? 'border-l border-white/25' : ''}
                ${i > 1 ? 'border-t border-white/25 lg:border-t-0' : ''}
                ${i > 0 ? 'lg:border-l lg:border-white/25' : ''}`}
            >
              <span data-bar aria-hidden="true" className="mb-4 block h-[3px] w-10 bg-[#e58c0c] sm:mb-6 sm:w-14" />

              <div className="flex flex-col-reverse gap-3 sm:gap-5">
                <dt className="font-serif text-[15px] leading-snug text-white/90 sm:text-xl xl:text-2xl">
                  {f.label}
                </dt>
                <dd className="m-0 flex items-baseline leading-none">
                  <span className="sr-only">
                    {f.value}
                    {f.suffix}
                  </span>
                  {/* Number scales with the screen on phones (never wider than its cell), fixed from tablet up */}
                  <span aria-hidden="true" className="flex items-baseline whitespace-nowrap">
                    <span
                      data-count={f.value}
                      className="marcellus-regular text-3xl tabular-nums leading-none sm:text-5xl"
                    >
                      {f.value}
                    </span>
                    <span className="marcellus-regular ml-1 text-3xl leading-none text-[#e58c0c] sm:text-5xl">
                      {f.suffix}
                    </span>
                  </span>
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default KeyFacts