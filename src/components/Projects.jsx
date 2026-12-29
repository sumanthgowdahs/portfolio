import PropTypes from 'prop-types'
import { ArrowUpRight, ArrowRight, Image, Film, AudioLines, Smartphone, ShoppingBag, Layers, Wifi, House, BedDouble, Tv, Check, Utensils, Monitor } from 'lucide-react'
import { github, projects } from '../data'

export function ProjectArt({ art }) {
  if (art === 'media') return <div className="media-icons" aria-hidden="true"><Image/><Film/><AudioLines/></div>
  if (art === 'mobile') return <div className="art project-mobile" aria-hidden="true"><div className="phone-mock"><div className="mock-top"><Smartphone/> <span>Shop</span> <ShoppingBag/></div><div className="mock-banner"><span>Explore products</span><div/></div><div className="mock-products">{[1,2,3,4].map(i => <div key={i}><i/><span/><b/></div>)}</div></div><span className="mock-label">Mobile UI concept</span></div>
  if (art === 'web') return <div className="art project-web" aria-hidden="true"><div className="browser-mock"><div className="mock-top"><Monitor/> <span>Checkout</span><ShoppingBag/></div><div className="mock-checkout"><div><i/><span/><span/><span/></div><div><strong>Order summary</strong><span/><span/><b>Continue</b></div></div></div><span className="mock-label">Web UI concept</span></div>
  if (art === 'finance') return <div className="art FortuneFlow" aria-hidden="true"><div className="credit"><b><Layers/> FortuneFlow</b><Wifi/><strong>•••• •••• •••• 0428</strong></div></div>
  if (art === 'food') return <div className="art Foodies" aria-hidden="true"><em>Foodies</em><div className="food-icon"><Utensils/></div></div>
  if (art === 'tasks') return <div className="art ScheduleSage" aria-hidden="true"><div className="list"><b>Today</b><span><Check/> Sketch the layout</span><span><Check/> Build components</span><span>Test on mobile</span></div></div>
  return <div className="art CustomStay" aria-hidden="true"><div className="stay"><House/> CustomStay<div><BedDouble/><Tv/><Wifi/></div></div></div>
}
export function Tags({ items }) { return <ul className="tags" aria-label="Technologies">{items.map(s => <li key={s}>{s}</li>)}</ul> }
function ProjectCard({ project }) {
  return <article className="project-card" data-reveal>
    <a href={'/projects/' + project.slug + '/'} className="project-title-link">
      <ProjectArt art={project.art}/>
      <div className="eyebrow">{project.type}</div>
      <h3>{project.name} <ArrowUpRight/></h3>
    </a>
    <p>{project.summary}</p>
    <Tags items={project.stack}/>
    <div className="project-links"><a href={'/projects/' + project.slug + '/'}>Case study <ArrowRight/></a>{project.repo && <a href={github + '/' + project.repo}>Code <ArrowUpRight/></a>}</div>
  </article>
}
export default function Projects() {
  const featured = projects[0]
  return <section id="projects">
    <div className="heading"><h2 data-reveal>Selected work<span>.</span></h2><a href={github + '?tab=repositories'}>View GitHub <ArrowUpRight/></a></div>
    <article className="featured" data-reveal>
      <div><strong>Featured independent product</strong><h3>{featured.name}</h3><p>{featured.summary}</p><div className="project-links"><a className="pill featured-button" href="/projects/klipnest/">Case study <ArrowRight/></a><a href={featured.url}>Live website <ArrowUpRight/></a></div></div>
      <ProjectArt art="media"/>
    </article>
    <div className="grid">{projects.slice(1,3).map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
    <h3 className="subheading">Earlier projects</h3>
    <div className="grid archive-grid">{projects.slice(3).map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
  </section>
}

ProjectArt.propTypes = { art: PropTypes.string.isRequired }
Tags.propTypes = { items: PropTypes.arrayOf(PropTypes.string).isRequired }
ProjectCard.propTypes = { project: PropTypes.shape({ slug: PropTypes.string.isRequired, name: PropTypes.string.isRequired, art: PropTypes.string.isRequired, type: PropTypes.string.isRequired, summary: PropTypes.string.isRequired, stack: PropTypes.arrayOf(PropTypes.string).isRequired, repo: PropTypes.string }).isRequired }
