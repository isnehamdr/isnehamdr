// import React, { useRef, useState, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// /* 👉 Replace WhatsApp number with the real one (same as BackToTop.jsx) */
// const WHATSAPP_NUMBER = '9779800000000'
// const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//   'Hello! I have a question about travelling with Able Travels.'
// )}`

// /* 👉 Placeholder answers. Edit them so they match how Able Travels really works. */
// const faqs = [
//   {
//     q: 'How do I book a trip with Able Travels?',
//     a: 'Send us an enquiry or message us on WhatsApp with your destination, dates and number of travelers. We reply with a suggested itinerary and a clear price, and your booking is confirmed once you approve the plan and pay the deposit.',
//   },
//   {
//     q: 'When is the best time to visit Nepal?',
//     a: 'Autumn (October to November) and spring (March to May) are generally the most popular seasons, with clear mountain views and comfortable weather. Summer brings monsoon rain but green landscapes, and winter is quiet and cold at altitude. Tell us your dates and we will suggest what works best.',
//   },
//   {
//     q: 'Do I need a visa to enter Nepal?',
//     a: 'Most visitors need a visa, which can usually be arranged online before you travel or on arrival at the airport. Requirements and fees change, so please check with the Nepal immigration department or your local embassy before booking flights.',
//   },
//   {
//     q: 'Can you customize an itinerary for me?',
//     a: 'Yes. Every trip can be adjusted to your pace, budget and interests, from a short lakeside break in Pokhara to a multi-day trek. Share your ideas and we will build a plan around them.',
//   },
//   {
//     q: 'What is included in the package price?',
//     a: 'Each package lists exactly what is covered, such as stays, local transport, guides and permits, along with anything that is not. We confirm the full list in your quote so there are no surprises later.',
//   },
//   {
//     q: 'What is your cancellation and refund policy?',
//     a: 'It depends on the package and how close to departure you cancel. The exact terms are shared with your quote before you pay anything. If your plans might change, tell us and we will suggest flexible options.',
//   },
//   {
//     q: 'Do I need travel insurance?',
//     a: 'We strongly recommend it, especially for trekking or any trip above 3,000 meters. Choose a policy that covers medical care, evacuation and trip cancellation.',
//   },
// ]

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

// const FAQ = () => {
//   const sectionRef = useRef(null)
//   const [open, setOpen] = useState(0) // index of the open item, first one open by default

//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia(sectionRef)

//     // Skipped entirely when the visitor prefers reduced motion
//     mm.add('(prefers-reduced-motion: no-preference)', () => {
//       /* Scroll-in entrance: plays once, never reverses */
//       const tl = gsap
//         .timeline({ paused: true, defaults: { ease: 'power4.out' } })
//         .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
//         .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
//         .from('[data-btn]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
//         .from('[data-faq]', { y: 28, opacity: 0, duration: 0.8, stagger: 0.09 }, 0.3)

//       ScrollTrigger.create({
//         trigger: sectionRef.current,
//         start: 'top 75%',
//         once: true,
//         onEnter: () => tl.play(),
//       })
//     })

//     return () => mm.revert()
//   }, [])

//   return (
//     <section
//       ref={sectionRef}
//       id="faq"
//       className="marcellus-regular w-full overflow-hidden bg-[#04653b]/[0.06] py-12 text-neutral-900 sm:py-16 lg:py-24 "
//     >
//       <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:px-12 xl:gap-24 xl:px-16 2xl:max-w-[1600px]">
//         {/* Left: heading + help prompt */}
//         <div className="flex flex-col items-start lg:sticky lg:top-24 lg:self-start">
//           <h2 className="marcellus-regular text-[clamp(2rem,4.4vw,4.5rem)] leading-tight text-[#04653b]">
//             <MaskedWords text="Questions Before You Go?" />
//           </h2>
//           <p
//             data-para
//             className="mt-5 max-w-md font-serif text-[15px] leading-relaxed text-neutral-700 sm:text-lg xl:text-xl xl:leading-[1.8]"
//           >
//             Here are the things travelers ask us most. If yours is not here, we are happy to answer it directly.
//           </p>
//           <a
//             href={WHATSAPP_HREF}
//             target="_blank"
//             rel="noopener noreferrer"
//             data-btn
//             className="marcellus-regular mt-8 inline-block bg-[#e58c0c] px-8 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#c97b0a] lg:text-[18px]"
//           >
//             Ask On WhatsApp
//           </a>
//         </div>

//         {/* Right: accordion */}
//         <ul className="border-t border-[#04653b]/25">
//           {faqs.map((item, i) => {
//             const isOpen = open === i
//             return (
//               <li key={item.q} data-faq className="border-b border-[#04653b]/25">
//                 <h3>
//                   <button
//                     type="button"
//                     id={`faq-q-${i}`}
//                     aria-expanded={isOpen}
//                     aria-controls={`faq-a-${i}`}
//                     onClick={() => setOpen(isOpen ? -1 : i)}
//                     className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#e58c0c] sm:py-6"
//                   >
//                     <span
//                       className={`marcellus-regular text-lg transition-colors duration-300 sm:text-xl xl:text-2xl ${
//                         isOpen ? 'text-[#04653b]' : 'text-neutral-900 group-hover:text-[#04653b]'
//                       }`}
//                     >
//                       {item.q}
//                     </span>
//                     <span
//                       aria-hidden="true"
//                       className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:h-10 sm:w-10 ${
//                         isOpen ? 'bg-[#e58c0c]' : 'bg-[#04653b] group-hover:bg-[#e58c0c]'
//                       }`}
//                     >
//                       <span className="absolute h-[2px] w-4 bg-white" />
//                       <span
//                         className={`absolute h-4 w-[2px] bg-white transition-transform duration-300 motion-reduce:transition-none ${
//                           isOpen ? 'scale-y-0' : 'scale-y-100'
//                         }`}
//                       />
//                     </span>
//                   </button>
//                 </h3>

