import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Image,
  Film,
  AudioLines,
  ArrowDown,
  ArrowUp,
  Github,
  Menu,
  X,
  Moon,
  Sun,
  Check,
  Wifi,
  Layers,
  House,
  BedDouble,
  Tv,
} from 'lucide-react'
import { usePortfolioMotion } from './motion'
import './App.css'

const github = 'https://github.com/sumanthgowdahs'
const sections = ['Home', 'Projects', 'About', 'Skills']

function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (open) document.querySelector('#navigation a').focus()
  }, [open])
  const [active, setActive] = useState('Home')
  const [dark, setDark] = useState(
    () => localStorage.getItem('theme') === 'dark',
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    function update() {
      const current = [...sections, 'Contact'].filter(
        (name) =>
          document.getElementById(name.toLowerCase()).getBoundingClientRect()
            .top <
          innerHeight * 0.37,
      )
      setActive(current.at(-1))
    }
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" })
    update()
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false)
          document.querySelector('.menu').focus()
        }
      }}
    >
      <div className="reading-progress" aria-hidden="true" />
      <div className="wrap bar">
        <a className="signature" href="#home" onClick={() => setOpen(false)}>
          Sumanth<span>.</span>
        </a>
        <nav id="navigation" className={open ? 'open' : ''}>
          {sections.map((name) => (
            <a
              key={name}
              href={'#' + name.toLowerCase()}
              aria-current={active === name ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          aria-label={dark ? 'Use light theme' : 'Use dark theme'}
          onClick={() => setDark(!dark)}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <a className="pill talk" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight />
        </a>
        <button
          className="menu"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Portrait() {
  return (
    <div className="portrait">
      <div className="print">
        <img
          src="/images/portrait.webp"
          alt="Sumanth Gowda overlooking a city skyline"
        />
      </div>
      <svg className="rays ink" viewBox="0 0 70 78" aria-hidden="true">
        <path d="M8 39Q15 18 15 6M27 49Q42 28 56 20M37 67L65 61" />
      </svg>
      <svg className="loop ink" viewBox="0 0 173 122" aria-hidden="true">
        <path d="M4 113C75 122 130 38 84 45C39 51 83 142 162 10M125 17Q145 15 164 7L161 43" />
      </svg>
      <svg className="smile" viewBox="0 0 100 100" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="47"
          fill="#ffda47"
          stroke="white"
          strokeWidth="5"
        />
        <g fill="#171717">
          <ellipse cx="38" cy="40" rx="3.6" ry="9" />
          <ellipse cx="62" cy="40" rx="3.6" ry="9" />
        </g>
        <path
          d="M25 56C33 82 66 82 75 56"
          fill="none"
          stroke="#171717"
          strokeLinecap="round"
          strokeWidth="4"
        />
      </svg>
    </div>
  )
}

const projects = [
  {
    name: 'FortuneFlow',
    repo: 'FortuneFlow-frontEnd',
    stack: 'React · Express · MongoDB',
    copy: 'An expense tracker that lets you log amounts, add notes and group purchases by category.',
    art: (
      <div className="credit">
        <b>
          <Layers /> FortuneFlow
        </b>
        <Wifi />
        <strong>•••• •••• •••• 0428</strong>
      </div>
    ),
  },
  {
    name: 'Foodies',
    repo: 'foodies',
    stack: 'HTML · CSS · JavaScript · GSAP',
    copy: 'An animated steakhouse landing page that takes visitors from the restaurant’s story to its menu.',
    art: (
      <>
        <em>Foodies</em>
        <img loading="lazy" src="/dish.png" alt="" />
      </>
    ),
  },
  {
    name: 'ScheduleSage',
    repo: 'schedulesage',
    stack: 'React · Redux Toolkit',
    copy: 'A task manager with a recycle bin. Restore one task at a time or bring back a whole list in one click.',
    art: (
      <div className="list">
        <b>Today</b>
        <span>
          <Check /> Sketch the layout
        </span>
        <span>
          <Check /> Build components
        </span>
        <span>Test on mobile</span>
      </div>
    ),
  },
  {
    name: 'CustomStay',
    repo: 'customStay',
    stack: 'React · Redux Toolkit',
    copy: 'A room customization prototype for choosing beds, dining furniture and appliances before reviewing a stay.',
    art: (
      <div className="stay">
        <House />
        CustomStay
        <div>
          <BedDouble />
          <Tv />
          <Wifi />
        </div>
      </div>
    ),
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="heading">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <a href={github + '?tab=repositories'}>
          View all on GitHub <ArrowUpRight />
        </a>
      </div>
      <a className="featured" href="https://www.klipnest.com/">
        <div>
          <strong>Featured project</strong>
          <h3>KlipNest</h3>
          <p>
            I built 16 free tools for editing images, video and audio right in
            your browser. Convert photos, trim clips or merge audio files
            without uploading them to a server.
          </p>
          <span>Visit klipnest.com <ArrowUpRight /></span>
        </div>
        <div className="media-icons" aria-hidden="true">
          <Image />
          <Film />
          <AudioLines />
        </div>
      </a>
      <div className="grid">
        {projects.map(({ name, repo, stack, copy, art }) => (
          <article key={repo}>
            <a href={github + '/' + repo}>
              <div aria-hidden="true" className={'art ' + name}>
                {art}
              </div>
              <h3>
                {name} <ArrowUpRight />
              </h3>
            </a>
            <small>{stack}</small>
            <p>{copy}</p>
            {name === 'FortuneFlow' && (
              <a href={github + '/FortuneFlow-BackEnd'}>
                Backend code <ArrowUpRight />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  usePortfolioMotion()
  return (
    <>
      <Header />
      <main className="wrap">
        <section id="home">
          <div className="intro">
            <div className="hello">Hey, I’m</div>
            <h1>
              Sumanth<span>.</span>
            </h1>
            <div className="role">
              Frontend{' '}
              <span>
                Developer
                <svg className="ink" viewBox="0 0 220 18" aria-hidden="true">
                  <path d="M4 13Q86 -1 215 8Q148 6 85 15" />
                </svg>
              </span>
            </div>
            <p>
              I build interactive, responsive websites with React, JavaScript
              and a love for the little details.
            </p>
            <div className="actions">
              <a className="pill primary" href="#projects">
                View projects <ArrowDown />
              </a>
              <a href={github}>
                <Github /> GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
          <Portrait />
        </section>
        <Projects />
        <section id="about" className="split">
          <h2>
            About me<span>.</span>
            <svg className="ink flourish" viewBox="0 0 160 80" aria-hidden="true">
              <path d="M5 9C15 75 102 77 90 37C82 10 42 71 150 48M131 36L152 47L135 66" />
            </svg>
          </h2>
          <div>
            <h3>I’m Sumanth Gowda.</h3>
            <p>
              I studied Electronics and Communication Engineering at
              Visvesvaraya Technological University (VTU). These days, I work on
              the part of software people see and touch.
            </p>
            <p>
              I enjoy figuring out small interactions, like how to undo a
              deleted task in ScheduleSage or keep a room selection in sync
              across CustomStay. With FortuneFlow, I also got to build the API
              behind the interface.
            </p>
          </div>
        </section>
        <section id="skills" className="split">
          <h2>
            Skills<span>.</span>
            <svg className="ink flourish" viewBox="0 0 160 80" aria-hidden="true">
              <path d="M7 48L54 17L32 55L99 11L65 61L145 19L113 57L151 43" />
            </svg>
          </h2>
          <dl>
            {Object.entries({
              Frontend: 'HTML, CSS, JavaScript, React',
              'State & routing': 'Redux Toolkit, React Router',
              'Styling & motion': 'Bootstrap, GSAP',
              Backend: 'Node.js, Express, MongoDB',
              Tools: 'Git, GitHub, Vite',
            }).map(([group, skills]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{skills}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="contact">
          <h2>
            Let’s talk<span>.</span>
            <svg className="ink orbit" viewBox="0 0 540 185" aria-hidden="true">
              <path d="M398 21C275 4 9 -1 8 95C7 200 534 202 532 90C531 4 321 1 168 24" />
            </svg>
          </h2>
          <p>
            Have a project in mind? Reach me on X or explore my code on GitHub.
          </p>
          <div className="actions">
            <a className="pill primary" href="https://x.com/sumanth__hs">
              @sumanth__hs <ArrowUpRight />
            </a>
            <a href={github}>
              <Github /> GitHub <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} Sumanth Gowda{' '}
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  )
}
