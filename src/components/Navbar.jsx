// import React, { useState } from 'react'

// const links = ['Tours', 'Packages',  'Services']

// const exploreLinks = [
//   { name: 'Blog', href: '#blog' },
//   { name: 'Hotels', href: '#hotels' },
//   { name: 'Review', href: '#review' },
//   { name: 'Contact Us', href: '#contact' },
// ]

// const Navbar = () => {
//   const [open, setOpen] = useState(false)
//   const [exploreOpen, setExploreOpen] = useState(false)
//   const [mobileExploreOpen, setMobileExploreOpen] = useState(false)

//   return (
//     <header className="relative z-50 w-full bg-white marcellus-regular ">
//       <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
//         {/* Logo + Brand Name */}
//         <a href="#" className="flex items-center gap-3">
//           <img src="/images/logo.png" alt="Able Travels Logo" className="h-14 w-auto sm:h-16 lg:h-[4.5rem]" />
          
//         </a>

//         {/* Desktop / tablet links */}
//         <ul className="hidden items-center gap-6 font-medium text-[17px] text-gray-600 md:flex lg:gap-8 tracking-wide">
//           {links.map((link) => (
//             <li key={link}>
//               <a href="#" className="transition-colors hover:text-[#e58c0c]">
//                 {link}
//               </a>
//             </li>
//           ))}

//           {/* Desktop Explore Dropdown */}
//           <li 
//             className="relative"
//             onMouseEnter={() => setExploreOpen(true)}
//             onMouseLeave={() => setExploreOpen(false)}
//           >
//             <button 
//               className="flex items-center gap-1 transition-colors hover:text-[#e58c0c]"
//               onClick={() => setExploreOpen(!exploreOpen)}
//             >
//               Explore
//               <svg 
//                 className={`h-4 w-4 transition-transform duration-200 ${exploreOpen ? 'rotate-180' : ''}`} 
//                 fill="none" viewBox="0 0 24 24" stroke="currentColor"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
//               </svg>
//             </button>

//             {/* Dropdown Menu */}
//             <div 
//               className={`absolute left-0 top-full mt-2 w-48 rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-300 ring-opacity-5 transition-all duration-200 ${
//                 exploreOpen ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-2'
//               }`}
//             >
//               <ul className="flex flex-col">
//                 {exploreLinks.map((item) => (
//                   <li key={item.name}>
//                     <a 
//                       href={item.href} 
//                       className="block px-4 py-2 text-[16px] text-gray-00 hover:bg-gray-50 hover:text-[#053a8a]"
//                     >
//                       {item.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </li>
//         </ul>

//         {/* Desktop / tablet CTA Button */}
//         <a
//           href="#"
//           className="hidden bg-[#e58c0c] px-8 py-2.5 font-semibold text-[18px] text-white transition-colors hover:bg-[#c97b0a] md:inline-block lg:px-8"
//         >
//           Plan Your Trip
//         </a>

//         {/* Mobile hamburger */}
//         <button
//           onClick={() => setOpen(!open)}
//           aria-label="Toggle menu"
//           className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
//         >
//           <span className={`h-[2px] w-6 bg-black transition-all duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
//           <span className={`h-[2px] w-6 bg-black transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
//           <span className={`h-[2px] w-6 bg-black transition-all duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
//         </button>
//       </nav>

//       {/* Mobile menu */}
//       <div
//         className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 md:hidden ${
//           open ? 'max-h-[500px] opacity-100' : 'max-h-0 border-transparent opacity-0'
//         }`}
//       >
//         <ul className="flex flex-col gap-1 px-5 py-4 font-marcellus text-gray-600">
//           {links.map((link) => (
//             <li key={link}>
//               <a href="#" onClick={() => setOpen(false)} className="block py-2 hover:text-[#e58c0c]">
//                 {link}
//               </a>
//             </li>
//           ))}

//           {/* Mobile Explore Accordion */}
//           <li>
//             <button 
//               onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
//               className="flex w-full items-center justify-between py-2 hover:text-[#e58c0c]"
//             >
//               Explore
//               <svg 
//                 className={`h-4 w-4 transition-transform duration-200 ${mobileExploreOpen ? 'rotate-180' : ''}`} 
//                 fill="none" viewBox="0 0 24 24" stroke="currentColor"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
//               </svg>
//             </button>
//             <div className={`overflow-hidden pl-4 transition-all duration-300 ${mobileExploreOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
//               <ul className="flex flex-col border-l border-gray-200 py-1">
//                 {exploreLinks.map((item) => (
//                   <li key={item.name}>
//                     <a href={item.href} onClick={() => setOpen(false)} className="block py-2 pl-3 text-sm hover:text-[#053a8a]">
//                       {item.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </li>

//           <li className="pt-2">
//             <a href="#" className="block bg-[#e58c0c] py-3 text-center text-white transition-colors hover:bg-[#c97b0a]">
//               Plan Your Trip
//             </a>
//           </li>
//         </ul>
//       </div>
//     </header>
//   )
// }

// export default Navbar

