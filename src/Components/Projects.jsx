import Card from "./Card";
import va from '../assets/va.png';
import fw from '../assets/fw.png';
import cb from '../assets/cb.png';
import tti from '../assets/tti.png';
import br from '../assets/br.png';
import ise from '../assets/ise.png';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';
gsap.registerPlugin(ScrollTrigger);

function Projects() {
  useGSAP(() => {
    gsap.from(".para", {
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".para",
        scroll:"body",
        scrub:2,
        start: "top 80%",
        end:"top 30%"
      }
    })
    gsap.from(".slideCard", {
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".slideCard",
        scroll:"body",
        scrub:2,
        start: "top 80%",
        end:"top 30%"
      }
    })
  })
  return (
    <div id='projects' className='w-full h-[100vh] flex flex-col gap-[30px] items-center justify-center'>
      <h2 className="para md:text-[4vmax] text-3xl p-2 text-center bg-gradient-to-r text-transparent bg-clip-text from-pink-400 to-white font-bold">2+ YEARS EXPERIENCED IN PROJECTS</h2>
      <div className="slideCard flex w-[90%] overflow-x-scroll overflow-y-hidden h-[300px] items-center gap-[30px]" style={{ scrollbarWidth : 'none' }}>
        <Card title="VIRTUAL ASSISTANT" image={va} />
        <Card title="AI POWERED FITNESS WEBSITE" image={fw} />
        <Card title="AI CHATBOT" image={cb} />
        <Card title="AI TEXT TO IMAGE" image={tti} />
        <Card title="AI BACKGROUND REMOVER" image={br} />
        <Card title="IMAGE SEARCH ENGINE" image={ise} />
      </div>
    </div>
  )
}

export default Projects