//                 {/* Height animates from 0fr to 1fr, so no measuring is needed */}
//                 <div
//                   id={`faq-a-${i}`}
//                   role="region"
//                   aria-labelledby={`faq-q-${i}`}
//                   className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
//                     isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
//                   }`}
//                 >
//                   <div className="overflow-hidden">
//                     <p className="max-w-2xl pb-6 pr-12 font-serif text-[15px] leading-relaxed text-neutral-700 sm:text-base xl:text-lg xl:leading-[1.75]">
//                       {item.a}
//                     </p>
//                   </div>
//                 </div>
//               </li>
//             )
//           })}
//         </ul>
//       </div>
//     </section>
//   )
// }

// export default FAQ


import React, { useRef, useState, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* 👉 Replace WhatsApp number with the real one (same as BackToTop.jsx) */
const WHATSAPP_NUMBER = '9779862443223'
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello! I have a question about travelling with Able Travels.'
)}`

/* 👉 Placeholder answers. Edit them so they match how Able Travels really works. */
const faqs = [
  {
    q: 'How do I book a trip with Able Travels?',
    a: 'Send us an enquiry or message us on WhatsApp with your destination, dates and number of travelers. We reply with a suggested itinerary and a clear price, and your booking is confirmed once you approve the plan and pay the deposit.',
  },
  {
    q: 'When is the best time to visit Nepal?',
    a: 'Autumn (October to November) and spring (March to May) are generally the most popular seasons, with clear mountain views and comfortable weather. Summer brings monsoon rain but green landscapes, and winter is quiet and cold at altitude. Tell us your dates and we will suggest what works best.',
  },
  {
    q: 'Do I need a visa to enter Nepal?',
    a: 'Most visitors need a visa, which can usually be arranged online before you travel or on arrival at the airport. Requirements and fees change, so please check with the Nepal immigration department or your local embassy before booking flights.',
  },
  {
    q: 'Can you customize an itinerary for me?',
    a: 'Yes. Every trip can be adjusted to your pace, budget and interests, from a short lakeside break in Pokhara to a multi-day trek. Share your ideas and we will build a plan around them.',
  },
  {
    q: 'What is included in the package price?',
    a: 'Each package lists exactly what is covered, such as stays, local transport, guides and permits, along with anything that is not. We confirm the full list in your quote so there are no surprises later.',
  },
  {
    q: 'What is your cancellation and refund policy?',
    a: 'It depends on the package and how close to departure you cancel. The exact terms are shared with your quote before you pay anything. If your plans might change, tell us and we will suggest flexible options.',
  },
  {
    q: 'Do I need travel insurance?',
    a: 'We strongly recommend it, especially for trekking or any trip above 3,000 meters. Choose a policy that covers medical care, evacuation and trip cancellation.',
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

const FAQ = () => {
  const sectionRef = useRef(null)
  const [open, setOpen] = useState(0) // index of the open item, first one open by default

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    // Skipped entirely when the visitor prefers reduced motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      /* Scroll-in entrance: plays once, never reverses */
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.out' } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08 })
        .from('[data-para]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
        .from('[data-btn]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('[data-faq]', { y: 28, opacity: 0, duration: 0.8, stagger: 0.09 }, 0.3)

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
      id="faq"
      className="marcellus-regular w-full overflow-hidden bg-[#04653b]/[0.06] py-12 text-neutral-900 sm:py-16 lg:py-24 2xl:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8 lg:px-12 xl:gap-12">
        {/* Left: heading + help prompt */}
        <div className="flex flex-col items-start lg:sticky lg:top-24 lg:self-start">
          <h2 className="marcellus-regular text-[clamp(1.85rem,4.4vw,3.5rem)] leading-[1.1] text-[#04653b]">
            <MaskedWords text="Questions Before You Go?" />
          </h2>
          <p
            data-para
            className="mt-8 max-w-md font-serif lg:mt-10 text-[15px] leading-relaxed text-neutral-700 sm:text-lg xl:text-xl xl:leading-[1.8]"
          >
            Here are the things travelers ask us most. If yours is not here, we are happy to answer it directly.
          </p>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            data-btn
            className="marcellus-regular mt-8 inline-block bg-[#e58c0c] px-8 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#c97b0a] lg:mt-10 lg:text-[18px]"
          >
            Ask On WhatsApp
          </a>
        </div>

        {/* Right: accordion */}
        <ul className="border-t border-[#04653b]/25">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <li key={item.q} data-faq className="border-b border-[#04653b]/25">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#e58c0c] sm:py-6"
                  >
                    <span
                      className={`marcellus-regular text-lg transition-colors duration-300 sm:text-xl xl:text-2xl ${
                        isOpen ? 'text-[#04653b]' : 'text-neutral-900 group-hover:text-[#04653b]'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:h-10 sm:w-10 ${
                        isOpen ? 'bg-[#e58c0c]' : 'bg-[#04653b] group-hover:bg-[#e58c0c]'
                      }`}
                    >
                      <span className="absolute h-[2px] w-4 bg-white" />
                      <span
                        className={`absolute h-4 w-[2px] bg-white transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? 'scale-y-0' : 'scale-y-100'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                {/* Height animates from 0fr to 1fr, so no measuring is needed */}
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 pr-12 font-serif text-[15px] leading-relaxed text-neutral-700 sm:text-base xl:text-lg xl:leading-[1.75]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default FAQ