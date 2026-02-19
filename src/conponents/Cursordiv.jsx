import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useEffect, useState } from 'react'

function CursorDiv({toggle}) {
  const [cursorMove, setCursorMove] = useState({x:0,y:0})
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const handlePointerMove = (event) => {
      const { clientX, clientY } = event
      setCursorMove({ x: clientX, y: clientY })

      const el = document.elementFromPoint(clientX, clientY)
      if (el && el.closest) {
        const textHoverSelector =
          'p, span, h1, h2, h3, h4, h5, h6, a, button, li, .links, .projectName, .homeButton, .nextButton, .lastButton'
        setIsHovering(Boolean(el.closest(textHoverSelector)))
      } else {
        setIsHovering(false)
      }
    };

    document.addEventListener('pointermove', handlePointerMove);
  
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

    // console.log(cursorMove);

    useGSAP(()=>{
      gsap.to(".cursorDiv , .cursorDiv2" , {
        duration:0.08,
        ease: "power3.out",
        x: cursorMove.x,
        y: cursorMove.y,
        xPercent: -50,
        yPercent: -50,
      })
    },[cursorMove])
    // useGSAP(()=>{
    //   gsap.to(".cursorDiv2" , {
    //     duration:0.7,
    //     x: cursorMove.x,
    //     y:cursorMove.y
    //   })
    // },[cursorMove])
  
  

 let cursorDivClassName = toggle? "cursorDiv" : "cursorDiv2"
 if (isHovering) cursorDivClassName += " cursor-hover"
  return (
    <div  className={cursorDivClassName}></div>
  )
}

export default CursorDiv