// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// /*
//   Add this once in index.html (or your CSS) for the serif font used in the design:
//   <link href="https://fonts.googleapis.com/css2?family=Marcellus&display=swap" rel="stylesheet" />
// */

// const TESTIMONIALS = [
//   {
//     name: "Fandhitya Gio",
//     role: "Russian Tourist",
//     image: "https://i.pravatar.cc/150?img=12",
//     rating: 4,
//     text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
//   },
//   {
//     name: "Mamud Udin",
//     role: "Russian Tourist",
//     image: "https://i.pravatar.cc/150?img=33",
//     rating: 4,
//     text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
//   },
//   {
//     name: "Setyaji Ramawah",
//     role: "American Tourist",
//     image: "https://i.pravatar.cc/150?img=15",
//     rating: 5,
//     text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
//   },
//   {
//     name: "Sara Lindqvist",
//     role: "Swedish Tourist",
//     image: "https://i.pravatar.cc/150?img=47",
//     rating: 5,
//     text: "Planning my trip was effortless. I found hidden places I would never have discovered on my own, and every stay was exactly as described.",
//   },
//   {
//     name: "Arjun Mehta",
//     role: "Indian Tourist",
//     image: "https://i.pravatar.cc/150?img=52",
//     rating: 4,
//     text: "Great selection of destinations and very reliable accommodations. Booking was quick and the support team answered all my questions.",
//   },
// ];

// const prefersReducedMotion = () =>
//   typeof window !== "undefined" &&
//   window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// /* Card width as % of the viewport, per breakpoint */
// function useCardWidth() {
//   const get = () => {
//     if (typeof window === "undefined") return 33.333;
//     const w = window.innerWidth;
//     if (w >= 2048) return 24; // very large screens: keep cards a sensible size
//     if (w >= 1536) return 28; // 2xl
//     if (w >= 1024) return 33.333; // lg: 3 per view (side cards peek)
//     if (w >= 768) return 50; // md: 2 per view
//     if (w >= 480) return 70; // sm: 1 + peek
//     return 86; // xs: 1 + peek
//   };
//   const [width, setWidth] = useState(get);
//   useEffect(() => {
//     const onResize = () => setWidth(get());
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);
//   return width;
// }

// const Star = ({ filled }) => (
//   <svg
//     data-star
//     viewBox="0 0 20 20"
//     className={`h-5 w-5 sm:h-[22px] sm:w-[22px] ${
//       filled ? "fill-[#FBAA38]" : "fill-gray-200"
//     }`}
//     aria-hidden="true"
//   >
//     <path d="M10 1.5l2.6 5.3 5.9.85-4.25 4.15 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.65l5.9-.85L10 1.5z" />
//   </svg>
// );

// const Arrow = ({ dir }) => (
//   <svg
//     viewBox="0 0 20 20"
//     className="h-3.5 w-3.5"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     aria-hidden="true"
//   >
//     <path d={dir === "left" ? "M12 4l-6 6 6 6" : "M8 4l6 6-6 6"} />
//   </svg>
// );

// // Splits text into words, each wrapped in a mask so it can slide up from below
// const MaskedWords = ({ text }) => {
//   const words = text.split(" ");
//   return words.map((word, i) => (
//     <span key={i}>
//       <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em] align-bottom">
//         <span data-word className="inline-block will-change-transform">
//           {word}
//         </span>
//       </span>
//       {i < words.length - 1 && " "}
//     </span>
//   ));
// };

// // The stars of one card pop in one after another
// const popStars = (root, index) => {
//   if (!root) return;
//   const stars = root.querySelectorAll(`[data-card="${index}"] [data-star]`);
//   gsap.fromTo(
//     stars,
//     { scale: 0, rotate: -90, transformOrigin: "50% 50%" },
//     {
//       scale: 1,
//       rotate: 0,
//       duration: 0.5,
//       stagger: 0.07,
//       ease: "back.out(2.5)",
//       overwrite: true,
//     }
//   );
// };

// export default function Testimonials() {
//   const [index, setIndex] = useState(1);
//   const cardWidth = useCardWidth();
//   const sectionRef = useRef(null);
//   const startX = useRef(null);
//   const currentRef = useRef(1);
//   const firstRender = useRef(true);
//   const last = TESTIMONIALS.length - 1;

//   currentRef.current = index;

//   const go = (i) => setIndex(Math.min(last, Math.max(0, i)));

//   // Center the active card: (100 - width) / 2 minus the cards before it
//   const translate = (100 - cardWidth) / 2 - index * cardWidth;

//   const onPointerDown = (e) => (startX.current = e.clientX);
//   const onPointerUp = (e) => {
//     if (startX.current === null) return;
//     const diff = e.clientX - startX.current;
//     if (Math.abs(diff) > 50) go(index + (diff < 0 ? 1 : -1));
//     startX.current = null;
//   };

//   const onKeyDown = (e) => {
//     if (e.key === "ArrowLeft") go(index - 1);
//     if (e.key === "ArrowRight") go(index + 1);
//   };

//   /* ---------- Scroll-in entrance (plays once, never reverses) ---------- */
//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia(sectionRef);

//     // Skipped entirely when the visitor prefers reduced motion
//     mm.add("(prefers-reduced-motion: no-preference)", () => {
//       const root = sectionRef.current;
//       const cards = gsap.utils.toArray("[data-card]");
//       const hiddenState = { y: 60, opacity: 0, scale: 0.92 };

//       // Header, button, dots and the active card's stars
//       const tl = gsap
//         .timeline({ paused: true, defaults: { ease: "power4.out" } })
//         .from("[data-word]", { yPercent: 110, duration: 1, stagger: 0.08 })
//         .from("[data-btn]", { x: 40, opacity: 0, duration: 0.8 }, "-=0.6")
//         .from("[data-dots]", { y: 16, opacity: 0, duration: 0.6 }, 0.9)
//         .add(() => popStars(root, currentRef.current), 1.3);

//       // Cards animate outward from the active one
//       const enter = () => {
//         tl.play();
//         gsap.fromTo(cards, hiddenState, {
//           y: 0,
//           opacity: 1,
//           scale: 1,
//           duration: 0.9,
//           delay: 0.3,
//           ease: "power3.out",
//           stagger: { each: 0.1, from: currentRef.current },
//           overwrite: true,
//         });
//       };

//       // Hidden before the first paint, so nothing flashes
//       gsap.set(cards, hiddenState);

//       ScrollTrigger.create({
//         trigger: root,
//         start: "top 75%",
//         once: true,
//         onEnter: enter,
//       });

//       return () => {
//         gsap.killTweensOf(cards);
//         gsap.killTweensOf(root.querySelectorAll("[data-star]"));
//       };
//     });

//     return () => mm.revert();
//   }, []);

//   /* ---------- Stars pop whenever the active slide changes ---------- */
//   useEffect(() => {
//     if (firstRender.current) {
//       firstRender.current = false;
//       return;
//     }
//     if (prefersReducedMotion()) return;
//     popStars(sectionRef.current, index);
//   }, [index]);

//   return (
//     <section
//       ref={sectionRef}
//       className="w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20 2xl:py-24"
//       style={{ fontFamily: "'Marcellus', serif" }}
//     >
//       {/* Header */}
//       <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-start md:justify-between md:gap-8 lg:px-12 xl:px-16 2xl:max-w-[1600px]">
//         <h2 className="max-w-xl text-[clamp(1.85rem,4.4vw,3.5rem)] leading-[1.1] text-neutral-900">
//           <MaskedWords text="What Our Travelers Say About Us" />
//         </h2>
//         <button
//           type="button"
//           data-btn
//           className="w-fit shrink-0 cursor-pointer bg-[#e58c0c] px-8 py-3 text-base text-white transition-colors hover:bg-[#c97b0a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e58c0c] focus-visible:ring-offset-2 sm:py-3.5 sm:text-lg md:mt-3"
//         >
//           See More
//         </button>
//       </div>

//       {/* Slider */}
//       <div className="relative mt-8 sm:mt-12 lg:mt-14">
//         <div
//           role="region"
//           aria-roledescription="carousel"
//           aria-label="Traveler testimonials"
//           tabIndex={0}
//           onKeyDown={onKeyDown}
//           className="touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-[#e58c0c]/60"
//           onPointerDown={onPointerDown}
//           onPointerUp={onPointerUp}
//           onPointerLeave={() => (startX.current = null)}
//         >
//           <div
//             className="flex transition-transform duration-500 ease-out"
//             style={{ transform: `translateX(${translate}%)` }}
//           >
//             {TESTIMONIALS.map((t, i) => (
//               // Wrapper is animated by GSAP; the article inside keeps its own active/dim opacity
//               <div
//                 key={t.name}
//                 data-card={i}
//                 className="flex-none px-2 py-4 sm:px-3"
//                 style={{ width: `${cardWidth}%` }}
//                 aria-hidden={i !== index}
//               >
//                 <article
//                   className={`h-full rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.07)] transition-opacity duration-500 sm:p-6 2xl:p-8 ${
//                     i === index ? "opacity-100" : "opacity-40"
//                   }`}
//                 >
//                   <header className="flex items-center gap-4">
//                     <img
//                       src={t.image}
//                       alt={t.name}
//                       draggable="false"
//                       loading="lazy"
//                       className="h-14 w-14 flex-none rounded-full object-cover sm:h-16 sm:w-16 2xl:h-[72px] 2xl:w-[72px]"
//                     />
//                     <div className="min-w-0">
//                       <h3 className="truncate text-xl text-neutral-900 sm:text-2xl">
//                         {t.name}
//                       </h3>
//                       <p className="truncate text-sm text-neutral-400 sm:text-base">
//                         {t.role}
//                       </p>
//                     </div>
//                   </header>

//                   <p className="mt-5 text-[15px] leading-7 text-neutral-700 sm:text-[17px] 2xl:text-lg 2xl:leading-8">
//                     {t.text}
//                   </p>

//                   <div
//                     className="mt-5 flex gap-1.5"
//                     role="img"
//                     aria-label={`${t.rating} out of 5 stars`}
//                   >
//                     {[1, 2, 3, 4, 5].map((n) => (
//                       <Star key={n} filled={n <= t.rating} />
//                     ))}
//                   </div>
//                 </article>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Side fades (desktop only) */}
//         <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-white to-transparent lg:block" />
//         <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-white to-transparent lg:block" />

//         {/* Arrows */}
//         <button
//           type="button"
//           onClick={() => go(index - 1)}
//           disabled={index === 0}
//           aria-label="Previous testimonial"
//           className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:left-4 sm:h-10 sm:w-10 lg:left-[5%]"
//         >
//           <Arrow dir="left" />
//         </button>
//         <button
//           type="button"
//           onClick={() => go(index + 1)}
//           disabled={index === last}
//           aria-label="Next testimonial"
//           className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:right-4 sm:h-10 sm:w-10 lg:right-[5%]"
//         >
//           <Arrow dir="right" />
//         </button>
//       </div>

//       {/* Dots */}
//       <div data-dots className="mt-6 flex items-center justify-center gap-2 sm:mt-8">
//         {TESTIMONIALS.map((t, i) => (
//           <button
//             key={t.name}
//             type="button"
//             onClick={() => go(i)}
//             aria-label={`Go to testimonial ${i + 1}`}
//             aria-current={i === index}
//             className={`cursor-pointer rounded-full transition-all duration-300 ${
//               i === index
//                 ? "h-3.5 w-3.5 bg-[#e58c0c] hover:bg-[#c97b0a]"
//                 : "h-2.5 w-2.5 bg-gray-200 hover:bg-gray-300"
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }


import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
  Add this once in index.html (or your CSS) for the serif font used in the design:
  <link href="https://fonts.googleapis.com/css2?family=Marcellus&display=swap" rel="stylesheet" />
*/


 const TESTIMONIALS = [
  {
    name: "Sujan Shrestha",
    role: "Trekker from Kathmandu",
    initial: "S",
    rating: 4,
    text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
  },
  {
    name: "Binod Tamang",
    role: "Tourist from Pokhara",
    initial: "B",
    rating: 4,
    text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
  },
  {
    name: "Anjali Gurung",
    role: "Traveler from Lalitpur",
    initial: "A",
    rating: 5,
    text: "This platform is very helpful because there are many beautiful destinations there and this platform really help me in finding beautiful destinations and also very good accommodations",
  },
  {
    name: "Prakriti Adhikari",
    role: "Tourist from Chitwan",
    initial: "P",
    rating: 5,
    text: "Planning my trip was effortless. I found hidden places I would never have discovered on my own, and every stay was exactly as described.",
  },
  {
    name: "Rajan Karki",
    role: "Traveler from Dharan",
    initial: "R",
    rating: 4,
    text: "Great selection of destinations and very reliable accommodations. Booking was quick and the support team answered all my questions.",
  },


];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Card width as % of the viewport, per breakpoint */
function useCardWidth() {
  const get = () => {
    if (typeof window === "undefined") return 33.333;
    const w = window.innerWidth;
    if (w >= 2048) return 24; // very large screens: keep cards a sensible size
    if (w >= 1536) return 28; // 2xl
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
    data-star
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

// Splits text into words, each wrapped in a mask so it can slide up from below
const MaskedWords = ({ text }) => {
  const words = text.split(" ");
  return words.map((word, i) => (
    <span key={i}>
      <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em] align-bottom">
        <span data-word className="inline-block will-change-transform">
          {word}
        </span>
      </span>
      {i < words.length - 1 && " "}
    </span>
  ));
};

// The stars of one card pop in one after another
const popStars = (root, index) => {
  if (!root) return;
  const stars = root.querySelectorAll(`[data-card="${index}"] [data-star]`);
  gsap.fromTo(
    stars,
    { scale: 0, rotate: -90, transformOrigin: "50% 50%" },
    {
      scale: 1,
      rotate: 0,
      duration: 0.5,
      stagger: 0.07,
      ease: "back.out(2.5)",
      overwrite: true,
    }
  );
};

export default function Testimonials() {
  const [index, setIndex] = useState(1);
  const cardWidth = useCardWidth();
  const sectionRef = useRef(null);
  const startX = useRef(null);
  const currentRef = useRef(1);
  const firstRender = useRef(true);
  const last = TESTIMONIALS.length - 1;

  currentRef.current = index;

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

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  /* ---------- Scroll-in entrance (plays once, never reverses) ---------- */
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    // Skipped entirely when the visitor prefers reduced motion
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = sectionRef.current;
      const cards = gsap.utils.toArray("[data-card]");
      const hiddenState = { y: 60, opacity: 0, scale: 0.92 };

      // Header, button, dots and the active card's stars
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "power4.out" } })
        .from("[data-word]", { yPercent: 110, duration: 1, stagger: 0.08 })
        .from("[data-btn]", { x: 40, opacity: 0, duration: 0.8 }, "-=0.6")
        .from("[data-dots]", { y: 16, opacity: 0, duration: 0.6 }, 0.9)
        .add(() => popStars(root, currentRef.current), 1.3);

      // Cards animate outward from the active one
      const enter = () => {
        tl.play();
        gsap.fromTo(cards, hiddenState, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          delay: 0.3,
          ease: "power3.out",
          stagger: { each: 0.1, from: currentRef.current },
          overwrite: true,
        });
      };

      // Hidden before the first paint, so nothing flashes
      gsap.set(cards, hiddenState);

      ScrollTrigger.create({
        trigger: root,
        start: "top 75%",
        once: true,
        onEnter: enter,
      });

      return () => {
        gsap.killTweensOf(cards);
        gsap.killTweensOf(root.querySelectorAll("[data-star]"));
      };
    });

    return () => mm.revert();
  }, []);

  /* ---------- Stars pop whenever the active slide changes ---------- */
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    popStars(sectionRef.current, index);
  }, [index]);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-24 2xl:py-28"
      style={{ fontFamily: "'Marcellus', serif" }}
    >
      {/* Header */}
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-start md:justify-between md:gap-8 lg:px-12">
        <h2 className="max-w-xl text-[clamp(1.85rem,4.4vw,3.5rem)] leading-[1.1] text-neutral-900">
          <MaskedWords text="What Our Travelers Say About Us" />
        </h2>
        <button
          type="button"
          data-btn
          className="w-fit shrink-0 cursor-pointer bg-[#e58c0c] px-8 py-3 text-base text-white transition-colors hover:bg-[#c97b0a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e58c0c] focus-visible:ring-offset-2 sm:py-3.5 sm:text-lg md:mt-3"
        >
          See More
        </button>
      </div>

      {/* Slider */}
      <div className="relative mt-8 lg:mt-10">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Traveler testimonials"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-[#e58c0c]/60"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerLeave={() => (startX.current = null)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${translate}%)` }}
          >
            {TESTIMONIALS.map((t, i) => (
              // Wrapper is animated by GSAP; the article inside keeps its own active/dim opacity
              <div
                key={t.name}
                data-card={i}
                className="flex-none px-2 py-4 sm:px-3"
                style={{ width: `${cardWidth}%` }}
                aria-hidden={i !== index}
              >
                <article
                  className={`h-full rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.07)] transition-opacity duration-500 sm:p-6 2xl:p-8 ${
                    i === index ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <header className="flex items-center gap-4">
                    {/* <img
                      src={t.image}
                      alt={t.name}
                      draggable="false"
                      loading="lazy"
                      className="h-14 w-14 flex-none rounded-full object-cover sm:h-16 sm:w-16 2xl:h-[72px] 2xl:w-[72px]"
                    /> */}
<div className="h-14 w-14 flex-none rounded-full object-cover sm:h-16 sm:w-16 2xl:h-[58px] 2xl:w-[58px] text-2xl bg-[#e58c0c] flex items-center justify-center text-white font-bold">
  {t.initial}
</div>


                    <div className="min-w-0">
                      <h3 className="truncate text-xl text-neutral-900 sm:text-2xl">
                        {t.name}
                      </h3>
                      <p className="truncate text-sm text-neutral-400 sm:text-base">
                        {t.role}
                      </p>
                    </div>
                  </header>

                  <p className="mt-5 text-[15px] leading-7 text-neutral-700 sm:text-[17px] 2xl:text-lg 2xl:leading-8">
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
          className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:left-4 sm:h-10 sm:w-10 lg:left-[5%]"
        >
          <Arrow dir="left" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === last}
          aria-label="Next testimonial"
          className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:right-4 sm:h-10 sm:w-10 lg:right-[5%]"
        >
          <Arrow dir="right" />
        </button>
      </div>

      {/* Dots */}
      <div data-dots className="mt-6 flex items-center justify-center gap-2 sm:mt-8">
        {TESTIMONIALS.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            aria-current={i === index}
            className={`cursor-pointer rounded-full transition-all duration-300 ${
              i === index
                ? "h-3.5 w-3.5 bg-[#e58c0c] hover:bg-[#c97b0a]"
                : "h-2.5 w-2.5 bg-gray-200 hover:bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}