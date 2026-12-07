import React from 'react'

const SunriseIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" className="h-6 w-6 sm:h-7 sm:w-7">
    <path d="M10 18a6 6 0 0 1 12 0" />
    <path d="M16 6v3M6.5 10l2 2M25.5 10l-2 2M4 18h2M26 18h2" />
    <path d="M6 22h20M9 26h14" />
  </svg>
)

const TrekIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7">
    <path d="M3 25l8-13 5 7 3-4 10 10H3z" />
    <path d="M9.5 15.5l1.5 1.5 2-2" />
  </svg>
)

const HouseIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 sm:h-7 sm:w-7">
    <path d="M5 14L16 5l11 9v13H5V14z" />
    <path d="M12 27v-8h3v8M17 19h3v3h-3zM12 14h3v3h-3zM17 14h3v3h-3z" />
  </svg>
)

const features = [
  { label: 'Himalayan Views', icon: <SunriseIcon /> },
  { label: 'Trek & Hike', icon: <TrekIcon /> },
  { label: 'Accommodation', icon: <HouseIcon /> },
]

const Organizeyourtrip = () => {
  return (
    <section className="w-full overflow-hidden bg-[#04653b] py-12 text-white sm:py-16 lg:py-24 marcellus-regular ">
      <div className="pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))]">
        {/* Heading */}
        <h2 className="pr-5 marcellus-regular text-[clamp(2.25rem,4.4vw,4.5rem)] leading-tight sm:pr-8 lg:pr-0">
          We Organize Your Trip
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-stretch lg:gap-8 xl:gap-12">
          {/* Text + button */}
          <div className="flex flex-col items-start pr-5 sm:pr-8 lg:pr-0">
            <p className="max-w-xl font-serif text-base leading-relaxed sm:text-lg xl:text-xl xl:leading-[1.85]">
              Nepal is a Himalayan country in South Asia, home to eight of the world's ten highest peaks, including
              Mount Everest. Known for its breathtaking mountain scenery, vibrant culture, and ancient temples, Nepal
              is often referred to as the "Land of the Himalayas."
            </p>

            <a
              href="#"
              className="mt-8 inline-block bg-[#e58c0c] px-8 py-2.5 font-marcellus font-semibold text-base transition-colors hover:bg-[#c97b0a] lg:mt-auto lg:text-[18px]"
            >
              See Offer
            </a>
          </div>

          {/* Image with slanted edge + blue stripe */}
          <div className="relative h-[280px] sm:h-[340px] lg:h-auto lg:min-h-[280px] xl:min-h-[330px]">
            {/* blue stripe */}
            <div
              className="absolute inset-0 bg-[#e58c0c]"
              style={{ clipPath: 'polygon(11% 0, 14.5% 0, 3.5% 100%, 0 100%)' }}
            />

            {/* image */}
            <div
              className="absolute inset-0"
              style={{ clipPath: 'polygon(14.5% 0, 100% 0, 100% 100%, 3.5% 100%)' }}
            >
              <img
                src="/images/img1.jpg"
                alt="Nepal lake and mountains"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10" />
            </div>

            {/* icons */}
            <ul className="absolute inset-0 flex items-start justify-around gap-1 pl-[14%] pr-3 pt-[18%] sm:pr-6 lg:pt-[16%]">
              {features.map((item) => (
                <li key={item.label} className="flex flex-col items-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-[2px] sm:h-16 sm:w-16 lg:h-[76px] lg:w-[76px]">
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