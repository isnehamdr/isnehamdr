// import React from 'react'

// const SunriseIcon = () => (
//   <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" className="h-6 w-6 sm:h-7 sm:w-7">
//     <path d="M10 18a6 6 0 0 1 12 0" />
//     <path d="M16 6v3M6.5 10l2 2M25.5 10l-2 2M4 18h2M26 18h2" />
//     <path d="M6 22h20M9 26h14" />
//   </svg>
// )

// const TrekIcon = () => (
//   <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7">
//     <path d="M3 25l8-13 5 7 3-4 10 10H3z" />
//     <path d="M9.5 15.5l1.5 1.5 2-2" />
//   </svg>
// )

// const HouseIcon = () => (
//   <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7">
//     <path d="M5 14L16 5l11 9v13H5V14z" />
//     <path d="M12 27v-8h3v8M17 19h3v3h-3zM12 14h3v3h-3zM17 14h3v3h-3z" />
//   </svg>
// )

// const features = [
//   { label: 'Himalayan Views', icon: <SunriseIcon /> },
//   { label: 'Trek & Hike', icon: <TrekIcon /> },
//   { label: 'Accommodation', icon: <HouseIcon /> },
// ]

// const Organizeyourtrip = () => {
//   return (
//     <section className="w-full overflow-hidden bg-[#04653b] py-12 text-white sm:py-16 lg:py-24 marcellus-regular ">
//       <div className="pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))]">
//         {/* Heading */}
//         <h2 className="pr-5 marcellus-regular text-[clamp(2.25rem,4.4vw,4.5rem)] leading-tight sm:pr-8 lg:pr-0">
//           We Organize Your Trip
//         </h2>

//         <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-stretch lg:gap-8 xl:gap-12">
//           {/* Text + button */}
//           <div className="flex flex-col items-start pr-5 sm:pr-8 lg:pr-0">
//             <p className="max-w-xl font-serif text-base leading-relaxed sm:text-lg xl:text-xl xl:leading-[1.85]">
//               Nepal is a Himalayan country in South Asia, home to eight of the world's ten highest peaks, including
//               Mount Everest. Known for its breathtaking mountain scenery, vibrant culture, and ancient temples, Nepal
//               is often referred to as the "Land of the Himalayas."
//             </p>

//             <a
//               href="#"
//               className="mt-8 inline-block bg-[#e58c0c] px-8 py-2.5 font-marcellus font-semibold text-base transition-colors hover:bg-[#c97b0a] lg:mt-auto lg:text-[18px]"
//             >
//               See Offer
//             </a>
//           </div>

//           {/* Image with slanted edge + blue stripe */}
//           <div className="relative h-[280px] sm:h-[340px] lg:h-auto lg:min-h-[280px] xl:min-h-[330px]">
//             {/* blue stripe */}
//             <div
//               className="absolute inset-0 bg-[#e58c0c]"
//               style={{ clipPath: 'polygon(11% 0, 14.5% 0, 3.5% 100%, 0 100%)' }}
//             />

//             {/* image */}
//             <div
//               className="absolute inset-0"
//               style={{ clipPath: 'polygon(14.5% 0, 100% 0, 100% 100%, 3.5% 100%)' }}
//             >
//               <img
//                 src="/images/img1.jpg"
//                 alt="Nepal lake and mountains"
//                 className="h-full w-full object-cover"
//               />
//               <div className="absolute inset-0 bg-black/10" />
//             </div>

//             {/* icons */}
//             <ul className="absolute inset-0 flex items-start justify-around gap-1 pl-[14%] pr-3 pt-[18%] sm:pr-6 lg:pt-[16%]">
//               {features.map((item) => (
//                 <li key={item.label} className="flex flex-col items-center text-center">
//                   <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-[2px] sm:h-16 sm:w-16 lg:h-[76px] lg:w-[76px]">
//                     {item.icon}
//                   </span>
//                   <span className="mt-1 font-serif text-[11px] leading-tight sm:mt-2 sm:text-sm lg:text-base">
//                     {item.label}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Organizeyourtrip

