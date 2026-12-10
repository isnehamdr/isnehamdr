

// import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const slides = [
//   {
//     image: '/images/img7.jpeg',
//     alt: 'Himalayan lodge',
//     title: 'Operated by local families',
//     text: 'Staying in Nepali accommodation that is owned and operated by local families provides a unique cultural experience at an affordable price. It really is the best way to enjoy Nepal.',
//   },
//   {
//     image: '/images/img5.jpg',
//     alt: 'Traditional Nepali architecture',
//     title: 'Rooted in tradition',
//     text: 'Wake up in timeless stone and timber homes, share home-cooked dal bhat with your hosts, and experience village life the way it has been lived for generations.',
//   },
//   {
//     image: '/images/img6.avif',
//     alt: 'Nepali prayer flags and traditional carvings',
//     title: 'Warm Himalayan hospitality',
//     text: 'From teahouses on the trail to family homestays in the valleys, every stay supports local communities and brings you closer to the heart of Nepal.',
//   },
//   {
//     image: '/images/img8.jpg',
//     alt: 'Nepali prayer flags and traditional carvings',
//     title: 'Warm Himalayan hospitality',
//     text: 'From teahouses on the trail to family homestays in the valleys, every stay supports local communities and brings you closer to the heart of Nepal.',
//   },
//   {
//     image: '/images/img9.jpg',
//     alt: 'Nepali prayer flags and traditional carvings',
//     title: 'Warm Himalayan hospitality',
//     text: 'From teahouses on the trail to family homestays in the valleys, every stay supports local communities and brings you closer to the heart of Nepal.',
//   },
//   {
//     image: '/images/img10.jpg',
//     alt: 'Nepali prayer flags and traditional carvings',
//     title: 'Warm Himalayan hospitality',
//     text: 'From teahouses on the trail to family homestays in the valleys, every stay supports local communities and brings you closer to the heart of Nepal.',
//   },
// ]

// const INTERVAL = 5000

// const prefersReducedMotion = () =>
//   typeof window !== 'undefined' &&
//   window.matchMedia('(prefers-reduced-motion: reduce)').matches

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

// // Title, text and button of the active slide rise in one after another
// const animateSlideText = (root, index) => {
//   if (!root) return
//   const els = root.querySelectorAll(`[data-slide="${index}"] [data-anim]`)
//   gsap.fromTo(
//     els,
//     { y: 30, opacity: 0 },
//     { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2, overwrite: true }
//   )
// }

// const Accommodation = () => {
//   const [current, setCurrent] = useState(0)
//   const total = slides.length

//   const sectionRef = useRef(null)
//   const barRef = useRef(null)
//   const progressRef = useRef(null)
//   const currentRef = useRef(0)
//   const firstRender = useRef(true)
//   const touchStartX = useRef(null)
//   // Auto-slide is held while hovering/touching, or while the section is off screen
//   const hold = useRef({ hover: false, view: false })

//   currentRef.current = current

//   const prev = (current - 1 + total) % total
//   const next = (current + 1) % total

//   const applyHold = () => {
//     progressRef.current?.paused(hold.current.hover || !hold.current.view)
//   }

//   const goTo = (i) => setCurrent((i + total) % total)

//   /* ---------- Scroll-in entrance (plays once, never reverses) ---------- */
//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia(sectionRef)

//     mm.add('(prefers-reduced-motion: no-preference)', () => {
//       const tl = gsap
//         .timeline({ paused: true, defaults: { ease: 'power4.out' } })
//         .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
//         .from('[data-btn]', { x: 40, opacity: 0, duration: 0.8 }, '-=0.6')
//         .fromTo(
//           '[data-center]',
//           { clipPath: 'inset(0% 0% 100% 0%)' },
//           { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' },
//           0.3
//         )
//         .fromTo(
//           '[data-side-left]',
//           { clipPath: 'inset(0% 100% 0% 0%)' },
//           { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' },
//           0.5
//         )
//         .fromTo(
//           '[data-side-right]',
//           { clipPath: 'inset(0% 0% 0% 100%)' },
//           { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' },
//           0.5
//         )
//         .from('[data-dots]', { y: 16, opacity: 0, duration: 0.6 }, '-=0.5')
//         .add(() => animateSlideText(sectionRef.current, currentRef.current), '-=0.5')

