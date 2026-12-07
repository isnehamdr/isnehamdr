// import React from 'react'

// const Accommodation = () => {
//   return (
//     <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
//       <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
//         {/* Header */}
//         <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
//           <h2 className="font-marcellus text-[clamp(1.875rem,3.4vw,3.25rem)] leading-tight text-black">
//             Traditional Nepali Homestays
//             <br className="hidden sm:block" /> and Lodges in Nepal
//           </h2>
//           <a
//             href="#"
//             className="inline-block self-start bg-[#e58c0c] px-8 py-3 font-marcellus text-base text-white transition-colors hover:bg-[#2b78d4] sm:self-auto lg:text-lg"
//           >
//             Explore More
//           </a>
//         </div>

//         {/* Cards */}
//         <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:h-[420px] md:grid-cols-[1fr_3.2fr_1fr] lg:mt-10 lg:h-[520px] xl:h-[580px]">
//           {/* Left image */}
//           <div className="h-44 overflow-hidden sm:h-56 md:h-full">
//             <img
//               src="/images/img5.jpg"
//               alt="Traditional Nepali architecture"
//               className="h-full w-full object-cover"
//             />
//           </div>

//           {/* Center feature card */}
//           <div className="relative order-first col-span-2 h-[380px] overflow-hidden sm:h-[420px] md:order-none md:col-span-1 md:h-full">
//             <img
//               src="/images/img7.jpeg"
//               alt="Himalayan lodge"
//               className="h-full w-full object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

//             <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 lg:p-10">
//               <h3 className="font-serif text-lg font-semibold sm:text-xl lg:text-2xl">
//                 Operated by local families
//               </h3>
//               <p className="mt-2 max-w-2xl font-serif text-sm leading-relaxed text-white/90 sm:text-base lg:mt-3 lg:text-lg">
//                 Staying in Nepali accommodation that is owned and operated by local families provides a unique
//                 cultural experience at an affordable price. It really is the best way to enjoy Nepal.
//               </p>
//               <a
//                 href="#"
//                 className="mt-4 inline-flex items-center gap-2 border border-white/70 px-5 py-2 font-serif text-sm transition-colors hover:bg-white hover:text-black lg:mt-5 lg:text-base"
//               >
//                 Explore <span aria-hidden="true">→</span>
//               </a>
//             </div>
//           </div>

//           {/* Right image */}
//           <div className="h-44 overflow-hidden sm:h-56 md:h-full">
//             <img
//               src="/images/img6.avif"
//               alt="Nepali prayer flags and traditional carvings"
//               className="h-full w-full object-cover"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Accommodation


import React, { useEffect, useState } from 'react'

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

const Accommodation = () => {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = slides.length

  const prev = (current - 1 + total) % total
  const next = (current + 1) % total

  // Auto slide
  useEffect(() => {
    if (paused) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % total)
    }, INTERVAL)
    return () => clearInterval(id)
  }, [paused, total])

  const goTo = (i) => setCurrent((i + total) % total)

  return (
    <section className="w-full marcellus-regular bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-marcellus text-[clamp(1.875rem,3.4vw,3.25rem)] leading-tight text-black">
            Traditional Nepali Homestays
            <br className="hidden sm:block" /> and Lodges in Nepal
          </h2>
          <a
            href="#"
            className="inline-block self-start bg-[#e58c0c] px-8 py-3 font-marcellus text-base text-white transition-colors hover:bg-[#c97b0a] sm:self-auto lg:text-lg"
          >
            Explore More
          </a>
        </div>

        {/* Cards */}
        <div
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:h-[420px] md:grid-cols-[1fr_3.2fr_1fr] lg:mt-10 lg:h-[520px] xl:h-[580px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          {/* Left image (previous slide) */}
          <div className="relative h-44 overflow-hidden sm:h-56 md:h-full">
            {slides.map((s, i) => (
              <img
                key={s.image}
                src={s.image}
                alt={i === prev ? s.alt : ''}
                aria-hidden={i !== prev}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                  i === prev ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>

          {/* Center feature card */}
          <div className="relative order-first col-span-2 h-[380px] overflow-hidden sm:h-[420px] md:order-none md:col-span-1 md:h-full">
            {slides.map((s, i) => (
              <div
                key={s.image}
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

                <div className="absolute inset-x-0 bottom-0 p-5 pb-12 text-white sm:p-7 sm:pb-14 lg:p-10 lg:pb-16">
                  <h3 className="font-serif text-lg font-semibold sm:text-xl lg:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-2xl font-serif text-sm leading-relaxed text-white/90 sm:text-base lg:mt-3 lg:text-lg">
                    {s.text}
                  </p>
                  <a
                    href="#"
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
              className="absolute left-2 top-1/2 z-20 hidden cursor-pointer h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40 sm:flex lg:h-11 lg:w-11"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Next slide"
              className="absolute right-2 top-1/2 z-20 hidden cursor-pointer h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40 sm:flex lg:h-11 lg:w-11"
            >
              →
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 lg:bottom-6">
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
          </div>

          {/* Right image (next slide) */}
          <div className="relative h-44 overflow-hidden sm:h-56 md:h-full">
            {slides.map((s, i) => (
              <img
                key={s.image}
                src={s.image}
                alt={i === next ? s.alt : ''}
                aria-hidden={i !== next}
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