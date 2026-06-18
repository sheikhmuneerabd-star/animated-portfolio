import { useState } from 'react';
import { Link } from 'react-scroll';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function Navbar() {
  useGSAP(() => {
    let tl = gsap.timeline();
    tl.from(".portfolio", {
      y: -100,
      duration: 1,
      opacity: 0
    });
    tl.from(".navLink", {
      y: -100,
      duration: 1,
      opacity: 0,
      stagger: 0.2
    })
  })

  const [hamburger, setHamburger] = useState(false);

  return (
    <>
      <nav className="bg-black flex justify-between px-4 py-3 z-50 items-center fixed top-0 left-0 right-0 w-full max-w-full">
        <h2 className="portfolio text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-white">
          PORTFOLIO
        </h2>

        {/* Desktop Menu */}
        <ul className="text-white font-medium gap-5 hidden md:flex">
          {['HOME', 'ABOUT', 'PROJECTS', 'CONTACT'].map((item) => (
            <Link 
              key={item}
              to={item.toLowerCase()} 
              offset={-80} 
              spy={true} 
              smooth={true} 
              duration={500}
              activeClass='border-b-2 border-white'
              className="navLink text-cyan-300 hover:border-b-2 border-white cursor-pointer"
            >
              {item}
            </Link>
          ))}
        </ul>

        {/* Hamburger Button */}
        <button 
          className="md:hidden z-50 p-2 cursor-pointer"
          onClick={() => setHamburger(!hamburger)}
        >
          <div className="flex flex-col gap-1.5">
            <div className={`w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
              hamburger ? 'rotate-45 translate-y-2' : ''
            }`} />
            <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${
              hamburger ? 'opacity-0' : ''
            }`} />
            <div className={`w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
              hamburger ? '-rotate-45 -translate-y-2' : ''
            }`} />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 flex md:hidden flex-col justify-center items-center gap-8 bg-black/95 backdrop-blur-md transition-transform duration-300 ease-in-out ${
        hamburger ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {['HOME', 'ABOUT', 'PROJECTS', 'CONTACT'].map((item) => (
          <Link
            key={item}
            to={item.toLowerCase()}
            offset={-80}
            spy={true}
            smooth={true}
            duration={500}
            onClick={() => setHamburger(false)}
            className="navLink text-2xl text-cyan-300 hover:text-white cursor-pointer transition-colors"
          >
            {item}
          </Link>
        ))}
      </div>
    </>
  )
}

export default Navbar