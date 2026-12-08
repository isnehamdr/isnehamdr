// import React, { useRef, useState, useEffect } from 'react'

// const places = [
//   { title: 'Phewa Lake', location: 'Pokhara, Gandaki Province, Nepal.', image: '/images/img11.jpg' },
//   { title: 'Boudhanath Stupa', location: 'Kathmandu, Bagmati Province, Nepal.', image: '/images/img12.jpg' },
//   { title: 'Annapurna Base Camp', location: 'Kaski, Gandaki Province, Nepal.', image: '/images/img13.jpg' },
//   { title: 'Lumbini', location: 'Rupandehi, Lumbini Province, Nepal.', image: '/images/img14.jpg' },
//   { title: 'Rara Lake', location: 'Mugu, Karnali Province, Nepal.', image: '/images/img15.jpg' },
// ]

// // left edge lines up with the other sections; the right side bleeds to the screen edge
// const leftPad = 'pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))]'
// const leftScrollPad = 'scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-[max(3rem,calc((100vw-1400px)/2+3rem))]'

// const ArrowIcon = ({ dir }) => (
//   <svg
//     viewBox="0 0 16 16"
//     fill="none"
//     stroke="white"
//     strokeWidth="1.6"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     className={`h-4 w-4 ${dir === 'left' ? 'rotate-180' : ''}`}
//   >
//     <path d="M2 8h11M9 4l4 4-4 4" />
//   </svg>
// )

// const Gallery = () => {
//   const scroller = useRef(null)
//   const [atStart, setAtStart] = useState(true)
//   const [atEnd, setAtEnd] = useState(false)

//   const update = () => {
//     const el = scroller.current
//     if (!el) return
//     setAtStart(el.scrollLeft <= 4)
//     setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
//   }

//   useEffect(() => {
//     update()
//     window.addEventListener('resize', update)
//     return () => window.removeEventListener('resize', update)
//   }, [])

//   const scrollByCard = (direction) => {
//     const el = scroller.current
//     if (!el || !el.firstElementChild) return
//     const card = el.firstElementChild
//     const gap = parseFloat(getComputedStyle(el).columnGap) || 0
//     el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' })
//   }

//   return (
//     <section className="w-full marcellus-regular overflow-hidden bg-[#04653b] py-12 text-white sm:py-16 lg:py-20">
//       {/* Header */}
//       <div className={`flex items-end justify-between gap-4 pr-5 sm:pr-8 lg:pr-12 xl:pr-[max(4rem,calc((100vw-1400px)/2+4rem))] ${leftPad}`}>
//         <h2 className="font-marcellus text-[clamp(1.875rem,3.4vw,3.25rem)] leading-tight">
//           Peace in The Beauty of
//           <br className="hidden sm:block" /> Nepal
//         </h2>

//         <div className="flex shrink-0 gap-3 pb-1">
//           <button
//             onClick={() => scrollByCard(-1)}
//             disabled={atStart}
//             aria-label="Previous"
//             className={`flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 cursor-pointer ${
//               atStart ? 'cursor-default bg-[#04653b]/70 opacity-60' : 'bg-[#e58c0c] hover:bg-[#c97b0a]'
//             }`}
//           >
//             <ArrowIcon dir="left" />
//           </button>
//           <button
//             onClick={() => scrollByCard(1)}
//             disabled={atEnd}
//             aria-label="Next"
//             className={`flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 cursor-pointer ${
//               atEnd ? 'cursor-default bg-[#04653b]/70 opacity-60' : 'bg-[#e58c0c] hover:bg-[##c97b0a]'
//             }`}
//           >
//             <ArrowIcon dir="right" />
//           </button>
//         </div>
//       </div>

//       {/* Slider */}
//       <div
//         ref={scroller}
//         onScroll={update}
//         className={`mt-8 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto pr-5 pb-2 sm:gap-6 lg:mt-10 lg:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${leftPad} ${leftScrollPad}`}
//       >
//         {places.map((place, i) => (
//           <article
//             key={place.title}
//             className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[38%] lg:w-[32%] xl:w-[30%]"
//           >
//             <img
//               src={place.image}
//               alt={place.title}
//               className={`w-full object-cover ${
//                 i % 2 === 0
//                   ? 'h-[260px] sm:h-[300px] lg:h-[380px] xl:h-[430px]'
//                   : 'h-[200px] sm:h-[230px] lg:h-[290px] xl:h-[330px]'
//               }`}
//             />
//             <div className="mt-3 flex items-start justify-between gap-3">
//               <h3 className="font-serif text-base font-bold sm:text-lg lg:text-xl">{place.title}</h3>
//               <p className="max-w-[48%] text-right font-serif text-xs leading-snug text-gray-400 sm:text-sm">
//                 {place.location}
//               </p>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default Gallery

// import React, { useRef, useState, useEffect, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const places = [
//   { title: 'Phewa Lake', location: 'Pokhara, Gandaki Province, Nepal.', image: '/images/img11.jpg' },
//   { title: 'Boudhanath Stupa', location: 'Kathmandu, Bagmati Province, Nepal.', image: '/images/img12.jpg' },
//   { title: 'Annapurna Base Camp', location: 'Kaski, Gandaki Province, Nepal.', image: '/images/img13.jpg' },
//   { title: 'Lumbini', location: 'Rupandehi, Lumbini Province, Nepal.', image: '/images/img14.jpg' },
//   { title: 'Rara Lake', location: 'Mugu, Karnali Province, Nepal.', image: '/images/img15.jpg' },
// ]

// // left edge lines up with the other sections; the right side bleeds to the screen edge
// const leftPad = 'pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))]'
// const leftScrollPad = 'scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-[max(3rem,calc((100vw-1400px)/2+3rem))]'

// const ArrowIcon = ({ dir }) => (
//   <svg
//     viewBox="0 0 16 16"
//     fill="none"
//     stroke="white"
//     strokeWidth="1.6"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     className={`h-4 w-4 ${dir === 'left' ? 'rotate-180' : ''}`}
//   >
//     <path d="M2 8h11M9 4l4 4-4 4" />
//   </svg>
// )

// // Splits text into words, each wrapped in a mask so it can slide up from below
// const MaskedWords = ({ text }) => {
//   const words = text.split(' ')
//   return words.map((word, i) => (
//     <React.Fragment key={i}>
//       <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em] align-bottom">
//         <span data-word className="inline-block will-change-transform">
//           {word}
//         </span>
//       </span>
//       {i < words.length - 1 && ' '}
//     </React.Fragment>
//   ))
// }

// const Gallery = () => {
//   const sectionRef = useRef(null)
//   const scroller = useRef(null)
//   const [atStart, setAtStart] = useState(true)
//   const [atEnd, setAtEnd] = useState(false)
//   const [progress, setProgress] = useState(0)

//   const update = () => {
//     const el = scroller.current
//     if (!el) return
//     const max = el.scrollWidth - el.clientWidth
//     setAtStart(el.scrollLeft <= 4)
//     setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
//     setProgress(max <= 0 ? 1 : Math.min(Math.max(el.scrollLeft / max, 0), 1))
//   }

//   useEffect(() => {
//     update()
//     window.addEventListener('resize', update)
//     return () => window.removeEventListener('resize', update)
//   }, [])

//   /* ---------- Scroll-in entrance (replays every time) ---------- */
//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia(sectionRef)

//     // Skipped entirely when the visitor prefers reduced motion
//     mm.add('(prefers-reduced-motion: no-preference)', () => {
//       const tl = gsap
//         .timeline({ paused: true, defaults: { ease: 'power4.out' } })
//         .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
//         .from('[data-arrows]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.6')
//         .from('[data-card]', { x: 140, opacity: 0, duration: 1, stagger: 0.12 }, 0.3)
//         .fromTo(
//           '[data-img-mask]',
//           { clipPath: 'inset(0% 0% 100% 0%)' },
//           { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, stagger: 0.12, ease: 'power3.inOut' },
//           0.4
//         )
//         .fromTo(
//           '[data-img]',
//           { scale: 1.3 },
//           { scale: 1, duration: 1.4, stagger: 0.12, ease: 'power2.out' },
//           0.4
//         )
//         .from('[data-caption]', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, 0.9)
//         .from(
//           '[data-progress]',
//           { scaleX: 0, transformOrigin: 'left center', duration: 1, ease: 'power3.inOut' },
//           0.6
//         )

//       ScrollTrigger.create({
//         trigger: sectionRef.current,
//         start: 'top 75%',
//         end: 'bottom top',
//         onEnter: () => tl.restart(),
//         onEnterBack: () => tl.restart(),
//         onLeave: () => tl.pause(0),
//         onLeaveBack: () => tl.pause(0),
//       })
//     })

//     return () => mm.revert()
//   }, [])

//   const scrollByCard = (direction) => {
//     const el = scroller.current
//     if (!el || !el.firstElementChild) return
//     const card = el.firstElementChild
//     const gap = parseFloat(getComputedStyle(el).columnGap) || 0
//     el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' })
//   }

//   return (
//     <section
//       ref={sectionRef}
//       className="marcellus-regular w-full overflow-hidden bg-[#04653b] py-12 text-white sm:py-16 lg:py-20 2xl:py-24"
//     >
//       {/* Header */}
//       <div
//         className={`flex items-end justify-between gap-4 pr-5 sm:pr-8 lg:pr-12 xl:pr-[max(4rem,calc((100vw-1400px)/2+4rem))] ${leftPad}`}
//       >
//         <h2 className="marcellus-regular text-[clamp(1.75rem,3.4vw,3.25rem)] leading-tight">
//           <MaskedWords text="Peace in The Beauty of" />
//           <br className="hidden sm:block" /> <MaskedWords text="Nepal" />
//         </h2>

//         {/* Wrapper is animated by GSAP so it can't fight the buttons' own opacity classes */}
//         <div data-arrows className="flex shrink-0 gap-3 pb-1">
//           <button
//             onClick={() => scrollByCard(-1)}
//             disabled={atStart}
//             aria-label="Previous"
//             className={`flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 ${
//               atStart
//                 ? 'cursor-default bg-white/15 opacity-60'
//                 : 'cursor-pointer bg-[#e58c0c] hover:bg-[#c97b0a]'
//             }`}
//           >
//             <ArrowIcon dir="left" />
//           </button>
//           <button
//             onClick={() => scrollByCard(1)}
//             disabled={atEnd}
//             aria-label="Next"
//             className={`flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 ${
//               atEnd
//                 ? 'cursor-default bg-white/15 opacity-60'
//                 : 'cursor-pointer bg-[#e58c0c] hover:bg-[#c97b0a]'
//             }`}
//           >
//             <ArrowIcon dir="right" />
//           </button>
//         </div>
//       </div>

//       {/* Slider */}
//       <div
//         ref={scroller}
//         onScroll={update}
//         tabIndex={0}
//         aria-label="Nepal destinations gallery"
//         className={`mt-8 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto pb-2 pr-5 outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:gap-6 lg:mt-10 lg:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${leftPad} ${leftScrollPad}`}
//       >
//         {places.map((place, i) => (
//           <article
//             key={place.title}
//             data-card
//             className="group w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[38%] lg:w-[32%] xl:w-[30%] 2xl:w-[26%]"
//           >
//             {/* GSAP: mask (clip-path reveal) > data-img (scale) > img (Tailwind hover zoom) */}
//             <div data-img-mask className="overflow-hidden">
//               <div data-img className="will-change-transform">
//                 <img
//                   src={place.image}
//                   alt={place.title}
//                   loading="lazy"
//                   className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${
//                     i % 2 === 0
//                       ? 'h-[260px] sm:h-[300px] lg:h-[380px] xl:h-[430px] 2xl:h-[500px]'
//                       : 'h-[200px] sm:h-[230px] lg:h-[290px] xl:h-[330px] 2xl:h-[390px]'
//                   }`}
//                 />
//               </div>
//             </div>

//             <div data-caption className="mt-3 flex items-start justify-between gap-3">
//               <h3 className="font-serif text-base font-bold sm:text-lg lg:text-xl">{place.title}</h3>
//               <p className="max-w-[48%] text-right font-serif text-xs leading-snug text-gray-300 sm:text-sm">
//                 {place.location}
//               </p>
//             </div>
//           </article>
//         ))}
//       </div>

//       {/* Scroll progress */}
//       <div className={`mt-6 pr-5 sm:pr-8 lg:mt-8 lg:pr-12 ${leftPad}`}>
//         <div data-progress className="h-[2px] w-full bg-white/20 sm:max-w-xs lg:max-w-sm">
//           <div
//             className="h-full bg-[#e58c0c] transition-[width] duration-150"
//             style={{ width: `${12 + progress * 88}%` }}
//           />
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Gallery




import React, { useRef, useState, useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const places = [
  { title: 'Phewa Lake', location: 'Pokhara, Gandaki Province, Nepal.', image: '/images/img11.jpg' },
  { title: 'Boudhanath Stupa', location: 'Kathmandu, Bagmati Province, Nepal.', image: '/images/img12.jpg' },
  { title: 'Annapurna Base Camp', location: 'Kaski, Gandaki Province, Nepal.', image: '/images/img13.jpg' },
  { title: 'Lumbini', location: 'Rupandehi, Lumbini Province, Nepal.', image: '/images/img14.jpg' },
  { title: 'Rara Lake', location: 'Mugu, Karnali Province, Nepal.', image: '/images/img15.jpg' },
]

// left edge lines up with the other sections; the right side bleeds to the screen edge
const leftPad = 'pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))]'
const leftScrollPad = 'scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-[max(3rem,calc((100vw-1400px)/2+3rem))]'

const ArrowIcon = ({ dir }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="white"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`h-4 w-4 ${dir === 'left' ? 'rotate-180' : ''}`}
  >
    <path d="M2 8h11M9 4l4 4-4 4" />
  </svg>
)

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

