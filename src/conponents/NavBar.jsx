import { useGSAP  } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

function NavBar({classname, buttonClass ,togglefunction , toggle}) {

  const classname2 = {
    ...classname,
    backgroundColor: 'transparent',
  }

  const scrollToSection = (id) => {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // & gsap animations
  useGSAP(()=>{
    gsap.from(".links" , {
      y:-100,
      duration:0.5,
      opacity:0,
      stagger:0.1,
    })
  })

  return (
    <nav style={classname2}>
      <button
        className='links'
        style={{color:classname.color}}
        onClick={() => scrollToSection('home')}
      >
        Home
      </button>
      <button
        className='links'
        style={{color:classname.color}}
        onClick={() => scrollToSection('about')}
      >
        About
      </button>
      <button
        className='links'
        style={{color:classname.color}}
        onClick={() => scrollToSection('skills')}
      >
        Skills
      </button>
      <button
        className='links'
        style={{color:classname.color}}
        onClick={() => scrollToSection('projects')}
      >
        Projects
      </button>
      <button
        className='links'
        style={{color:classname.color}}
        onClick={() => scrollToSection('contact')}
      >
        Contact
      </button>
      <div className='theme'>
        <button
          className={`${buttonClass} links`}
          onClick={togglefunction}
        >
          {toggle ? <i className="fa-regular fa-lightbulb"></i> : <i className="fa-solid fa-lightbulb"></i>}
        </button>
      </div>
    </nav>
  )
}

export default NavBar