//       // Entrance: plays a single time the first time the section comes into view
//       ScrollTrigger.create({
//         trigger: sectionRef.current,
//         start: 'top 75%',
//         once: true,
//         onEnter: () => tl.play(),
//       })

//       // Not an animation: only tracks visibility so the auto-slide pauses off screen
//       ScrollTrigger.create({
//         trigger: sectionRef.current,
//         start: 'top 75%',
//         end: 'bottom top',
//         onToggle: (self) => {
//           hold.current.view = self.isActive
//           applyHold()
//         },
//       })
//     })

//     return () => mm.revert()
//   }, [])

//   /* ---------- Auto-slide driven by the progress bar ---------- */
//   useEffect(() => {
//     if (prefersReducedMotion()) return

//     const tween = gsap.fromTo(
//       barRef.current,
//       { scaleX: 0 },
//       {
//         scaleX: 1,
//         duration: INTERVAL / 1000,
//         ease: 'none',
//         onComplete: () => setCurrent((c) => (c + 1) % total),
//       }
//     )
//     progressRef.current = tween
//     applyHold()

//     return () => tween.kill()
//   }, [current, total])

//   /* ---------- Text animation on every slide change ---------- */
//   useEffect(() => {
//     if (firstRender.current) {
//       firstRender.current = false
//       return
//     }
//     if (prefersReducedMotion()) return
//     animateSlideText(sectionRef.current, current)
//   }, [current])

//   const setHover = (value) => {
//     hold.current.hover = value
//     applyHold()
//   }

//   const onTouchStart = (e) => {
//     touchStartX.current = e.touches[0].clientX
//     setHover(true)
//   }

//   const onTouchEnd = (e) => {
//     // Swipe left / right to change slide (arrows are hidden on small screens)
//     if (touchStartX.current !== null) {
//       const dx = e.changedTouches[0].clientX - touchStartX.current
//       if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1))
//     }
//     touchStartX.current = null
//     setHover(false)
//   }

//   return (
//     <section
//       ref={sectionRef}
//       className="marcellus-regular w-full overflow-x-clip bg-white py-12 sm:py-16 lg:py-20 2xl:py-24"
//     >
//       <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:max-w-[1600px]">
//         {/* Header */}
//         <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
//           <h2 className="marcellus-regular text-[clamp(1.75rem,3.4vw,3.25rem)] leading-tight text-black">
//             <MaskedWords text="Traditional Nepali Homestays" />
//             <br className="hidden sm:block" /> <MaskedWords text="and Lodges in Nepal" />
//           </h2>
//           <a
//             href="#"
//             data-btn
//             className="marcellus-regular inline-block shrink-0 self-start bg-[#e58c0c] px-8 py-3 text-base text-white transition-colors hover:bg-[#c97b0a] sm:self-auto lg:text-lg"
//           >
//             Explore More
//           </a>
//         </div>

//         {/* Cards */}
//         <div
//           className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:h-[420px] md:grid-cols-[1fr_3.2fr_1fr] lg:mt-10 lg:h-[520px] xl:h-[580px] 2xl:h-[640px]"
//           onMouseEnter={() => setHover(true)}
//           onMouseLeave={() => setHover(false)}
//           onTouchStart={onTouchStart}
//           onTouchEnd={onTouchEnd}
//         >
//           {/* Left image (previous slide) */}
//           <div data-side-left className="relative h-40 overflow-hidden min-[480px]:h-48 sm:h-56 md:h-full">
//             {slides.map((s, i) => (
//               <img
//                 key={s.image}
//                 src={s.image}
//                 alt={i === prev ? s.alt : ''}
//                 aria-hidden={i !== prev}
//                 loading="lazy"
//                 className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
//                   i === prev ? 'opacity-100' : 'opacity-0'
//                 }`}
//               />
//             ))}
//           </div>

