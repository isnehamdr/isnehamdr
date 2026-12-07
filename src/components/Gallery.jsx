import React, { useRef, useState, useEffect } from 'react'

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

const Gallery = () => {
  const scroller = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = () => {
    const el = scroller.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const scrollByCard = (direction) => {
    const el = scroller.current
    if (!el || !el.firstElementChild) return
    const card = el.firstElementChild
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' })
  }

  return (
    <section className="w-full marcellus-regular overflow-hidden bg-[#04653b] py-12 text-white sm:py-16 lg:py-20">
      {/* Header */}
      <div className={`flex items-end justify-between gap-4 pr-5 sm:pr-8 lg:pr-12 xl:pr-[max(4rem,calc((100vw-1400px)/2+4rem))] ${leftPad}`}>
        <h2 className="font-marcellus text-[clamp(1.875rem,3.4vw,3.25rem)] leading-tight">
          Peace in The Beauty of
          <br className="hidden sm:block" /> Nepal
        </h2>

        <div className="flex shrink-0 gap-3 pb-1">
          <button
            onClick={() => scrollByCard(-1)}
            disabled={atStart}
            aria-label="Previous"
            className={`flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 cursor-pointer ${
              atStart ? 'cursor-default bg-[#04653b]/70 opacity-60' : 'bg-[#e58c0c] hover:bg-[#c97b0a]'
            }`}
          >
            <ArrowIcon dir="left" />
          </button>
          <button
            onClick={() => scrollByCard(1)}
            disabled={atEnd}
            aria-label="Next"
            className={`flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 cursor-pointer ${
              atEnd ? 'cursor-default bg-[#04653b]/70 opacity-60' : 'bg-[#e58c0c] hover:bg-[##c97b0a]'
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
        className={`mt-8 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto pr-5 pb-2 sm:gap-6 lg:mt-10 lg:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${leftPad} ${leftScrollPad}`}
      >
        {places.map((place, i) => (
          <article
            key={place.title}
            className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[38%] lg:w-[32%] xl:w-[30%]"
          >
            <img
              src={place.image}
              alt={place.title}
              className={`w-full object-cover ${
                i % 2 === 0
                  ? 'h-[260px] sm:h-[300px] lg:h-[380px] xl:h-[430px]'
                  : 'h-[200px] sm:h-[230px] lg:h-[290px] xl:h-[330px]'
              }`}
            />
            <div className="mt-3 flex items-start justify-between gap-3">
              <h3 className="font-serif text-base font-bold sm:text-lg lg:text-xl">{place.title}</h3>
              <p className="max-w-[48%] text-right font-serif text-xs leading-snug text-gray-400 sm:text-sm">
                {place.location}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Gallery