import {useState} from 'react'
import './App.css'
import NavBar from './conponents/NavBar'
import Home from './conponents/Home'
import About from './conponents/About'
import Skills from './conponents/Skills'
import Projects from './conponents/Projects'
import Contact from './conponents/Contact'
import CursorDiv from './conponents/Cursordiv'

// import Skill2 from './conponents/Skill2'

function App() {

  // & dark and light theme toggle

  let [toggle , setToggle ]= useState(true)
  // & classname
  let classname = {
    backgroundColor : toggle? "black" : "white",
    color : toggle? "white" : "black"
  }
  //  & button classname
  let buttonClass = toggle? "buttonDark" : "buttonLight"
  // toggle? buttonClass="buttonDark" : buttonClass= "buttonLight"
  // & toggle function
  let togglefunction = ()=>{
    setToggle(!toggle)
  }

  
  
  return (
    <div className='app' style={classname}>
      <CursorDiv toggle={toggle}/>
      <NavBar
        toggle={toggle}
        togglefunction={togglefunction}
        buttonClass={buttonClass}
        classname={classname}
      />

      <main>
        <section id="home">
          <Home buttonClass={buttonClass} classname={classname} />
        </section>
        <section id="about">
          <About buttonClass={buttonClass} classname={classname} />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
    </div>
  )
}
// export { App, togglefunction }
export default App