
// import React, { useRef, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const headingSize = 'text-[clamp(2rem,6.6vw,6rem)] leading-[1.05]'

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

// const Hero = () => {
//   const sectionRef = useRef(null)
//   const imageWrapRef = useRef(null)

//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia(sectionRef)

//     mm.add('(prefers-reduced-motion: no-preference)', () => {
//       // Looping arrow nudge, started when the entrance timeline finishes
//       const arrowTween = gsap.to('[data-arrow]', {
//         y: 4,
//         duration: 0.8,
//         repeat: -1,
//         yoyo: true,
//         ease: 'sine.inOut',
//         paused: true,
//       })

//       // Entrance timeline, built paused so the trigger controls it
//       const tl = gsap
//         .timeline({ paused: true, defaults: { ease: 'power4.out' } })
//         .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
//         .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
//         .fromTo(
//           '[data-img-wrap]',
//           { clipPath: 'inset(0% 0% 0% 100%)' },
//           { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut' },
//           '-=0.7'
//         )
//         .fromTo(
//           '[data-img]',
//           { scale: 1.35 },
//           { scale: 1.15, duration: 1.6, ease: 'power2.out' },
//           '<'
//         )
//         .from(
//           '[data-stripe]',
//           { scaleY: 0, transformOrigin: 'top center', duration: 0.9, stagger: 0.12 },
//           '-=0.8'
//         )
//         .from('[data-scroll]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.4')
//         .add(() => arrowTween.play())

//       // Plays once the first time the hero comes into view, never replays or reverses
//       ScrollTrigger.create({
//         trigger: sectionRef.current,
//         start: 'top 75%',
//         once: true,
//         onEnter: () => tl.play(),
//       })

//       // Subtle parallax on the image while scrolling
//       gsap.fromTo(
//         '[data-img]',
//         { yPercent: -6 },
//         {
//           yPercent: 6,
//           ease: 'none',
//           scrollTrigger: {
//             trigger: imageWrapRef.current,
//             start: 'top bottom',
//             end: 'bottom top',
//             scrub: true,
//           },
//         }
//       )
//     })

//     return () => mm.revert()
//   }, [])

//   // Scroll to whatever section comes right after the Hero (no id needed)
//   const scrollToNext = () => {
//     const hero = sectionRef.current
//     if (!hero) return

//     const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
//     const behavior = reduceMotion ? 'auto' : 'smooth'
//     const next = hero.nextElementSibling

//     if (next) {
//       next.scrollIntoView({ behavior, block: 'start' })
//     } else {
//       window.scrollTo({ top: hero.offsetTop + hero.offsetHeight, behavior })
//     }
//   }

//   return (
//     <section ref={sectionRef} className="w-full overflow-x-clip bg-white">
//       <div className="mx-auto max-w-[1600px] px-4 pb-14 pt-2 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20 xl:px-16 2xl:px-20">
//         {/* Heading + side paragraph */}
//         <div className="marcellus-regular font-medium">
//           <h1 className={`${headingSize} text-black`}>
//             <MaskedWords text="Discover The Natural Beauty" />
//           </h1>

//           <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-8">
//             <p className={`${headingSize} shrink-0 text-black`}>
//               <MaskedWords text="with Able Travels" />
//             </p>
//             <p
//               data-para
//               className="max-w-md pb-1 font-serif text-sm leading-[1.6] text-gray-500 sm:max-w-lg sm:text-base lg:max-w-[34rem] lg:pb-3 xl:text-[16.5px]"
//             >
//               Known for its breathtaking natural scenery, rich culture, and majestic mountains,
//               Nepal is often referred to as the{' '}
//               <span className="text-[#04653b]">Land of the Himalayas</span> and{' '}
//               <span className="text-[#04653b]">the "Roof of the World"</span>.
//             </p>
//           </div>
//         </div>

//         {/* Image with slanted white stripes */}
//         <div
//           ref={imageWrapRef}
//           data-img-wrap
//           className="relative mt-6 h-[220px] w-full overflow-hidden xs:h-[260px] sm:mt-8 sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[520px] 2xl:h-[600px]"
//         >
//           <img
//             data-img
//             src="/images/hero.jpg"
//             alt="Nepal temple with Himalayan mountains"
//             className="h-full w-full object-cover object-[25%_center] will-change-transform"
//           />

//           {/* Stripes: outer span is animated by GSAP, inner span holds the skew */}
//           {['left-[60%]', 'left-[76%]', 'left-[93%]'].map((pos) => (
//             <span
//               key={pos}
//               data-stripe
//               className={`absolute -top-2 bottom-[-8px] ${pos} w-[3%] sm:w-[2%]`}
//             >
//               <span className="block h-full w-full -skew-x-[19deg] bg-white" />
//             </span>
//           ))}
//         </div>