const Gallery = () => {
  const sectionRef = useRef(null)
  const scroller = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const [progress, setProgress] = useState(0)

  const update = () => {
    const el = scroller.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
    setProgress(max <= 0 ? 1 : Math.min(Math.max(el.scrollLeft / max, 0), 1))
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  /* ---------- Scroll-in entrance (plays once, never reverses) ---------- */
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    // Skipped entirely when the visitor prefers reduced motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scrollerEl = scroller.current

      const tl = gsap
        .timeline({
          paused: true,
          defaults: { ease: 'power4.out' },
          // Snap is switched off while cards move, then handed back to the CSS classes
          onStart: () => {
            if (scrollerEl) scrollerEl.style.scrollSnapType = 'none'
          },
          onComplete: () => {
            if (scrollerEl) scrollerEl.style.scrollSnapType = ''
            update()
          },
        })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-arrows]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.6')
        // Vertical movement only, so the slider's scroll width never changes mid-animation
        .from('[data-card]', { y: 60, opacity: 0, duration: 1, stagger: 0.12 }, 0.3)
        .fromTo(
          '[data-img-mask]',
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, stagger: 0.12, ease: 'power3.inOut' },
          0.3
        )
        .fromTo(
          '[data-img]',
          { scale: 1.3 },
          { scale: 1, duration: 1.4, stagger: 0.12, ease: 'power2.out', force3D: true },
          0.3
        )
        .from('[data-caption]', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, 0.9)
        .from(
          '[data-progress]',
          { scaleX: 0, transformOrigin: 'left center', duration: 1, ease: 'power3.inOut' },
          0.6
        )

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => tl.play(),
      })
    })

    return () => mm.revert()
  }, [])

  const scrollByCard = (direction) => {
    const el = scroller.current
    if (!el || !el.firstElementChild) return
    const card = el.firstElementChild
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="marcellus-regular w-full overflow-hidden bg-[#04653b] py-12 text-white sm:py-16 lg:py-20 2xl:py-24"
    >
      {/* Header */}
      <div
        className={`flex items-end justify-between gap-4 pr-5 sm:pr-8 lg:pr-12 xl:pr-[max(4rem,calc((100vw-1400px)/2+4rem))] ${leftPad}`}
      >
        <h2 className="marcellus-regular text-[clamp(1.75rem,3.4vw,3.25rem)] leading-tight">
          <MaskedWords text="Peace in The Beauty of" />
          <br className="hidden sm:block" /> <MaskedWords text="Nepal" />
        </h2>

        {/* Wrapper is animated by GSAP so it can't fight the buttons' own opacity classes */}
        <div data-arrows className="flex shrink-0 gap-3 pb-1">
          <button
            onClick={() => scrollByCard(-1)}
            disabled={atStart}
            aria-label="Previous"
            className={`flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 ${
              atStart
                ? 'cursor-default bg-white/15 opacity-60'
                : 'cursor-pointer bg-[#e58c0c] hover:bg-[#c97b0a]'
            }`}
          >
            <ArrowIcon dir="left" />
          </button>
          <button
            onClick={() => scrollByCard(1)}
            disabled={atEnd}
            aria-label="Next"
            className={`flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 ${
              atEnd
                ? 'cursor-default bg-white/15 opacity-60'
                : 'cursor-pointer bg-[#e58c0c] hover:bg-[#c97b0a]'
            }`}
          >
            <ArrowIcon dir="right" />
          </button>
        </div>
      </div>

      {/* Slider */}
      <div
        ref={scroller}
        onScroll={update}
        tabIndex={0}
        aria-label="Nepal destinations gallery"
        className={`mt-8 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto pb-2 pr-5 outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:gap-6 lg:mt-10 lg:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${leftPad} ${leftScrollPad}`}
      >
        {places.map((place, i) => (
          <article
            key={place.title}
            data-card
            className="group w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[38%] lg:w-[32%] xl:w-[30%] 2xl:w-[26%]"
          >
            {/* GSAP: mask (clip-path reveal) > data-img (scale) > img (Tailwind hover zoom) */}
            <div data-img-mask className="overflow-hidden">
              <div data-img className="will-change-transform">
                <img
                  src={place.image}
                  alt={place.title}
                  // First images load right away so they don't pop in mid-animation
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  onLoad={() => ScrollTrigger.refresh()}
                  className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${
                    i % 2 === 0
                      ? 'h-[260px] sm:h-[300px] lg:h-[380px] xl:h-[430px] 2xl:h-[500px]'
                      : 'h-[200px] sm:h-[230px] lg:h-[290px] xl:h-[330px] 2xl:h-[390px]'
                  }`}
                />
              </div>
            </div>

            <div data-caption className="mt-3 flex items-start justify-between gap-3">
              <h3 className="font-serif text-base font-bold sm:text-lg lg:text-xl">{place.title}</h3>
              <p className="max-w-[48%] text-right font-serif text-xs leading-snug text-gray-300 sm:text-sm">
                {place.location}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Scroll progress */}
      <div className={`mt-6 pr-5 sm:pr-8 lg:mt-8 lg:pr-12 ${leftPad}`}>
        <div data-progress className="h-[2px] w-full bg-white/20 sm:max-w-xs lg:max-w-sm">
          <div
            className="h-full bg-[#e58c0c] transition-[width] duration-150"
            style={{ width: `${12 + progress * 88}%` }}
          />
        </div>
      </div>
    </section>
  )
}

export default Gallery