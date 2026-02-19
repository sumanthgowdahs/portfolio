
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SkillsAll from '../skills/SkillsAll'
import Skillsdetails from '../skills/Skillsdetails'


gsap.registerPlugin(ScrollTrigger);



function Skills() {
  let tl = gsap.timeline()

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects')
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }


  useGSAP(() => {
tl.from(".skillletter",{
  y:100,
  opacity:0,
  duration:1,
  // ease:"bounce.out",
  stagger:0.2
})
tl.from(".nextButton",{
  y:100,
  opacity:0,
  duration:1
})
tl.from(".lastButton",{
  y:100,
  opacity:0,
  duration:1
})

tl.to('.nextButton',{
  repeat:-1,
  yoyo:true,
  duration: 1,
  delay:1,
  rotate: 40
})
tl.to('.lastButton',{
  repeat:-1,
  yoyo:true,
  duration: 1,
  delay:1,
  rotate: -40
})
  })



  return (
    <div className='Skills' id="skills">
      
      <div className="skillHeading">
        <h1 className='skillletter'>S</h1>
        <h1 className='skillletter'>K</h1>
        <h1 className='skillletter'>I</h1>
        <h1 className='skillletter'>L</h1>
        <h1 className='skillletter'>L</h1>
        <h1 className='skillletter'>S</h1>
        
      </div>
      <SkillsAll/>
      <Skillsdetails/>
      <div className='buttonDiv'>
      <button onClick={scrollToAbout} className='lastButton' ><i className="fa-solid fa-circle-arrow-left"></i></button>
        <button onClick={scrollToProjects} className='nextButton' ><i className="fa-solid fa-circle-arrow-right"></i></button>
      </div>
    </div>
  )
}

export default Skills