//           {/* Center feature card */}
//           <div
//             data-center
//             className="relative order-first col-span-2 h-[400px] overflow-hidden sm:h-[420px] md:order-none md:col-span-1 md:h-full"
//           >
//             {slides.map((s, i) => (
//               <div
//                 key={s.image + i}
//                 data-slide={i}
//                 aria-hidden={i !== current}
//                 className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
//                   i === current ? 'z-10 opacity-100' : 'pointer-events-none opacity-0'
//                 }`}
//               >
//                 <img
//                   src={s.image}
//                   alt={s.alt}
//                   className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
//                     i === current ? 'scale-105' : 'scale-100'
//                   }`}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

//                 <div className="absolute inset-x-0 bottom-0 p-5 pb-14 text-white sm:p-7 sm:pb-14 lg:p-10 lg:pb-16 2xl:p-12 2xl:pb-20">
//                   <h3
//                     data-anim
//                     className="font-serif text-lg font-semibold sm:text-xl lg:text-2xl 2xl:text-3xl"
//                   >
//                     {s.title}
//                   </h3>
//                   <p
//                     data-anim
//                     className="mt-2 max-w-2xl font-serif text-sm leading-relaxed text-white/90 sm:text-base lg:mt-3 lg:text-lg 2xl:max-w-3xl 2xl:text-xl"
//                   >
//                     {s.text}
//                   </p>
//                   <a
//                     href="#"
//                     data-anim
//                     className="mt-4 inline-flex items-center gap-2 border border-white/70 px-5 py-2 font-serif text-sm transition-colors hover:bg-white hover:text-black lg:mt-5 lg:text-base"
//                   >
//                     Explore <span aria-hidden="true">→</span>
//                   </a>
//                 </div>
//               </div>
//             ))}

//             {/* Arrows */}
//             <button
//               type="button"
//               onClick={() => goTo(current - 1)}
//               aria-label="Previous slide"
//               className="absolute left-2 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40 sm:flex lg:h-11 lg:w-11"
//             >
//               ←
//             </button>
//             <button
//               type="button"
//               onClick={() => goTo(current + 1)}
//               aria-label="Next slide"
//               className="absolute right-2 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40 sm:flex lg:h-11 lg:w-11"
//             >
//               →
//             </button>

//             {/* Dots (no translate class here, so GSAP can animate the wrapper) */}
//             <div
//               data-dots
//               className="absolute inset-x-0 bottom-4 z-20 flex justify-center gap-2 lg:bottom-6"
//             >
//               {slides.map((_, i) => (
//                 <button
//                   key={i}
//                   type="button"
//                   onClick={() => goTo(i)}
//                   aria-label={`Go to slide ${i + 1}`}
//                   className={`h-2 rounded-full transition-all duration-300 ${
//                     i === current ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
//                   }`}
//                 />
//               ))}
//             </div>

//             {/* Auto-slide progress bar */}
//             <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/20 motion-reduce:hidden">
//               <div ref={barRef} className="h-full w-full origin-left bg-[#e58c0c]" />
//             </div>
//           </div>

//           {/* Right image (next slide) */}
//           <div data-side-right className="relative h-40 overflow-hidden min-[480px]:h-48 sm:h-56 md:h-full">
//             {slides.map((s, i) => (
//               <img
//                 key={s.image}
//                 src={s.image}
//                 alt={i === next ? s.alt : ''}
//                 aria-hidden={i !== next}
//                 loading="lazy"
//                 className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
//                   i === next ? 'opacity-100' : 'opacity-0'
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Accommodation




