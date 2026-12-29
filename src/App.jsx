import PropTypes from 'prop-types'
import { ArrowDown, ArrowUpRight, ArrowUp, ArrowRight, Github, Linkedin, Mail, Download, Gauge, Layers, CreditCard, Code2, MapPin } from 'lucide-react'
import { useRef } from 'react'
import Header from './components/Header'
import Portrait from './components/Portrait'
import Projects, { Tags } from './components/Projects'
import Playground from './components/Playground'
import Resume from './components/Resume'
import { ProjectDetail, NoteDetail } from './components/Detail'
import { achievements, contact, experience, skills, notes, routeInfo } from './data'
import { usePortfolioMotion } from './motion'
import './App.css'

const icons = { Gauge, Layers, CreditCard, Code2 }

function Home() {
  return <main id="main" className="wrap">
    <section id="home">
      <div className="intro">
        <div className="hello">Hey, I’m</div>
        <h1>Sumanth<span>.</span></h1>
        <div className="role">Frontend &amp; Mobile <span>Developer<svg className="ink" viewBox="0 0 220 18" aria-hidden="true"><path d="M4 13Q86 -1 215 8Q148 6 85 15"/></svg></span></div>
        <p>I build performant web and mobile applications with React, Next.js and React Native, with a focus on reliable experiences and thoughtful engineering.</p>
        <div className="availability"><span className="status-dot"/> Open to remote opportunities <span className="location"><MapPin/> Bengaluru, India</span></div>
        <div className="actions"><a className="pill primary" href="#projects">View my work <ArrowDown/></a><a className="pill" href="/resume.pdf" download><Download/> Resume</a><a className="icon-link" aria-label="GitHub profile" href={contact.github}><Github/></a></div>
      </div>
      <Portrait/>
    </section>
    <section id="achievements"><div className="heading"><h2 data-reveal>What I work on<span>.</span></h2></div><div className="achievement-grid">{achievements.map(item => { const Icon = icons[item.icon]; return <article className="achievement" key={item.title} data-reveal><div className="achievement-icon"><Icon/></div><h3>{item.title}</h3><p>{item.copy}</p></article> })}</div></section>
    <section id="experience" className="split experience"><h2 data-reveal>Experience<span>.</span></h2><div className="timeline">{experience.map(job => <article className="job" key={job.title} data-reveal><div className="job-date">{job.date}</div><h3>{job.title}</h3><div className="job-company">{job.company}</div><ul>{job.details.map(d => <li key={d}>{d}</li>)}</ul></article>)}<Tags items={['React Native', 'Next.js', 'Redux Toolkit', 'RTK Query', 'Firebase', 'Sentry']}/></div></section>
    <Projects/>
    <Playground/>
    <section id="skills" className="split"><h2 data-reveal>Technical skills<span>.</span></h2><div className="skill-groups">{skills.map(([label, items]) => <div key={label} data-reveal><h3>{label}</h3><Tags items={items}/></div>)}</div></section>
    <section id="notes"><div className="heading"><h2 data-reveal>Engineering notes<span>.</span></h2></div><div className="notes-list">{notes.map(note => <article key={note.slug} data-reveal><a href={'/notes/' + note.slug + '/'}><div><div className="eyebrow">{note.tag}</div><h3>{note.title}</h3><p>{note.summary}</p></div><ArrowRight/></a></article>)}</div></section>
    <section id="about" className="split"><h2 data-reveal>About me<span>.</span></h2><div data-reveal><h3>I’m Sumanth Gowda.</h3><p>I studied Electronics and Communication Engineering at Visvesvaraya Technological University (VTU). I now work on web and mobile software that people use every day.</p><p>I enjoy breaking down engineering problems, polishing interactions and building independent products such as KlipNest. I’m particularly interested in application performance, scalable frontend architecture and useful developer tools.</p></div></section>
    <section id="contact"><h2 data-reveal>Let’s talk<span>.</span><svg className="ink orbit" viewBox="0 0 540 185" aria-hidden="true"><path d="M398 21C275 4 9 -1 8 95C7 200 534 202 532 90C531 4 321 1 168 24"/></svg></h2><p>Open to remote frontend and mobile engineering opportunities.</p><div className="actions contact-actions"><a className="pill primary" href={'mailto:' + contact.email}><Mail/> Email me</a><a className="pill" href={contact.linkedin}><Linkedin/> LinkedIn <ArrowUpRight/></a><a href={contact.github}><Github/> GitHub <ArrowUpRight/></a><a href={contact.x}>X <ArrowUpRight/></a></div><a className="email-text" href={'mailto:' + contact.email}>{contact.email}</a></section>
  </main>
}
export default function App({ path = '/' }) {
  const route = routeInfo(path)
  const root = useRef(null)
  usePortfolioMotion(root, route.kind === 'home')
  if (route.kind === 'resume') return <Resume/>
  return <div ref={root} className="site-shell">
    <Header home={route.kind === 'home'}/>
    {route.kind === 'home' ? <Home/> : route.kind === 'project' ? <ProjectDetail project={route.item}/> : route.kind === 'note' ? <NoteDetail note={route.item}/> : <main id="main" className="wrap detail-page"><h1>Not found<span>.</span></h1><a href="/">Return home <ArrowRight/></a></main>}
    <footer className="wrap"><span>© Sumanth Gowda</span><a href={route.kind === 'home' ? '#home' : '/'}>{route.kind === 'home' ? 'Back to top' : 'Home'} <ArrowUp/></a></footer>
  </div>
}

App.propTypes = { path: PropTypes.string }
