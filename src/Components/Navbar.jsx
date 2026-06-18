  import { useState } from 'react';
  import { Link } from 'react-scroll';
  import { useGSAP } from '@gsap/react';
  import gsap from 'gsap';
  function Navbar() {
    
    useGSAP(() => {
      let tl = gsap.timeline();
      tl.from(".portfolio", {
        y:-100,
        duration:1,
        opacity:0
      });
      tl.from("ul a", {
        y:-100,
        duration:1,
        opacity:0,
        stagger:1
      })
    })

    const [hamburger, setHamburger] = useState(false);
    return (
      <div className="bg-black flex justify-between p-4 z-50 items-center fixed top-0 w-full">
        <h2 className="portfolio text-3xl font-bold bg-clip-text text-transparent z-50 bg-gradient-to-r from-cyan-300 to-white w-max">PORTFOLIO</h2>
        <ul className="text-white font-medium gap-5 h-[28px] md:flex hidden">
          <Link to="home" offset={-80} spy={true} smooth={true} duration={500} activeClass='border-b-[2px] border-white' className="navLink text-cyan-300 hover:border-b-[2px] cursor-pointer border-white">HOME</Link>
          <Link to="about" offset={-80} spy={true} smooth={true} duration={500} activeClass='border-b-[2px] border-white' className="navLink text-cyan-300 hover:border-b-[2px] cursor-pointer border-white">ABOUT</Link>
          <Link to="projects" offset={-80} spy={true} smooth={true} duration={500} activeClass='border-b-[2px] border-white' className="navLink text-cyan-300 hover:border-b-[2px] cursor-pointer border-white">PROJECTS</Link>
          <Link to="contact" offset={-80} spy={true} smooth={true} duration={500} activeClass='border-b-[2px] border-white' className="navLink text-cyan-300 hover:border-b-[2px] cursor-pointer border-white">CONTACT</Link>
        </ul>

        <div className='flex flex-col gap-[8px] cursor-pointer md:hidden z-50 relative' onClick={() => setHamburger(!hamburger)}>
          <div className={`w-[33px] border-white border transition-all duration-300 ${hamburger ? 'rotate-45 translate-y-[11px]' : ''}`}></div>
          <div className={`w-[33px] border-white border transition-all duration-300 ${hamburger ? 'opacity-0' : ''}`}></div>
          <div className={`w-[33px] border-white border transition-all duration-300 ${hamburger ? '-rotate-45 -translate-y-[11px]' : ''}`}></div>
        </div>

        <ul className={`text-white font-medium gap-7 flex md:hidden flex-col w-full fixed justify-start items-center pt-20 h-screen top-0 left-0 transition-transform duration-300 backdrop-blur-md bg-black/95 ease-linear z-40 ${hamburger ? 'translate-y-0' : '-translate-y-full'}`}>
          <Link onClick={() => setHamburger(false)} to="home" offset={-80} spy={true} smooth={true} duration={500} activeClass='border-b-[2px] border-white' className="text-cyan-300 hover:border-b-[2px] cursor-pointer border-white text-xl">HOME</Link>
          <Link onClick={() => setHamburger(false)} to="about" offset={-80} spy={true} smooth={true} duration={500} activeClass='border-b-[2px] border-white' className="text-cyan-300 hover:border-b-[2px] cursor-pointer border-white text-xl">ABOUT</Link>
          <Link onClick={() => setHamburger(false)} to="projects" offset={-80} spy={true} smooth={true} duration={500} activeClass='border-b-[2px] border-white' className="text-cyan-300 hover:border-b-[2px] cursor-pointer border-white text-xl">PROJECTS</Link>
          <Link onClick={() => setHamburger(false)} to="contact" offset={-80} spy={true} smooth={true} duration={500} activeClass='border-b-[2px] border-white' className="text-cyan-300 hover:border-b-[2px] cursor-pointer border-white text-xl">CONTACT</Link>
        </ul>
      </div>
    )
  }

  export default Navbar