import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const slides = [
  {
    image: '/images/img7.jpeg',
    alt: 'Himalayan lodge',
    title: 'Operated by local families',
    text: 'Staying in Nepali accommodation that is owned and operated by local families provides a unique cultural experience at an affordable price. It really is the best way to enjoy Nepal.',
  },
  {
    image: '/images/img5.jpg',
    alt: 'Traditional Nepali architecture',
    title: 'Rooted in tradition',
    text: 'Wake up in timeless stone and timber homes, share home-cooked dal bhat with your hosts, and experience village life the way it has been lived for generations.',
  },
  {
    image: '/images/img6.avif',
    alt: 'Nepali prayer flags and traditional carvings',
    title: 'Warm Himalayan hospitality',
    text: 'From teahouses on the trail to family homestays in the valleys, every stay supports local communities and brings you closer to the heart of Nepal.',
  },
  {
    image: '/images/img8.jpg',
    alt: 'Nepali prayer flags and traditional carvings',
    title: 'Warm Himalayan hospitality',
    text: 'From teahouses on the trail to family homestays in the valleys, every stay supports local communities and brings you closer to the heart of Nepal.',
  },
  {
    image: '/images/img9.jpg',
    alt: 'Nepali prayer flags and traditional carvings',
    title: 'Warm Himalayan hospitality',
    text: 'From teahouses on the trail to family homestays in the valleys, every stay supports local communities and brings you closer to the heart of Nepal.',
  },
  {
    image: '/images/img10.jpg',
    alt: 'Nepali prayer flags and traditional carvings',
    title: 'Warm Himalayan hospitality',
    text: 'From teahouses on the trail to family homestays in the valleys, every stay supports local communities and brings you closer to the heart of Nepal.',
  },
]

const INTERVAL = 5000

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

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

// Title, text and button of the active slide rise in one after another
const animateSlideText = (root, index) => {
  if (!root) return
  const els = root.querySelectorAll(`[data-slide="${index}"] [data-anim]`)
  gsap.fromTo(
    els,
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2, overwrite: true }
  )
}

const Accommodation = () => {
  const [current, setCurrent] = useState(0)
  const total = slides.length

  const sectionRef = useRef(null)
  const barRef = useRef(null)
  const progressRef = useRef(null)
  const currentRef = useRef(0)
  const firstRender = useRef(true)
  const touchStartX = useRef(null)
  // Auto-slide is held while hovering/touching, or while the section is off screen
  const hold = useRef({ hover: false, view: false })

  currentRef.current = current

  const prev = (current - 1 + total) % total
  const next = (current + 1) % total

  const applyHold = () => {
    progressRef.current?.paused(hold.current.hover || !hold.current.view)
  }

  const goTo = (i) => setCurrent((i + total) % total)

  /* ---------- Scroll-in entrance (plays once, never reverses) ---------- */
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-btn]', { x: 40, opacity: 0, duration: 0.8 }, '-=0.6')
        .fromTo(
          '[data-center]',
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' },
          0.3
        )
        .fromTo(
          '[data-side-left]',
          { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' },
          0.5
        )
        .fromTo(
          '[data-side-right]',
          { clipPath: 'inset(0% 0% 0% 100%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' },
          0.5
        )
        .from('[data-dots]', { y: 16, opacity: 0, duration: 0.6 }, '-=0.5')
        .add(() => animateSlideText(sectionRef.current, currentRef.current), '-=0.5')

      // Entrance: plays a single time the first time the section comes into view
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => tl.play(),
      })

      // Not an animation: only tracks visibility so the auto-slide pauses off screen
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        end: 'bottom top',
        onToggle: (self) => {
          hold.current.view = self.isActive
          applyHold()
        },
      })
    })

    return () => mm.revert()
  }, [])

  /* ---------- Auto-slide driven by the progress bar ---------- */
  useEffect(() => {
    if (prefersReducedMotion()) return

    const tween = gsap.fromTo(
      barRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: INTERVAL / 1000,
        ease: 'none',
        onComplete: () => setCurrent((c) => (c + 1) % total),
      }
    )
    progressRef.current = tween
    applyHold()

    return () => tween.kill()
  }, [current, total])

  /* ---------- Text animation on every slide change ---------- */
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (prefersReducedMotion()) return
    animateSlideText(sectionRef.current, current)
  }, [current])

  const setHover = (value) => {
    hold.current.hover = value
    applyHold()
  }

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    setHover(true)
  }

  const onTouchEnd = (e) => {
    // Swipe left / right to change slide (arrows are hidden on small screens)
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current
      if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1))
    }
    touchStartX.current = null
    setHover(false)
  }

  return (
    <section
      ref={sectionRef}
      className="marcellus-regular w-full overflow-x-clip bg-white py-12 sm:py-16 lg:py-24 2xl:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <h2 className="marcellus-regular text-[clamp(1.75rem,3.4vw,3.25rem)] leading-tight text-black">
            <MaskedWords text="Traditional Nepali Homestays" />
            <br className="hidden sm:block" /> <MaskedWords text="and Lodges in Nepal" />
          </h2>
          <a
            href="#"
            data-btn
            className="marcellus-regular inline-block shrink-0 self-start bg-[#e58c0c] px-8 py-3 text-base text-white transition-colors hover:bg-[#c97b0a] sm:self-auto lg:text-lg"
          >
            Explore More
          </a>
        </div>

        {/* Cards */}
        <div
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:h-[420px] md:grid-cols-[1fr_3.2fr_1fr] lg:mt-10 lg:h-[520px] xl:h-[580px] 2xl:h-[640px]"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Left image (previous slide) */}
          <div data-side-left className="relative h-40 overflow-hidden min-[480px]:h-48 sm:h-56 md:h-full">
            {slides.map((s, i) => (
              <img
                key={s.image}
                src={s.image}
                alt={i === prev ? s.alt : ''}
                aria-hidden={i !== prev}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                  i === prev ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>

          {/* Center feature card */}
          <div
            data-center
            className="relative order-first col-span-2 h-[400px] overflow-hidden sm:h-[420px] md:order-none md:col-span-1 md:h-full"
          >
            {slides.map((s, i) => (
              <div
                key={s.image + i}
                data-slide={i}
                aria-hidden={i !== current}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  i === current ? 'z-10 opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <img
                  src={s.image}
                  alt={s.alt}
                  className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
                    i === current ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 pb-14 text-white sm:p-7 sm:pb-14 lg:p-10 lg:pb-16 2xl:p-12 2xl:pb-20">
                  <h3
                    data-anim
                    className="font-serif text-lg font-semibold sm:text-xl lg:text-2xl 2xl:text-3xl"
                  >
                    {s.title}
                  </h3>
                  <p
                    data-anim
                    className="mt-2 max-w-2xl font-serif text-sm leading-relaxed text-white/90 sm:text-base lg:mt-3 lg:text-lg 2xl:max-w-3xl 2xl:text-xl"
                  >
                    {s.text}
                  </p>
                  <a
                    href="#"
                    data-anim
                    className="mt-4 inline-flex items-center gap-2 border border-white/70 px-5 py-2 font-serif text-sm transition-colors hover:bg-white hover:text-black lg:mt-5 lg:text-base"
                  >
                    Explore <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            ))}

            {/* Arrows */}
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              aria-label="Previous slide"
              className="absolute left-2 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40 sm:flex lg:h-11 lg:w-11"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Next slide"
              className="absolute right-2 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40 sm:flex lg:h-11 lg:w-11"
            >
              →
            </button>

            {/* Dots (no translate class here, so GSAP can animate the wrapper) */}
            <div
              data-dots
              className="absolute inset-x-0 bottom-4 z-20 flex justify-center gap-2 lg:bottom-6"
            >
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            {/* Auto-slide progress bar */}
            <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/20 motion-reduce:hidden">
              <div ref={barRef} className="h-full w-full origin-left bg-[#e58c0c]" />
            </div>
          </div>

          {/* Right image (next slide) */}
          <div data-side-right className="relative h-40 overflow-hidden min-[480px]:h-48 sm:h-56 md:h-full">
            {slides.map((s, i) => (
              <img
                key={s.image}
                src={s.image}
                alt={i === next ? s.alt : ''}
                aria-hidden={i !== next}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                  i === next ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Accommodation