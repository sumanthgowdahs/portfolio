import { useEffect } from 'react'

export function usePortfolioMotion(root, enabled) {
  useEffect(() => {
    if (!enabled || !root.current) return
    let disposed = false
    let media
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    // No animation dependency is required for reduced-motion users.
    if (reduced.matches) return
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed || !root.current) return
      gsap.registerPlugin(ScrollTrigger)
      media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const scope = root.current
        const find = selector => scope.querySelector(selector)
        const all = selector => Array.from(scope.querySelectorAll(selector))
        gsap.to(find('.reading-progress'), { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })
        // Content remains visible until it is enhanced, avoiding an initial blank screen.
        gsap.from(all('.intro .hello, .intro h1, .intro .role, .intro p'), { y: 12, duration: 0.55, ease: 'power3.out', stagger: 0.04 })
        gsap.from(find('.print'), { rotate: -3, y: 18, duration: 0.76, ease: 'power3.out' })
        for (const path of all('.role path, .loop path, .rays path')) {
          const length = path.getTotalLength()
          gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' })
        }
        for (const node of all('[data-reveal]')) {
          if (node.getBoundingClientRect().top < window.innerHeight) continue
          gsap.from(node, { y: 18, opacity: 0.55, duration: 0.55, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 96%', once: true } })
        }
      }, root.current)
    }).catch(() => { /* Core content remains intact if motion cannot load. */ })
    return () => { disposed = true; media?.revert() }
  }, [root, enabled])
}
