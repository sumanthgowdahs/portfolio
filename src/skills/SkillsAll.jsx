import React from 'react'
import { SkillsObj } from '../conponents/Data.js'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

function SkillsAll() {
    useGSAP(() => {

        gsap.from(".skillDes", {
            y: 100,
            opacity: 0,
            duration: 1,
        }
        )
        // gsap.from(".skillImages", {
        //     y: 100,
        //     opacity: 0,
        //     duration: 1,
        //     stagger: 0.2
        // })
    })







    return (
        <div className='skillsAll'>

            <div className="box1">
                <h3 className='skillDes'>I have a strong foundation in web technologies, with expertise in JavaScript, ReactJS, HTML, CSS, and Bootstrap. Additionally, I have experience with GSAP for creating animations and enhancing user interfaces.</h3>
            </div>
            <div className="box2">


                <img className='skillImages' src="/images/skills/react.png" alt="" />
                <img className='skillImages' src="/images/skills/javascript.png" alt="" />
                <img className='skillImages' src="/images/skills/html.png" alt="" />
                <img className='skillImages' src="/images/skills/css.png" alt="" />
                <img className='skillImages' src="/images/skills/gsap.png" alt="" />
                <img className='skillImages' src="/images/skills/bootstrap.png" alt="" />


            </div>
        </div>
    )
}

export default SkillsAll