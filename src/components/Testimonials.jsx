import { useEffect, useRef, useState } from "react";

/*
  Add this once in index.html (or your CSS) for the serif font used in the design:
  <link href="https://fonts.googleapis.com/css2?family=Marcellus&display=swap" rel="stylesheet" />
*/

const TESTIMONIALS = [
  {
    name: "Fandhitya Gio",
    role: "Russian Tourist",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 4,
    text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
  },
  {
    name: "Mamud Udin",
    role: "Russian Tourist",
    image: "https://i.pravatar.cc/150?img=33",
    rating: 4,
    text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
  },
  {
    name: "Setyaji Ramawah",
    role: "American Tourist",
    image: "https://i.pravatar.cc/150?img=15",
    rating: 5,
    text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
  },
  {
    name: "Sara Lindqvist",
    role: "Swedish Tourist",
    image: "https://i.pravatar.cc/150?img=47",
    rating: 5,
    text: "Planning my trip was effortless. I found hidden places I would never have discovered on my own, and every stay was exactly as described.",
  },
  {
    name: "Arjun Mehta",
    role: "Indian Tourist",
    image: "https://i.pravatar.cc/150?img=52",
    rating: 4,
    text: "Great selection of destinations and very reliable accommodations. Booking was quick and the support team answered all my questions.",
  },
];

/* Card width as % of the viewport, per breakpoint */
function useCardWidth() {
  const get = () => {
    if (typeof window === "undefined") return 33.333;
    const w = window.innerWidth;
    if (w >= 1024) return 33.333; // lg: 3 per view (side cards peek)
    if (w >= 768) return 50; // md: 2 per view
    if (w >= 480) return 70; // sm: 1 + peek
    return 86; // xs: 1 + peek
  };
  const [width, setWidth] = useState(get);
  useEffect(() => {
    const onResize = () => setWidth(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}

const Star = ({ filled }) => (
  <svg
    viewBox="0 0 20 20"
    className={`h-5 w-5 sm:h-[22px] sm:w-[22px] ${
      filled ? "fill-[#FBAA38]" : "fill-gray-200"
    }`}
    aria-hidden="true"
  >
    <path d="M10 1.5l2.6 5.3 5.9.85-4.25 4.15 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.65l5.9-.85L10 1.5z" />
  </svg>
);

const Arrow = ({ dir }) => (
  <svg
    viewBox="0 0 20 20"
    className="h-3.5 w-3.5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={dir === "left" ? "M12 4l-6 6 6 6" : "M8 4l6 6-6 6"} />
  </svg>
);

export default function Testimonials() {
  const [index, setIndex] = useState(1);
  const cardWidth = useCardWidth();
  const startX = useRef(null);
  const last = TESTIMONIALS.length - 1;

  const go = (i) => setIndex(Math.min(last, Math.max(0, i)));

  // Center the active card: (100 - width) / 2 minus the cards before it
  const translate = (100 - cardWidth) / 2 - index * cardWidth;

  const onPointerDown = (e) => (startX.current = e.clientX);
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const diff = e.clientX - startX.current;
    if (Math.abs(diff) > 50) go(index + (diff < 0 ? 1 : -1));
    startX.current = null;
  };

  return (
    <section
      className="w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
      style={{ fontFamily: "'Marcellus', serif" }}
    >
      {/* Header */}
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-start md:justify-between lg:px-12">
        <h2 className="max-w-xl text-4xl leading-[1.1] text-neutral-900 sm:text-5xl lg:text-[56px]">
          What Our Travelers Say About Us
        </h2>
        <button
          type="button"
          className="w-fit bg-[#e58c0c] px-8 py-3.5 text-lg text-white cursor-pointer transition hover:bg-[#c97b0a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3F96EE] focus-visible:ring-offset-2 md:mt-3"
        >
          See More
        </button>
      </div>

      {/* Slider */}
      <div className="relative mt-10 sm:mt-14">
        <div
          className="touch-pan-y select-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerLeave={() => (startX.current = null)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${translate}%)` }}
          >
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className="flex-none px-2 py-4 sm:px-3"
                style={{ width: `${cardWidth}%` }}
                aria-hidden={i !== index}
              >
                <article
                  className={`h-full rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.07)] transition-opacity duration-500 sm:p-6 ${
                    i === index ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <header className="flex items-center gap-4">
                    <img
                      src={t.image}
                      alt={t.name}
                      draggable="false"
                      className="h-14 w-14 flex-none rounded-full object-cover sm:h-16 sm:w-16"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate text-xl text-neutral-900 sm:text-2xl">
                        {t.name}
                      </h3>
                      <p className="truncate text-base text-neutral-400">
                        {t.role}
                      </p>
                    </div>
                  </header>

                  <p className="mt-5 text-base leading-7 text-neutral-700 sm:text-[17px]">
                    {t.text}
                  </p>

                  <div
                    className="mt-5 flex gap-1.5"
                    role="img"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} filled={n <= t.rating} />
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Side fades (desktop only) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-white to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-white to-transparent lg:block" />

        {/* Arrows */}
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous testimonial"
          className="absolute left-2 top-1/2 z-10 cursor-pointer flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:left-4 lg:left-[5%]"
        >
          <Arrow dir="left" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === last}
          aria-label="Next testimonial"
          className="absolute right-2 top-1/2 z-10 flex cursor-pointer h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:right-4 lg:right-[5%]"
        >
          <Arrow dir="right" />
        </button>
      </div>

      {/* Dots */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {TESTIMONIALS.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            aria-current={i === index}
            className={`rounded-full transition-all duration-300 ${
              i === index
                ? "h-3.5 w-3.5 bg-orange-500 hover:bg-orange-600"
                : "h-2.5 w-2.5 bg-gray-200 hover:bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}