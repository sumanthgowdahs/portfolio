import PropTypes from 'prop-types'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X, Moon, Sun } from 'lucide-react'

const sections = [['Home', 'home'], ['Experience', 'experience'], ['Projects', 'projects'], ['Playground', 'playground'], ['Skills', 'skills']]
export default function Header({ home }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [dark, setDark] = useState(false)
  const menu = useRef(null)
  const navigation = useRef(null)
  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains('dark'))
    sync()
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const system = () => {
      try { if (localStorage.getItem('theme')) return } catch { /* use OS preference */ }
      document.documentElement.classList.toggle('dark', media.matches)
      sync()
    }
    media.addEventListener('change', system)
    return () => media.removeEventListener('change', system)
  }, [])
  useEffect(() => {
    if (open) navigation.current?.querySelector('a')?.focus()
  }, [open])
  useEffect(() => {
    if (!home) return
    const nodes = sections.map(([, id]) => document.getElementById(id)).filter(Boolean)
    const update = () => {
      const visible = nodes.filter(node => node.getBoundingClientRect().top <= window.innerHeight * 0.4)
      setActive(visible.at(-1)?.id || 'home')
    }
    const observer = new IntersectionObserver(update, { rootMargin: '-15% 0px -60% 0px' })
    nodes.forEach(node => observer.observe(node))
    update()
    return () => observer.disconnect()
  }, [home])
  const href = id => home ? '#' + id : '/#' + id
  function toggleTheme() {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    setDark(next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* preference remains for this page */ }
  }
  return <header onKeyDown={e => {
    if (open && e.key === 'Escape') {
      setOpen(false)
      menu.current?.focus()
    }
  }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="reading-progress" aria-hidden="true" />
    <div className="wrap bar">
      <a className="signature" href={href('home')} onClick={() => setOpen(false)}>Sumanth<span>.</span></a>
      <nav id="navigation" ref={navigation} className={open ? 'open' : ''} aria-label="Main navigation">
        {sections.map(([label, id]) => <a key={id} href={href(id)} aria-current={home && active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <button className="theme-toggle" aria-label={dark ? 'Use light theme' : 'Use dark theme'} onClick={toggleTheme}>{dark ? <Sun /> : <Moon />}</button>
      <a className="pill talk" href={href('contact')} onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight /></a>
      <button className="menu" ref={menu} aria-controls="navigation" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

Header.propTypes = { home: PropTypes.bool.isRequired }