import React, { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Icons are split into parts (data-*) so each one can be animated separately on hover */

const SunriseIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" className="h-6 w-6 sm:h-7 sm:w-7">
    <g data-sun>
      <path d="M10 18a6 6 0 0 1 12 0" />
    </g>
    <path data-ray d="M16 6v3" />
    <path data-ray d="M6.5 10l2 2" />
    <path data-ray d="M25.5 10l-2 2" />
    <path data-ray d="M4 18h2" />
    <path data-ray d="M26 18h2" />
    <path d="M6 22h20M9 26h14" />
  </svg>
)

const TrekIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7">
    <path data-mount pathLength="1" d="M3 25l8-13 5 7 3-4 10 10H3z" />
    <path data-check pathLength="1" d="M9.5 15.5l1.5 1.5 2-2" />
  </svg>
)

const HouseIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7">
    <g data-house>
      <path d="M5 14L16 5l11 9v13H5V14z" />
      <path d="M12 27v-8h3v8" />
      <path data-window fill="white" fillOpacity="0" d="M17 19h3v3h-3z" />
      <path data-window fill="white" fillOpacity="0" d="M12 14h3v3h-3z" />
      <path data-window fill="white" fillOpacity="0" d="M17 14h3v3h-3z" />
    </g>
  </svg>
)

const features = [
  { id: 'sun', label: 'Himalayan Views', icon: <SunriseIcon />, hoverBg: 'group-hover:bg-[#e58c0c]/60' },
  { id: 'trek', label: 'Trek & Hike', icon: <TrekIcon />, hoverBg: 'group-hover:bg-white/35' },
  { id: 'house', label: 'Accommodation', icon: <HouseIcon />, hoverBg: 'group-hover:bg-amber-300/50' },
]

// Unique hover animation for each icon. Each returns { enter, leave }.
const hoverAnimations = {
  // Sunrise: the sun rises over the horizon, then the rays burst out one by one
  sun: (el) => {
    const q = gsap.utils.selector(el)
    const tl = gsap
      .timeline({ paused: true })
      .fromTo(q('[data-sun]'), { y: 4 }, { y: 0, duration: 0.6, ease: 'back.out(2)' })
      .fromTo(
        q('[data-ray]'),
        { opacity: 0, scale: 0.3, svgOrigin: '16 18' },
        { opacity: 1, scale: 1, svgOrigin: '16 18', duration: 0.4, stagger: 0.07, ease: 'back.out(3)' },
        0.15
      )
    return { enter: () => tl.restart(), leave: () => {} }
  },

  // Trek: the mountain outline draws itself, then the check mark is drawn
  trek: (el) => {
    const q = gsap.utils.selector(el)
    const tl = gsap
      .timeline({
        paused: true,
        onComplete: () =>
          gsap.set([q('[data-mount]'), q('[data-check]')], {
            clearProps: 'strokeDasharray,strokeDashoffset',
          }),
      })
      .fromTo(
        q('[data-mount]'),
        { strokeDasharray: '1 1', strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }
      )
      .fromTo(
        q('[data-check]'),
        { strokeDasharray: '1 1', strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' },
        '-=0.2'
      )
    return { enter: () => tl.restart(), leave: () => {} }
  },

  // House: it hops and settles with a bounce while the windows light up one by one
  house: (el) => {
    const q = gsap.utils.selector(el)
    const tl = gsap
      .timeline({ paused: true })
      .to(q('[data-house]'), { y: -3, duration: 0.2, ease: 'power2.out' })
      .to(q('[data-house]'), { y: 0, duration: 0.6, ease: 'bounce.out' })
      .fromTo(
        q('[data-window]'),
        { fillOpacity: 0 },
        { fillOpacity: 1, duration: 0.25, stagger: 0.12 },
        0.2
      )
    return {
      enter: () => tl.restart(),
      leave: () =>
        gsap.to(q('[data-window]'), { fillOpacity: 0, duration: 0.3, overwrite: 'auto' }),
    }
  },
}

// Splits text into words, each wrapped in a mask so it can slide up from below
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

const Organizeyourtrip = () => {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    // Skipped entirely when the visitor prefers reduced motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      /* ---------- Scroll-in entrance (replays every time) ---------- */
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
        .from('[data-btn]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('[data-img-wrap]', { xPercent: 12, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0.2)
        .from('[data-stripe]', { scaleY: 0, transformOrigin: 'top center', duration: 1, ease: 'power3.inOut' }, 0.2)
        .fromTo('[data-img]', { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'power2.out' }, 0.2)
        .from(
          '[data-icon]',
          { y: 30, scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(1.7)' },
          '-=0.8'
        )

      const play = () => tl.restart()
      const reset = () => tl.pause(0)

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        end: 'bottom top',
        onEnter: play,
        onEnterBack: play,
        onLeave: reset,
        onLeaveBack: reset,
      })

      /* ---------- Unique hover animation per icon ---------- */
      const cleanups = []
      gsap.utils.toArray('[data-icon]').forEach((el) => {
        const factory = hoverAnimations[el.dataset.id]
        if (!factory) return
        const { enter, leave } = factory(el)

        el.addEventListener('pointerenter', enter)
        el.addEventListener('pointerleave', leave)
        el.addEventListener('focusin', enter)
        el.addEventListener('focusout', leave)

        cleanups.push(() => {
          el.removeEventListener('pointerenter', enter)
          el.removeEventListener('pointerleave', leave)
          el.removeEventListener('focusin', enter)
          el.removeEventListener('focusout', leave)
        })
      })

      return () => cleanups.forEach((fn) => fn())
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="marcellus-regular w-full overflow-hidden bg-[#04653b] py-12 text-white sm:py-16 lg:py-24 2xl:py-28"
    >
      <div className="pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))]">
        {/* Heading */}
        <h2 className="marcellus-regular pr-5 text-[clamp(2rem,4.4vw,4.5rem)] leading-tight sm:pr-8 lg:pr-0">
          <MaskedWords text="We Organize Your Trip" />
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-stretch lg:gap-8 xl:gap-12">
          {/* Text + button */}
          <div className="flex flex-col items-start pr-5 sm:pr-8 lg:pr-0">
            <p
              data-para
              className="max-w-xl font-serif text-[15px] leading-relaxed sm:max-w-2xl sm:text-lg xl:text-xl xl:leading-[1.85] 2xl:max-w-2xl 2xl:text-[22px]"
            >
              Nepal is a Himalayan country in South Asia, home to eight of the world's ten highest peaks, including
              Mount Everest. Known for its breathtaking mountain scenery, vibrant culture, and ancient temples, Nepal
              is often referred to as the "Land of the Himalayas."
            </p>

            <a
              href="#"
              data-btn
              className="marcellus-regular mt-8 inline-block bg-[#e58c0c] px-8 py-2.5 text-base font-semibold transition-colors hover:bg-[#c97b0a] lg:mt-auto lg:text-[18px]"
            >
              See Offer
            </a>
          </div>

          {/* Image with slanted edge + orange stripe */}
          <div
            data-img-wrap
            className="relative h-[260px] sm:h-[340px] md:h-[420px] lg:h-auto lg:min-h-[300px] xl:min-h-[340px] 2xl:min-h-[400px]"
          >
            {/* orange stripe */}
            <div
              data-stripe
              className="absolute inset-0 bg-[#e58c0c]"
              style={{ clipPath: 'polygon(11% 0, 14.5% 0, 3.5% 100%, 0 100%)' }}
            />

            {/* image */}
            <div
              className="absolute inset-0"
              style={{ clipPath: 'polygon(14.5% 0, 100% 0, 100% 100%, 3.5% 100%)' }}
            >
              <img
                data-img
                src="/images/img1.jpg"
                alt="Nepal lake and mountains"
                className="h-full w-full object-cover will-change-transform"
              />
              <div className="absolute inset-0 bg-black/10" />
            </div>

            {/* icons */}
            <ul className="absolute inset-0 flex items-start justify-around gap-1 pl-[14%] pr-3 pt-[18%] sm:pr-6 lg:pt-[16%]">
              {features.map((item) => (
                <li
                  key={item.id}
                  data-icon
                  data-id={item.id}
                  tabIndex={0}
                  className="group flex cursor-pointer flex-col items-center rounded-lg text-center outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-[2px] transition-all duration-300 group-hover:scale-110 sm:h-16 sm:w-16 lg:h-[76px] lg:w-[76px] ${item.hoverBg}`}
                  >
                    {item.icon}
                  </span>
                  <span className="mt-1 font-serif text-[11px] leading-tight sm:mt-2 sm:text-sm lg:text-base">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Organizeyourtrip