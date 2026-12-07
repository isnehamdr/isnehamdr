// import React from 'react'

// const headingSize = 'text-[clamp(2.35rem,6.6vw,6rem)] leading-[1.05]'

// const Hero = () => {
//   return (
//     <section className="w-full bg-white">
//       <div className="mx-auto max-w-[1400px] px-5 py-24 pt-2 sm:px-8 lg:px-12 xl:px-16">
//         {/* Heading + side paragraph */}
//         <div className="marcellus-regular font-medium">
//           <h1 className={`${headingSize} text-black`}>Discover The Natural Beauty</h1>

//           <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-8">
//             <h1 className={`${headingSize} shrink-0 text-black`}>with Able Travels</h1>
//             <p className="max-w-md pb-1 font-serif text-sm leading-[1.6] text-gray-500 sm:text-base lg:max-w-[34rem] lg:pb-3 xl:text-[16.5px]">
//               Known for its breathtaking natural scenery, rich culture, and majestic mountains,
//               Nepal is often referred to as the <span className="text-[#04653b]">Land of the Himalayas</span> and <span className="text-[#04653b]">the "Roof of the World"</span>.
//             </p>
//           </div>
//         </div>

//         {/* Image with slanted white stripes */}
//         <div className="relative mt-6 h-[240px] w-full overflow-hidden sm:h-[340px] md:h-[400px] lg:mt-8 lg:h-[460px] xl:h-[520px]">
//           <img
//             src="/images/hero.jpg"
//             alt="Nepal temple with Himalayan mountains"
//             className="h-full w-full object-cover object-[25%_center]"
//           />

//           {/* stripes */}
//           <span className="absolute -top-2 bottom-[-8px] left-[60%] w-[2%] -skew-x-[19deg] bg-white" />
//           <span className="absolute -top-2 bottom-[-8px] left-[76%] w-[2%] -skew-x-[19deg] bg-white" />
//           <span className="absolute -top-2 bottom-[-8px] left-[93%] w-[2%] -skew-x-[19deg] bg-white" />
//         </div>

//         {/* Scroll indicator */}
//         <div className="mt-6 flex justify-center">
//           <a href="#next" className="group flex flex-col items-center font-marcellus text-sm text-black">
//             <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black transition-transform duration-300 group-hover:translate-y-1">
//               <svg width="12" height="16" viewBox="0 0 12 16" fill="none" className="-mt-3">
//                 <path d="M6 0v14M1 9l5 5 5-5" stroke="black" strokeWidth="1" />
//               </svg>
//             </span>
//             <span className="-mt-5 bg-white px-1">Scroll</span>
//           </a>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Hero



import React, { useRef } from 'react'

const headingSize = 'text-[clamp(2.35rem,6.6vw,6rem)] leading-[1.05]'

const Hero = () => {
  const sectionRef = useRef(null)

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
      // Fallback: nothing after the hero yet, scroll past it
      window.scrollTo({ top: hero.offsetTop + hero.offsetHeight, behavior })
    }
  }

  return (
    <section ref={sectionRef} className="w-full bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-24 pt-2 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading + side paragraph */}
        <div className="marcellus-regular font-medium">
          <h1 className={`${headingSize} text-black`}>Discover The Natural Beauty</h1>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-8">
            <h1 className={`${headingSize} shrink-0 text-black`}>with Able Travels</h1>
            <p className="max-w-md pb-1 font-serif text-sm leading-[1.6] text-gray-500 sm:text-base lg:max-w-[34rem] lg:pb-3 xl:text-[16.5px]">
              Known for its breathtaking natural scenery, rich culture, and majestic mountains,
              Nepal is often referred to as the <span className="text-[#04653b]">Land of the Himalayas</span> and <span className="text-[#04653b]">the "Roof of the World"</span>.
            </p>
          </div>
        </div>

        {/* Image with slanted white stripes */}
        <div className="relative mt-6 h-[240px] w-full overflow-hidden sm:h-[340px] md:h-[400px] lg:mt-8 lg:h-[460px] xl:h-[520px]">
          <img
            src="/images/hero.jpg"
            alt="Nepal temple with Himalayan mountains"
            className="h-full w-full object-cover object-[25%_center]"
          />

          {/* stripes */}
          <span className="absolute -top-2 bottom-[-8px] left-[60%] w-[2%] -skew-x-[19deg] bg-white" />
          <span className="absolute -top-2 bottom-[-8px] left-[76%] w-[2%] -skew-x-[19deg] bg-white" />
          <span className="absolute -top-2 bottom-[-8px] left-[93%] w-[2%] -skew-x-[19deg] bg-white" />
        </div>

        {/* Scroll indicator */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={scrollToNext}
            aria-label="Scroll to next section"
            className="group flex flex-col items-center font-marcellus text-sm cursor-pointer text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04653b] focus-visible:ring-offset-2"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black pb-2.5 transition-transform duration-300 group-hover:translate-y-1">
              <svg width="12" height="16" viewBox="0 0 12 16" fill="none" aria-hidden="true">
                <path d="M6 0v14M1 9l5 5 5-5" stroke="black" strokeWidth="1" />
              </svg>
            </span>
            <span className="-mt-3 bg-white px-1">Scroll</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero