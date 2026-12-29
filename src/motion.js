import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Keep the unanimated layout as the source of truth for resizing and reduced motion.
function setupMotion() {
  const enter = (trigger) => ({ trigger, start: 'top 89%', once: true })
  const rise = { opacity: 0, y: 24, duration: 0.65, ease: 'power3.out' }

  function draw(path, trigger, delay) {
    const length = path.getTotalLength()
    gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
      strokeDashoffset: 0,
      duration: 0.72,
      ease: 'power2.inOut',
      delay,
      scrollTrigger: enter(trigger),
    })
  }

  gsap.to('.reading-progress', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: true },
  })

  gsap.timeline()
    .from('.hello', { ...rise, opacity: 0.4 })
    .from('h1', { ...rise, opacity: 0.55, y: 20 }, 0.08)
    .from(['.role', '.intro p', '.intro .actions'], { ...rise, opacity: 0.4, stagger: 0.06 }, 0.17)
  draw(document.querySelector('.role path'), '.role', 0.42)

  gsap.timeline({ scrollTrigger: enter('.portrait') })
    .from('.print', { rotation: -5, y: 36, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from('.smile', { scale: 0, rotation: -50, duration: 0.55, ease: 'back.out(2)' }, 0.4)
    .to('.smile ellipse:last-child', {
      scaleY: 0.08, transformOrigin: 'center', yoyo: true, repeat: 1, duration: 0.12,
    }, 1.1)
  draw(document.querySelector('.loop path'), '.portrait', 0.32)
  draw(document.querySelector('.rays path'), '.portrait', 0.48)
  gsap.to('.portrait', {
    yPercent: -9,
    ease: 'none',
    scrollTrigger: { trigger: '.portrait', start: 'center center', end: 'bottom top', scrub: 0.45 },
  })

  for (const heading of document.querySelectorAll('section h2')) {
    gsap.from(heading, { ...rise, scrollTrigger: { ...enter(heading), start: 'top 98%' } })
    const path = heading.querySelector('path')
    if (path) draw(path, heading, 0.24)
  }

  const feature = document.querySelector('.featured')
  gsap.from('.featured > div:first-child', { ...rise, scrollTrigger: enter(feature) })
  gsap.from('.media-icons', {
    '--fold': 1,
    ease: 'none',
    scrollTrigger: { trigger: feature, start: 'top bottom', end: 'center 62%', scrub: 0.35 },
  })

  for (const card of document.querySelectorAll('.grid article')) {
    gsap.from(card, { ...rise, y: 36, scrollTrigger: enter(card) })
  }
  // Animate each illustration independently of its link's hover style.
  for (const [selector, pose] of [
    ['.credit', { rotation: 6, yPercent: 26 }],
    ['.Foodies img', { rotation: -74, xPercent: 20 }],
    ['.list span', { x: -20, opacity: 0, stagger: 0.12 }],
    ['.stay svg', { scale: 0, stagger: 0.09, ease: 'back.out(2)' }],
  ]) {
    gsap.from(selector, {
      duration: 0.85, ease: 'power3.out', ...pose,
      scrollTrigger: enter(document.querySelector(selector).closest('.art')),
    })
  }

  for (const selector of ['#about > div > *', '#skills dl > div', '#contact p, #contact .actions']) {
    const items = document.querySelectorAll(selector)
    gsap.from(items, { ...rise, stagger: 0.09, scrollTrigger: enter(items[0]) })
  }
}

export function usePortfolioMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', setupMotion)
    return () => media.revert()
  }, [])
}