import React, { useState, useRef, useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const links = ['Tours', 'Packages', 'Services']

const exploreLinks = [
  { name: 'Blog', href: '#blog' },
  { name: 'Hotels', href: '#hotels' },
  { name: 'Review', href: '#review' },
  { name: 'Contact Us', href: '#contact' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false)

  const headerRef = useRef(null)
  const panelRef = useRef(null)
  const exploreRef = useRef(null)
  const tl = useRef(null)

  // Navbar entrance: replays every time the navbar comes back into view
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(headerRef)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const entrance = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .from('[data-nav-logo]', { x: -30, opacity: 0, duration: 0.8 })
        .from(
          '[data-nav-link]',
          { y: -20, opacity: 0, duration: 0.6, stagger: 0.08 },
          '-=0.5'
        )
        .from('[data-nav-cta]', { x: 30, opacity: 0, duration: 0.8 }, '-=0.5')
        .from(
          '[data-nav-burger]',
          { scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out(1.7)' },
          '-=0.8'
        )

      const play = () => entrance.restart()
      const reset = () => entrance.pause(0)

      ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 90%',
        end: 'bottom top',
        onEnter: play,
        onEnterBack: play,
        onLeave: reset,
        onLeaveBack: reset,
      })
    })

    return () => mm.revert()
  }, [])

  // Build the mobile slide-in timeline once
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(panelRef.current, { xPercent: 100, visibility: 'hidden' })
      gsap.set(exploreRef.current, { height: 0 })

      tl.current = gsap
        .timeline({ paused: true })
        .set(panelRef.current, { visibility: 'visible' })
        .to(panelRef.current, { xPercent: 0, duration: 0.6, ease: 'power3.inOut' })
        .from(
          '[data-menu-item]',
          { x: 40, opacity: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out' },
          '-=0.25'
        )
    }, panelRef)

    return () => ctx.revert()
  }, [])

  // Open / close the panel + lock body scroll
  useEffect(() => {
    if (!tl.current) return
    if (open) {
      tl.current.timeScale(1).play()
    } else {
      tl.current.timeScale(1.4).reverse()
      setMobileExploreOpen(false)
    }
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Animate the mobile Explore accordion
  useEffect(() => {
    gsap.to(exploreRef.current, {
      height: mobileExploreOpen ? 'auto' : 0,
      duration: 0.4,
      ease: 'power2.out',
    })
  }, [mobileExploreOpen])

  // Close on Escape and when resizing up to desktop
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => e.matches && setOpen(false)

    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
    }
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header ref={headerRef} className="relative z-50 w-full bg-white marcellus-regular">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Logo */}
        <a href="#" data-nav-logo className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Able Travels Logo"
            className="h-14 w-auto sm:h-16 lg:h-[4.5rem]"
          />
        </a>

        {/* Desktop / tablet links */}
        <ul className="hidden items-center gap-6 text-[17px] font-medium tracking-wide text-gray-600 md:flex lg:gap-8">
          {links.map((link) => (
            <li key={link} data-nav-link>
              <a href="#" className="transition-colors hover:text-[#e58c0c]">
                {link}
              </a>
            </li>
          ))}

          {/* Desktop Explore Dropdown */}
          <li
            data-nav-link
            className="relative"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
            <button
              className="flex items-center gap-1 transition-colors hover:text-[#e58c0c]"
              onClick={() => setExploreOpen(!exploreOpen)}
              aria-expanded={exploreOpen}
            >
              Explore
              <svg
                className={`h-4 w-4 transition-transform duration-200 ${exploreOpen ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* pt-2 (instead of mt-2) keeps hover alive between button and menu */}
            <div
              className={`absolute left-0 top-full pt-2 transition-all duration-200 ${
                exploreOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
              }`}
            >
              <ul className="w-48 rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-300">
                {exploreLinks.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="block px-4 py-2 text-[16px] text-gray-700 hover:bg-gray-50 hover:text-[#e58c0c]"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>

        {/* Desktop / tablet CTA */}
        <a
          href="#"
          data-nav-cta
          className="hidden bg-[#e58c0c] px-8 py-2.5 text-[18px] font-semibold text-white transition-colors hover:bg-[#c97b0a] md:inline-block"
        >
          Plan Your Trip
        </a>

        {/* Mobile hamburger */}
        <button
          data-nav-burger
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span className="h-[2px] w-6 bg-black" />
          <span className="h-[2px] w-6 bg-black" />
          <span className="h-[2px] w-6 bg-black" />
        </button>
      </nav>

      {/* Full-screen mobile menu (slides in from right) */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="fixed inset-0 z-[60] h-[100dvh] w-full bg-white md:hidden"
      >
        <div className="flex h-full flex-col overflow-y-auto">
          {/* Top bar: logo + close */}
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <a href="#" onClick={closeMenu} data-menu-item>
              <img src="/images/logo.png" alt="Able Travels Logo" className="h-14 w-auto sm:h-16" />
            </a>
            <button
              onClick={closeMenu}
              aria-label="Close menu"
              data-menu-item
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-gray-100"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Links */}
          <ul className="flex flex-1 flex-col px-5 pt-6 text-2xl text-gray-700 sm:px-8 sm:text-3xl">
            {links.map((link) => (
              <li key={link} data-menu-item className="border-b border-gray-100">
                <a href="#" onClick={closeMenu} className="block py-4 transition-colors hover:text-[#e58c0c]">
                  {link}
                </a>
              </li>
            ))}

            {/* Explore accordion */}
            <li data-menu-item className="border-b border-gray-100">
              <button
                onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
                aria-expanded={mobileExploreOpen}
                className="flex w-full items-center justify-between py-4 transition-colors hover:text-[#e58c0c]"
              >
                Explore
                <svg
                  className={`h-5 w-5 transition-transform duration-300 ${mobileExploreOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div ref={exploreRef} className="overflow-hidden">
                <ul className="mb-3 ml-1 flex flex-col border-l-2 border-[#e58c0c]/40">
                  {exploreLinks.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="block py-2 pl-4 text-lg text-gray-600 hover:text-[#e58c0c]"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>

          {/* CTA pinned to bottom */}
          <div data-menu-item className="px-5 pb-8 pt-6 sm:px-8">
            <a
              href="#"
              onClick={closeMenu}
              className="block bg-[#e58c0c] py-4 text-center text-lg font-semibold text-white transition-colors hover:bg-[#c97b0a]"
            >
              Plan Your Trip
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar