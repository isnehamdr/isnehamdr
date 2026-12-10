// import React, { useRef, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const destinations = [
//   {
//     title: 'Phewa Lake, Pokhara',
//     image: '/images/img2.jpg',
//     text: 'Phewa Lake is one of the most scenic spots in Nepal',
//   },
//   {
//     title: 'Everest Base Camp',
//     image: '/images/img3.jpg',
//     text: 'Everest Base Camp is one of the most iconic treks in Nepal',
//   },
//   {
//     title: 'Chitwan National Park',
//     image: '/images/img4.jpg',
//     text: 'Chitwan National Park is one of the best wildlife spots in Nepal',
//   },
// ]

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

// export const Packages = () => {
//   const sectionRef = useRef(null)
//   const headerRef = useRef(null)

//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia(sectionRef)

//     // Skipped entirely when the visitor prefers reduced motion
//     mm.add('(prefers-reduced-motion: no-preference)', () => {
//       /* ---------- Header text + button (plays once, never reverses) ---------- */
//       const headerTl = gsap
//         .timeline({ paused: true, defaults: { ease: 'power4.out' } })
//         .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
//         .from('[data-btn]', { x: 40, opacity: 0, duration: 0.8 }, '-=0.6')

//       ScrollTrigger.create({
//         trigger: headerRef.current,
//         start: 'top 85%',
//         once: true,
//         onEnter: () => headerTl.play(),
//       })

//       /* ---------- Cards: each card animates once when it enters the screen ---------- */
//       const cardTimelines = new Map()

//       gsap.utils.toArray('[data-card]').forEach((card) => {
//         const q = gsap.utils.selector(card)

//         const tl = gsap
//           .timeline({ paused: true, defaults: { ease: 'power3.out' } })
//           .from(card, { y: 70, opacity: 0, duration: 0.9 })
//           .fromTo(
//             q('[data-img-mask]'),
//             { clipPath: 'inset(0% 0% 100% 0%)' },
//             { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut' },
//             0.1
//           )
//           .fromTo(
//             q('[data-img]'),
//             { scale: 1.3 },
//             { scale: 1, duration: 1.4, ease: 'power2.out' },
//             0.1
//           )
//           .from(q('[data-title]'), { y: 24, opacity: 0, duration: 0.7 }, '-=0.7')
//           .from(q('[data-text]'), { y: 24, opacity: 0, duration: 0.7 }, '-=0.55')

//         cardTimelines.set(card, tl)
//       })

//       // Batch so cards in the same row stagger left to right
//       ScrollTrigger.batch('[data-card]', {
//         start: 'top 90%',
//         once: true,
//         interval: 0.1,
//         batchMax: 3,
//         onEnter: (batch) =>
//           batch.forEach((el, i) => cardTimelines.get(el).delay(i * 0.15).play()),
//       })
//     })

//     return () => mm.revert()
//   }, [])

//   return (
//     <section ref={sectionRef} className="marcellus-regular w-full overflow-x-clip bg-white">
//       {/* Green header (static background) */}
//       <div
//         ref={headerRef}
//         className="bg-[#04653b] px-4 pb-8 pt-10 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 xl:px-16"
//       >
//         <div className="mx-auto flex max-w-[1400px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 2xl:max-w-[1600px]">
//           <h2 className="marcellus-regular min-w-0 text-[clamp(1.75rem,4.2vw,3.75rem)] leading-tight text-white">
//             <MaskedWords text="Explore Popular Destinations" />
//           </h2>
//           <a
//             href="#"
//             data-btn
//             className="inline-block shrink-0 self-start bg-[#e58c0c] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#c97b0a] sm:self-auto sm:px-8 lg:text-[18px]"
//           >
//             Explore More
//           </a>
//         </div>
//       </div>

//       {/* Cards (green band ends at the bottom of the first image) */}
//       <div className="relative [--img:200px] min-[480px]:[--img:240px] md:[--img:280px] lg:[--img:230px] xl:[--img:290px] 2xl:[--img:340px]">
//         {/* Static band: no animation */}
//         <div
//           aria-hidden="true"
//           className="absolute inset-x-0 top-0 h-[calc(1rem+var(--img))] bg-[#04653b]"
//         />

//         <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 pb-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:gap-8 lg:px-12 lg:pb-20 xl:px-16 2xl:max-w-[1600px]">
//           {destinations.map((item) => (
//             // Wrapper is animated by GSAP; the article inside handles the hover lift
//             <div
//               key={item.title}
//               data-card
//               className="min-w-0 sm:last:col-span-2 sm:last:mx-auto sm:last:w-[calc(50%-0.75rem)] lg:last:col-span-1 lg:last:mx-0 lg:last:w-full"
//             >
//               <article className="group h-full bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
//                 {/* GSAP: mask (clip-path reveal) > data-img (scale) > img (Tailwind hover zoom) */}
//                 <div data-img-mask className="overflow-hidden">
//                   <div data-img className="will-change-transform">
//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       loading="lazy"
//                       className="h-[var(--img)] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//                     />
//                   </div>
//                 </div>

//                 <div className="px-0 pb-2 pt-4">
//                   <h3 data-title className="marcellus-regular text-xl text-black sm:text-2xl">
//                     {item.title}
//                   </h3>
//                   <p
//                     data-text
//                     className="mt-3 font-serif text-base leading-snug text-gray-500 sm:text-lg"
//                   >
//                     {item.text}...{' '}
//                     <a href="#" className="text-[#e58c0c] hover:underline">
//                       Read More
//                     </a>
//                   </p>
//                 </div>
//               </article>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Packages


import React, { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const destinations = [
  {
    title: 'Phewa Lake, Pokhara',
    image: '/images/img2.jpg',
    text: 'Phewa Lake is one of the most scenic spots in Nepal',
  },
  {
    title: 'Everest Base Camp',
    image: '/images/img3.jpg',
    text: 'Everest Base Camp is one of the most iconic treks in Nepal',
  },
  {
    title: 'Chitwan National Park',
    image: '/images/img4.jpg',
    text: 'Chitwan National Park is one of the best wildlife spots in Nepal',
  },
]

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

export const Packages = () => {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    // Skipped entirely when the visitor prefers reduced motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      /* ---------- Header text + button (plays once, never reverses) ---------- */
      const headerTl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-btn]', { x: 40, opacity: 0, duration: 0.8 }, '-=0.6')

      ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => headerTl.play(),
      })

      /* ---------- Cards: each card animates once when it enters the screen ---------- */
      const cardTimelines = new Map()

      gsap.utils.toArray('[data-card]').forEach((card) => {
        const q = gsap.utils.selector(card)

        const tl = gsap
          .timeline({ paused: true, defaults: { ease: 'power3.out' } })
          .from(card, { y: 70, opacity: 0, duration: 0.9 })
          .fromTo(
            q('[data-img-mask]'),
            { clipPath: 'inset(0% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut' },
            0.1
          )
          .fromTo(
            q('[data-img]'),
            { scale: 1.3 },
            { scale: 1, duration: 1.4, ease: 'power2.out' },
            0.1
          )
          .from(q('[data-title]'), { y: 24, opacity: 0, duration: 0.7 }, '-=0.7')
          .from(q('[data-text]'), { y: 24, opacity: 0, duration: 0.7 }, '-=0.55')

        cardTimelines.set(card, tl)
      })

      // Batch so cards in the same row stagger left to right
      ScrollTrigger.batch('[data-card]', {
        start: 'top 90%',
        once: true,
        interval: 0.1,
        batchMax: 3,
        onEnter: (batch) =>
          batch.forEach((el, i) => cardTimelines.get(el).delay(i * 0.15).play()),
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="marcellus-regular w-full overflow-x-clip bg-white">
      {/* Green header (static background) */}
      <div
        ref={headerRef}
        className="bg-[#04653b] pb-8 pt-12 sm:pt-16 lg:pb-10 lg:pt-24 2xl:pt-28"
      >
        <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 lg:px-12">
          <h2 className="marcellus-regular min-w-0 text-[clamp(1.75rem,4.2vw,3.75rem)] leading-tight text-white">
            <MaskedWords text="Explore Popular Destinations" />
          </h2>
          <a
            href="#"
            data-btn
            className="inline-block shrink-0 self-start bg-[#e58c0c] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#c97b0a] sm:self-auto sm:px-8 lg:text-[18px]"
          >
            Explore More
          </a>
        </div>
      </div>

      {/* Cards (green band ends at the bottom of the first image) */}
      <div className="relative [--img:200px] min-[480px]:[--img:240px] md:[--img:280px] lg:[--img:230px] xl:[--img:290px] 2xl:[--img:340px]">
        {/* Static band: no animation */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[calc(1rem+var(--img))] bg-[#04653b]"
        />

        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-5 pb-12 sm:grid-cols-2 sm:px-8 sm:pb-16 lg:grid-cols-3 lg:gap-8 lg:px-12 lg:pb-24 xl:gap-12 2xl:pb-28">
          {destinations.map((item) => (
            // Wrapper is animated by GSAP; the article inside handles the hover lift
            <div
              key={item.title}
              data-card
              className="min-w-0 sm:last:col-span-2 sm:last:mx-auto sm:last:w-[calc(50%-0.75rem)] lg:last:col-span-1 lg:last:mx-0 lg:last:w-full"
            >
              <article className="group h-full bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                {/* GSAP: mask (clip-path reveal) > data-img (scale) > img (Tailwind hover zoom) */}
                <div data-img-mask className="overflow-hidden">
                  <div data-img className="will-change-transform">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-[var(--img)] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>
                </div>

                <div className="px-0 pb-2 pt-4">
                  <h3 data-title className="marcellus-regular text-xl text-black sm:text-2xl">
                    {item.title}
                  </h3>
                  <p
                    data-text
                    className="mt-3 font-serif text-base leading-snug text-gray-500 sm:text-lg"
                  >
                    {item.text}...{' '}
                    <a href="#" className="text-[#e58c0c] hover:underline">
                      Read More
                    </a>
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages