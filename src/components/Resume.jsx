import { ArrowLeft, Printer, Download } from 'lucide-react'
import { contact, experience, skills } from '../data'

export default function Resume() {
  return <main id="main" className="wrap resume-page">
    <div className="resume-toolbar"><a href="/"><ArrowLeft/> Back to portfolio</a><div className="actions"><a className="pill primary" href="/resume.pdf" download><Download/> PDF</a><button className="pill" onClick={() => window.print()}><Printer/> Print</button></div></div>
    <article className="resume-sheet">
      <h1>Sumanth Gowda</h1><p className="resume-role">Frontend & Mobile Application Developer</p>
      <p className="resume-links">Bengaluru, India · <a href={'mailto:' + contact.email}>{contact.email}</a> · <a href={contact.linkedin}>LinkedIn</a> · <a href={contact.github}>GitHub</a></p>
      <h2>Summary</h2><p>Frontend developer with experience building production e-commerce web and mobile applications using React, Next.js and React Native, with a focus on performance, maintainability and reliable user flows.</p>
      <h2>Experience</h2>{experience.map(job => <div className="resume-job" key={job.title}><h3>{job.title} · {job.company}</h3><p>{job.date}</p><ul>{job.details.map(d => <li key={d}>{d}</li>)}</ul></div>)}
      <h2>Selected project</h2><h3>KlipNest</h3><p>Independent browser-based media tools — image, video and audio workflows with local processing where supported. <a href="https://www.klipnest.com/">klipnest.com</a></p>
      <h2>Technical skills</h2><dl>{skills.map(([name, items]) => <div key={name}><dt>{name}</dt><dd>{items.join(', ')}</dd></div>)}</dl>
      <h2>Education</h2><p>Electronics and Communication Engineering · Visvesvaraya Technological University (VTU)</p>
    </article>
  </main>
}
