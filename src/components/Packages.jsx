import React from 'react'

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

export const Packages = () => {
  return (
    <section className="w-full bg-white marcellus-regular">
      {/* Navy header */}
      <div className="bg-[#04653b] px-5 pt-12 pb-8 sm:px-8 sm:pt-24 sm:pb-24 lg:px-12 xl:px-16">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-marcellus text-[clamp(2rem,4.2vw,3.75rem)] leading-tight text-white">
            Explore Popular Destinations
          </h2>
          <a
            href="#"
            className="inline-block self-start bg-[#e58c0c] px-8 py-3 font-semibold text-base text-white transition-colors hover:bg-[#c97b0a] sm:self-auto lg:text-[18px]"
          >
            Explore More
          </a>
        </div>
      </div>

      {/* Cards (navy band ends at the bottom of the first image) */}
      <div className="relative [--img:210px] sm:[--img:260px] lg:[--img:250px] xl:[--img:300px]">
        <div className="absolute inset-x-0 top-0 h-[calc(1rem+var(--img))] bg-[#04653b]" />

        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-5 pb-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:gap-8 lg:px-12 lg:pb-20 xl:px-16">
          {destinations.map((item) => (
            <article
              key={item.title}
              className="bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,0.10)]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[var(--img)] w-full object-cover"
              />

              <div className="px-0 pt-4 pb-2">
                <h3 className="font-marcellus text-xl text-black sm:text-2xl">{item.title}</h3>
                <p className="mt-3 font-serif text-base leading-snug text-gray-500 sm:text-lg">
                  {item.text}...{' '}
                  <a href="#" className="text-[#e58c0c] hover:underline">
                    Read More
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages