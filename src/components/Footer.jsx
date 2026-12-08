// const LINK_GROUPS = [
//   {
//     title: "Accomodation",
//     links: ["Destinations", "Features", "Price", "Activities"],
//   },
//   {
//     title: "Contact Us",
//     links: ["Help Center", "Testimony", "Contact", "FAQs"],
//   },
//   {
//     title: "About Us",
//     links: ["About Us", "Developers", "Privacy Policy", "Support Center"],
//   },
// ];



// const icons = {
//   facebook: (
//     <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8h3.1z" />
//   ),
//   instagram: (
//     <>
//       <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
//       <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
//       <circle cx="16.8" cy="7.2" r="1.1" />
//     </>
//   ),
//   twitter: (
//     <path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4.1 4.1 0 00-7 3.700C8.5 8.9 5.5 7.3 3.5 4.800c-1.1 1.9-.5 4.3 1.2 5.5-.7 0-1.3-.2-1.8-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.800A8.2 8.2 0 012 18.4 11.6 11.6 0 008.3 20.200c7.5 0 11.7-6.3 11.4-12 .8-.6 1.5-1.3 2.1-2.300z" />
//   ),
// };

// const SOCIALS = [
//   { name: "Facebook", href: "#", icon: icons.facebook },
//   { name: "Instagram", href: "#", icon: icons.instagram },
//   { name: "Twitter", href: "#", icon: icons.twitter },
// ];

// export default function Footer() {
//   return (
//     <footer
//       className="w-full bg-[#04653b] text-white"
//       style={{ fontFamily: "'Marcellus', serif" }}
//     >
//       <div className="mx-auto max-w-[1400px] px-5 pt-24  sm:px-8 lg:px-12 xl:px-16">
//         <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.9fr_1fr_1fr_1fr] lg:gap-x-8">
//           {/* Brand */}
//           <div className="col-span-2 md:col-span-3 lg:col-span-1">
//            <img src="/images/logo.png" alt="Able Travels Logo" className="h-24 w-24 bg-white" />
//             <p className="mt-6 max-w-sm text-[15px] leading-7 text-slate-200">
//               Place where you can dive, snorkel, relax, experience traditional
//               culture and see the beauty of nature both above and underwater
//             </p>

//             <div className="mt-7 flex gap-5 sm:gap-6">
//               {SOCIALS.map((s) => (
//                 <a
//                   key={s.name}
//                   href={s.href}
//                   aria-label={s.name}
//                   className="flex h-12 w-12 items-center justify-center border border-slate-500 text-slate-200 transition hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3F96EE]"
//                 >
//                   <svg viewBox="0 0 24 24" className="h-[24px] w-[24px] fill-current" aria-hidden="true">
//                     {s.icon}
//                   </svg>
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Link columns */}
//           {LINK_GROUPS.map((group) => (
//             <nav key={group.title} aria-label={group.title}>
//               <h3 className="text-xl font-bold text-white sm:text-[22px]">
//                 {group.title}
//               </h3>
//               <ul className="mt-4 space-y-3">
//                 {group.links.map((link) => (
//                   <li key={link}>
//                     <a
//                       href="#"
//                       className="text-lg text-slate-200 transition hover:text-white"
//                     >
//                       {link}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </nav>
//           ))}
//         </div>

//         {/* Bottom bar */}
//         {/* Bottom bar */}
// <div className="mt-10 border-t border-white/10 py-7 text-center lg:mt-12">
//   <p className="text-lg text-white sm:text-xl">
//     All rights reserved @AbleTravels 2026.
//   </p>
//   <p className="mt-2 text-sm text-slate-200 sm:text-base">
//     Crafted by:{" "}
//     <a
//       href="https://sait.com.np/"
//       target="_blank"
//       rel="noopener noreferrer"
//       className="underline underline-offset-4 transition hover:text-[#e58c0c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3F96EE]"
//     >
//       S.A I.T Solution Nepal
//     </a>
//   </p>
// </div>
//       </div>
//     </footer>
//   );
// }


import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINK_GROUPS = [
  {
    title: "Accommodation",
    links: ["Destinations", "Features", "Price", "Activities"],
  },
  {
    title: "Contact Us",
    links: ["Help Center", "Testimony", "Contact", "FAQs"],
  },
  {
    title: "About Us",
    links: ["About Us", "Developers", "Privacy Policy", "Support Center"],
  },
];

const icons = {
  facebook: (
    <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8h3.1z" />
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.8" cy="7.2" r="1.1" />
    </>
  ),
  twitter: (
    <path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4.1 4.1 0 00-7 3.700C8.5 8.9 5.5 7.3 3.5 4.800c-1.1 1.9-.5 4.3 1.2 5.5-.7 0-1.3-.2-1.8-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.800A8.2 8.2 0 012 18.4 11.6 11.6 0 008.3 20.200c7.5 0 11.7-6.3 11.4-12 .8-.6 1.5-1.3 2.1-2.300z" />
  ),
};

const SOCIALS = [
  { name: "Facebook", href: "#", icon: icons.facebook },
  { name: "Instagram", href: "#", icon: icons.instagram },
  { name: "Twitter", href: "#", icon: icons.twitter },
];

export default function Footer() {
  const sectionRef = useRef(null);
  const brandRef = useRef(null);
  const bottomRef = useRef(null);

  /* ---------- Scroll-in entrance (plays once, never reverses) ---------- */
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    // Skipped entirely when the visitor prefers reduced motion
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Each block has its own trigger, so nothing animates while it's still off screen
      const watch = (trigger, tl, start) =>
        ScrollTrigger.create({
          trigger,
          start,
          once: true,
          onEnter: () => tl.play(),
        });

      /* Brand block: logo, text, social icons */
      const brandTl = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .from("[data-logo]", {
          scale: 0.6,
          rotate: -8,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.7)",
        })
        .from("[data-brand-text]", { y: 24, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(
          "[data-social]",
          { y: 24, scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.1, ease: "back.out(2)" },
          "-=0.5"
        );
      watch(brandRef.current, brandTl, "top 92%");

      /* Link columns: each column animates once as it reaches the screen */
      const colTimelines = new Map();
      const cols = gsap.utils.toArray("[data-col]");

      cols.forEach((col) => {
        const q = gsap.utils.selector(col);
        const tl = gsap
          .timeline({ paused: true, defaults: { ease: "power3.out" } })
          .from(q("[data-col-title]"), { y: 24, opacity: 0, duration: 0.7 })
          .from(
            q("[data-link]"),
            { x: -20, opacity: 0, duration: 0.6, stagger: 0.07 },
            "-=0.4"
          );
        colTimelines.set(col, tl);
      });

      // Batch so columns in the same row stagger left to right
      ScrollTrigger.batch(cols, {
        start: "top 92%",
        once: true,
        interval: 0.1,
        batchMax: 3,
        onEnter: (b) => b.forEach((el, i) => colTimelines.get(el).delay(i * 0.12).play()),
      });

      /* Bottom bar: divider draws itself, then the text rises */
      const bottomTl = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .from("[data-line]", {
          scaleX: 0,
          transformOrigin: "center center",
          duration: 1,
          ease: "power3.inOut",
        })
        .from("[data-bottom]", { y: 16, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.5");
      watch(bottomRef.current, bottomTl, "top 98%");
    });

    return () => mm.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="w-full overflow-x-clip bg-[#04653b] text-white"
      style={{ fontFamily: "'Marcellus', serif" }}
    >
      <div className="mx-auto max-w-[1400px] px-5 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24 xl:px-16 2xl:max-w-[1600px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.9fr_1fr_1fr_1fr] lg:gap-x-8">
          {/* Brand */}
          <div ref={brandRef} className="col-span-2 md:col-span-3 lg:col-span-1">
            <img
              data-logo
              src="/images/logo.png"
              alt="Able Travels Logo"
              loading="lazy"
              className="h-20 w-20 bg-white sm:h-24 sm:w-24"
            />
            <p
              data-brand-text
              className="mt-6 max-w-sm text-sm leading-7 text-slate-200 sm:text-[15px] 2xl:max-w-md 2xl:text-base"
            >
              Place where you can dive, snorkel, relax, experience traditional
              culture and see the beauty of nature both above and underwater
            </p>

            <div className="mt-7 flex gap-4 sm:gap-6">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  data-social
                  href={s.href}
                  aria-label={s.name}
                  className="group flex h-11 w-11 items-center justify-center border border-slate-400 text-slate-200 transition-colors duration-300 hover:border-[#e58c0c] hover:bg-[#e58c0c] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-12 sm:w-12"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[22px] w-[22px] fill-current transition-transform duration-300 group-hover:scale-110 sm:h-[24px] sm:w-[24px]"
                    aria-hidden="true"
                  >
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {LINK_GROUPS.map((group) => (
            <nav key={group.title} data-col aria-label={group.title}>
              <h3
                data-col-title
                className="text-lg font-bold text-white sm:text-xl lg:text-[22px]"
              >
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  // li is animated by GSAP; the link inside handles its own hover shift
                  <li key={link} data-link>
                    <a
                      href="#"
                      className="inline-block text-base text-slate-200 transition-all duration-300 hover:translate-x-1 hover:text-white sm:text-lg"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div ref={bottomRef} className="mt-10 lg:mt-12">
          <div data-line className="h-px w-full bg-white/15" />
          <div className="py-6 text-center sm:py-7">
            <p data-bottom className="text-base text-white sm:text-lg lg:text-xl">
              All rights reserved @AbleTravels 2026.
            </p>
            <p data-bottom className="mt-2 text-sm text-slate-200 sm:text-base">
              Crafted by:{" "}
              <a
                href="https://sait.com.np/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition hover:text-[#e58c0c] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                S.A I.T Solution Nepal
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}