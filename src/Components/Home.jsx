import { useGSAP } from '@gsap/react';
import man from '../assets/man.png';
import { Typewriter } from 'react-simple-typewriter'
import gsap from 'gsap';
function Home() {

  useGSAP(() => {
    let tl1 = gsap.timeline();
    tl1.from("#line1", {
      y:100,
      duration:1,
      opacity:0
    });
    tl1.from("#line2", {
      y:80,
      duration:1,
      opacity:0
    });
    tl1.from("#line3", {
      y:80,
      duration:1,
      opacity:0
    });
    gsap.from(".manImage", {
      x:200,
      duration:1,
      opacity:0
    })
  })

  return (
    <div id='home' className='w-full flex md:flex-row flex-col-reverse min-h-screen md:h-screen'>
        <div className="md:w-[50%] w-[100%] md:h-[100vh] h-[60vh]">
          <div className='md:text-[2vmax] text-[3vmax] w-fit mx-auto md:mt-[140px] mt-[50px] text-white'>
            <h2 className='text-[0.9em]' id='line1'>IM</h2>
            <h2 className='text-[2em] bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-white' id='line2'>M.MUNEER HUSSAIN</h2>
            <h2 id='line3'>
              <Typewriter
                words={['WEB DEVELOPER', 'SOFTWARE DEVELOPER', 'EDITOR']}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={800}
              />
            </h2>
            <a href="#contact">
              <button className='bg-cyan-500 mt-5 px-3 py-2 rounded-lg text-xl border-black border-2 hover:border-cyan-500 hover:border-2 hover:bg-black transition-all duration-300'>HIRE ME</button>
            </a>
          </div>
        </div>
        <div className="md:w-[50%] w-[100%] flex justify-center items-center h-[100vh]">
          <img className='manImage w-[60%] filter drop-shadow-[0_0_25px_rgba(50,210,248,0.7)]' src={man} alt="M.Muneer Hussain - Web Developer" loading="lazy" />
        </div>
    </div>
  )
}

export default Home