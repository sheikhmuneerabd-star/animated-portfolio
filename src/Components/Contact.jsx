import '../Form.css'
import con from '../assets/contact.png'
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';
gsap.registerPlugin(ScrollTrigger);

function Contact() {
  useGSAP(() => {
    gsap.from(".contactLeft", {
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".contactLeft",
        scroll:"body",
        scrub:2,
        start: "top 80%",
        end:"top 30%"
      }
    })
    gsap.from(".contactRight", {
      x:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".contactRight",
        scroll:"body",
        scrub:2,
        start: "top 80%",
        end:"top 30%"
      }
    })
  })
  return (
    <div id='contact' className='w-full h-[100vh] flex md:flex-row flex-col gap-6 items-center'>
      <div className='contactLeft md:w-[50%] w-[100%] flex justify-center'>
        <img className='w-[60%] filter drop-shadow-[0_0_25px_rgba(40,190,198,0.6)]' src={con} alt="Contact M.Muneer Hussain" loading="lazy" />
      </div>
      <div className='contactRight md:w-[50%] w-[100%] flex justify-center'>
        <form className='bg-gray-900 rounded-xl h-[70vh] w-[85%] flex flex-col gap-8 p-3 items-center justify-center formbox transition-all duration-200' action="https://formsubmit.co/sheikhmuneerabd@gmail.com" method='POST'>
          <input className='rounded-full pl-3 w-[70%] h-[50px] text-lg outline-none' type="text" name="username" placeholder='Name' />
          <input className='rounded-full pl-3 w-[70%] h-[50px] text-lg outline-none' type="email" name="email" placeholder='Email' />
          <input className='rounded-3xl pl-3 w-[70%] h-[80px] text-lg outline-none' type="text" name="message" placeholder='Message Me' />
          <button className='bg-cyan-500 hover:bg-cyan-400 transition-all duration-200 rounded-full w-[140px] h-[50px] text-white font-semibold'>Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Contact