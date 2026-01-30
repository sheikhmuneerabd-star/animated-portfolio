import mern from '../assets/mern.png';
import java from '../assets/java.png';
import dsa from '../assets/dsa.png';
import Card from './Card';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';
gsap.registerPlugin(ScrollTrigger);
function About() {

  useGSAP(() => {
    gsap.from(".circle", {
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".circle",
        scroll:"body",
        scrub:2,
        start: "top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".line", {
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".line",
        scroll:"body",
        scrub:2,
        start: "top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".aboutHeading", {
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutHeading",
        scroll:"body",
        scrub:2,
        start: "top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".aboutUl", {
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutUl",
        scroll:"body",
        scrub:2,
        start: "top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".aboutRight", {
      x:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutRight",
        scroll:"body",
        scrub:2,
        start: "top 60%",
        end:"top 30%"
      }
    })
  })
  return (
    <div id='about' className='w-full min-h-screen md:h-screen md:mt-16 mt-0 md:p-0 p-3 flex md:flex-row items-center flex-col'>
      <div className='md:w-1/2 w-full min-h-screen flex justify-center items-center'>
        <div className='flex flex-col items-center'>
          <div className='w-[60px] h-[60px] bg-cyan-300 rounded-full shadow-lg shadow-cyan-300 circle'></div>
          <div className='w-1 h-[120px] bg-white line'></div>
          <div className='w-[60px] h-[60px] bg-cyan-300 rounded-full shadow-lg shadow-cyan-300 circle'></div>
          <div className='w-1 h-[120px] bg-white line'></div>
          <div className='w-[60px] h-[60px] bg-cyan-300 rounded-full shadow-lg shadow-cyan-300 circle'></div>
        </div>

        <div className='flex flex-col gap-8 md:ml-10 ml-5'>
          <div>
            <h2 className='bg-clip-text mb-1 text-transparent bg-gradient-to-r from-pink-400 to-white text-[35px] font-bold aboutHeading'>Personal Info</h2>
            <ul className="aboutUl">
              <li>
                <span className='text-teal-300 font-semibold'>NAME:</span> <span className='text-white font-semibold'>M.MUNEER HUSSAIN</span>
              </li>
              <li>
                <span className='text-teal-300 font-semibold'>AGE:</span> <span className='text-white font-semibold'>18 YEARS</span>
              </li>
              <li>
                <span className='text-teal-300 font-semibold'>GENDER:</span> <span className='text-white font-semibold'>MALE</span>
              </li>
              <li>
                <span className='text-teal-300 font-semibold'>LANGUAGE KNOWN:</span> <span className='text-white font-semibold'>URDU ENGLISH</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className='bg-clip-text mb-1 text-transparent bg-gradient-to-r from-pink-400 to-white text-[35px] font-bold aboutHeading'>Education</h2>
            <ul className="aboutUl">
              <li>
                <span className='text-teal-300 font-semibold'>DEGREE:</span> <span className='text-white font-semibold'>MATRIC</span>
              </li>
              <li>
                <span className='text-teal-300 font-semibold'>BRANCH:</span> <span className='text-white font-semibold'>COMPUTER SCIENCE & ENGINEERING</span>
              </li>
              <li>
                <span className='text-teal-300 font-semibold'>CGPA:</span> <span className='text-white font-semibold'>8.2</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className='bg-clip-text mb-1 text-transparent bg-gradient-to-r from-pink-400 to-white text-[35px] font-bold aboutHeading'>Skills</h2>
            <ul className="aboutUl">
              <li>
                <span className='text-white font-semibold'>MERN STACK WEB DEVELOPER</span> 
              </li>
              <li>
                <span className='text-white font-semibold'>JAVA</span> 
              </li>
              <li>
                <span className='text-white font-semibold'>DSA</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className='aboutRight md:w-1/2 w-full min-h-screen md:mt-0 mt-8 flex justify-center items-center flex-col gap-[10px]'>
        <Card title="MERN STACK WEB DEVELOPER" image={mern} />
        <Card title="JAVA" image={java} />
        <Card title="DSA" image={dsa} />
      </div>
    </div>
  )
}

export default About