//         {/* Scroll indicator */}
//         <div data-scroll className="mt-6 flex justify-center sm:mt-8">
//           <button
//             type="button"
//             onClick={scrollToNext}
//             aria-label="Scroll to next section"
//             className="marcellus-regular group flex cursor-pointer flex-col items-center text-sm text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04653b] focus-visible:ring-offset-2"
//           >
//             <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black pb-2.5 transition-transform duration-300 group-hover:translate-y-1">
//               <span data-arrow className="inline-flex">
//                 <svg width="12" height="16" viewBox="0 0 12 16" fill="none" aria-hidden="true">
//                   <path d="M6 0v14M1 9l5 5 5-5" stroke="black" strokeWidth="1" />
//                 </svg>
//               </span>
//             </span>
//             <span className="-mt-3 bg-white px-1">Scroll</span>
//           </button>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Hero


import React, { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const headingSize = 'text-[clamp(2rem,6.6vw,6rem)] leading-[1.05]'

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

const Hero = () => {
  const sectionRef = useRef(null)
  const imageWrapRef = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Looping arrow nudge, started when the entrance timeline finishes
      const arrowTween = gsap.to('[data-arrow]', {
        y: 4,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        paused: true,
      })

      // Entrance timeline, built paused so the trigger controls it
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
        .fromTo(
          '[data-img-wrap]',
          { clipPath: 'inset(0% 0% 0% 100%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut' },
          '-=0.7'
        )
        .fromTo(
          '[data-img]',
          { scale: 1.35 },
          { scale: 1.15, duration: 1.6, ease: 'power2.out' },
          '<'
        )
        .from(
          '[data-stripe]',
          { scaleY: 0, transformOrigin: 'top center', duration: 0.9, stagger: 0.12 },
          '-=0.8'
        )
        .from('[data-scroll]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.4')
        .add(() => arrowTween.play())

      // Plays once the first time the hero comes into view, never replays or reverses
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => tl.play(),
      })

      // Subtle parallax on the image while scrolling
      gsap.fromTo(
        '[data-img]',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  // Scroll to whatever section comes right after the Hero (no id needed)
  const scrollToNext = () => {
    const hero = sectionRef.current
    if (!hero) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduceMotion ? 'auto' : 'smooth'
    const next = hero.nextElementSibling

    if (next) {
      next.scrollIntoView({ behavior, block: 'start' })
    } else {
      window.scrollTo({ top: hero.offsetTop + hero.offsetHeight, behavior })
    }
  }

  return (
    <section ref={sectionRef} className="w-full overflow-x-clip bg-white">
      <div className="mx-auto max-w-[1400px] px-5 pb-12 pt-2 sm:px-8 sm:pb-16 lg:px-12 lg:pb-24 2xl:pb-28">
        {/* Heading + side paragraph */}
        <div className="marcellus-regular font-medium">
          <h1 className={`${headingSize} text-black`}>
            <MaskedWords text="Discover The Natural Beauty" />
          </h1>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-8">
            <p className={`${headingSize} shrink-0 text-black`}>
              <MaskedWords text="with Able Travels" />
            </p>
            <p
              data-para
              className="max-w-md pb-1 font-serif text-sm leading-[1.6] text-gray-500 sm:max-w-lg sm:text-base lg:max-w-[34rem] lg:pb-3 xl:text-[16.5px]"
            >
              Known for its breathtaking natural scenery, rich culture, and majestic mountains,
              Nepal is often referred to as the{' '}
              <span className="text-[#04653b]">Land of the Himalayas</span> and{' '}
              <span className="text-[#04653b]">the "Roof of the World"</span>.
            </p>
          </div>
        </div>

        {/* Image with slanted white stripes */}
        <div
          ref={imageWrapRef}
          data-img-wrap
          className="relative mt-6 h-[220px] w-full overflow-hidden xs:h-[260px] sm:mt-8 sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[520px] 2xl:h-[600px]"
        >
          <img
            data-img
            src="/images/hero.jpg"
            alt="Nepal temple with Himalayan mountains"
            className="h-full w-full object-cover object-[25%_center] will-change-transform"
          />

          {/* Stripes: outer span is animated by GSAP, inner span holds the skew */}
          {['left-[60%]', 'left-[76%]', 'left-[93%]'].map((pos) => (
            <span
              key={pos}
              data-stripe
              className={`absolute -top-2 bottom-[-8px] ${pos} w-[3%] sm:w-[2%]`}
            >
              <span className="block h-full w-full -skew-x-[19deg] bg-white" />
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <div data-scroll className="mt-6 flex justify-center sm:mt-8">
          <button
            type="button"
            onClick={scrollToNext}
            aria-label="Scroll to next section"
            className="marcellus-regular group flex cursor-pointer flex-col items-center text-sm text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04653b] focus-visible:ring-offset-2"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black pb-2.5 transition-transform duration-300 group-hover:translate-y-1">
              <span data-arrow className="inline-flex">
                <svg width="12" height="16" viewBox="0 0 12 16" fill="none" aria-hidden="true">
                  <path d="M6 0v14M1 9l5 5 5-5" stroke="black" strokeWidth="1" />
                </svg>
              </span>
            </span>
            <span className="-mt-3 bg-white px-1">Scroll</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero