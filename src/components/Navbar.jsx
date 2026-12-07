import React, { useState } from 'react'

const links = ['Tours', 'Packages',  'Services']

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

  return (
    <header className="relative z-50 w-full bg-white marcellus-regular ">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Logo + Brand Name */}
        <a href="#" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="Able Travels Logo" className="h-14 w-auto sm:h-16 lg:h-[4.5rem]" />
          
        </a>

        {/* Desktop / tablet links */}
        <ul className="hidden items-center gap-6 font-medium text-[17px] text-gray-600 md:flex lg:gap-8 tracking-wide">
          {links.map((link) => (
            <li key={link}>
              <a href="#" className="transition-colors hover:text-[#e58c0c]">
                {link}
              </a>
            </li>
          ))}

          {/* Desktop Explore Dropdown */}
          <li 
            className="relative"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
            <button 
              className="flex items-center gap-1 transition-colors hover:text-[#e58c0c]"
              onClick={() => setExploreOpen(!exploreOpen)}
            >
              Explore
              <svg 
                className={`h-4 w-4 transition-transform duration-200 ${exploreOpen ? 'rotate-180' : ''}`} 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            <div 
              className={`absolute left-0 top-full mt-2 w-48 rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-300 ring-opacity-5 transition-all duration-200 ${
                exploreOpen ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-2'
              }`}
            >
              <ul className="flex flex-col">
                {exploreLinks.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href} 
                      className="block px-4 py-2 text-[16px] text-gray-00 hover:bg-gray-50 hover:text-[#053a8a]"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>

        {/* Desktop / tablet CTA Button */}
        <a
          href="#"
          className="hidden bg-[#e58c0c] px-8 py-2.5 font-semibold text-[18px] text-white transition-colors hover:bg-[#c97b0a] md:inline-block lg:px-8"
        >
          Plan Your Trip
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span className={`h-[2px] w-6 bg-black transition-all duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-[2px] w-6 bg-black transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`h-[2px] w-6 bg-black transition-all duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 md:hidden ${
          open ? 'max-h-[500px] opacity-100' : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 py-4 font-marcellus text-gray-600">
          {links.map((link) => (
            <li key={link}>
              <a href="#" onClick={() => setOpen(false)} className="block py-2 hover:text-[#e58c0c]">
                {link}
              </a>
            </li>
          ))}

          {/* Mobile Explore Accordion */}
          <li>
            <button 
              onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
              className="flex w-full items-center justify-between py-2 hover:text-[#e58c0c]"
            >
              Explore
              <svg 
                className={`h-4 w-4 transition-transform duration-200 ${mobileExploreOpen ? 'rotate-180' : ''}`} 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className={`overflow-hidden pl-4 transition-all duration-300 ${mobileExploreOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
              <ul className="flex flex-col border-l border-gray-200 py-1">
                {exploreLinks.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} onClick={() => setOpen(false)} className="block py-2 pl-3 text-sm hover:text-[#053a8a]">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>

          <li className="pt-2">
            <a href="#" className="block bg-[#e58c0c] py-3 text-center text-white transition-colors hover:bg-[#c97b0a]">
              Plan Your Trip
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar