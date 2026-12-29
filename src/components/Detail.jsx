import PropTypes from 'prop-types'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { github } from '../data'
import { ProjectArt, Tags } from './Projects'

export function ProjectDetail({ project }) {
  return <main id="main" className="wrap detail-page">
    <a className="back-link" href="/#projects"><ArrowLeft/> All projects</a>
    <div className="detail-head"><div className="eyebrow">{project.type}</div><h1>{project.name}<span>.</span></h1><p>{project.subtitle}</p><Tags items={project.stack}/><div className="project-links">
      {project.url && <a className="pill primary" href={project.url}>Live website <ArrowUpRight/></a>}
      {project.repo && <a className="pill" href={github + '/' + project.repo}>Source code <ArrowUpRight/></a>}
      {project.backend && <a href={github + '/' + project.backend}>Backend code <ArrowUpRight/></a>}
    </div></div>
    <div className={'detail-art ' + (project.art === 'media' ? 'detail-media' : '')}><ProjectArt art={project.art}/></div>
    <div className="detail-content"><section><h2>The problem<span>.</span></h2><p>{project.problem}</p></section><section><h2>My approach<span>.</span></h2><p>{project.approach}</p></section><section><h2>Engineering considerations<span>.</span></h2><ul>{project.challenges.map(c => <li key={c}>{c}</li>)}</ul></section><section><h2>Outcome<span>.</span></h2><p>{project.outcome}</p></section></div>
  </main>
}
export function NoteDetail({ note }) {
  return <main id="main" className="wrap detail-page note-page"><a className="back-link" href="/#notes"><ArrowLeft/> All engineering notes</a><div className="detail-head"><div className="eyebrow">{note.tag}</div><h1>{note.title}<span>.</span></h1><p>{note.summary}</p></div><div className="detail-content">{note.sections.map(([title, copy]) => <section key={title}><h2>{title}<span>.</span></h2><p>{copy}</p></section>)}</div></main>
}

ProjectDetail.propTypes = { project: PropTypes.shape({ type: PropTypes.string.isRequired, name: PropTypes.string.isRequired, subtitle: PropTypes.string.isRequired, stack: PropTypes.arrayOf(PropTypes.string).isRequired, url: PropTypes.string, repo: PropTypes.string, backend: PropTypes.string, art: PropTypes.string.isRequired, problem: PropTypes.string.isRequired, approach: PropTypes.string.isRequired, challenges: PropTypes.arrayOf(PropTypes.string).isRequired, outcome: PropTypes.string.isRequired }).isRequired }
NoteDetail.propTypes = { note: PropTypes.shape({ tag: PropTypes.string.isRequired, title: PropTypes.string.isRequired, summary: PropTypes.string.isRequired, sections: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired }).isRequired }
