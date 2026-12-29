import PropTypes from 'prop-types'
import { memo, useEffect, useRef, useState } from 'react'
import { RotateCcw, Play, Zap } from 'lucide-react'

function RenderChild({ label }) {
  const count = useRef(0)
  const output = useRef(null)
  useEffect(() => {
    count.current += 1
    if (output.current) output.current.textContent = String(count.current)
  })
  return <div className="render-result"><span>{label}</span><strong ref={output}>0</strong><small>committed renders</small></div>
}
const MemoChild = memo(RenderChild)
function RenderDemo() {
  const [updates, setUpdates] = useState(0)
  const [reset, setReset] = useState(0)
  return <div className="demo-card">
    <div className="demo-title"><Zap/><h3>React render lab</h3></div>
    <p>Trigger an unrelated parent state update and compare a regular child with a memoized child that has stable props.</p>
    <div className="render-results" aria-live="polite"><RenderChild key={'regular' + reset} label="Regular child"/><MemoChild key={'memo' + reset} label="Memoized child"/></div>
    <div className="demo-actions"><button className="pill primary" onClick={() => setUpdates(v => v + 1)}>Update parent <span aria-label={updates + ' updates'}>{updates}</span></button><button className="pill" onClick={() => { setUpdates(0); setReset(v => v + 1) }}><RotateCcw/> Reset</button></div>
    <small className="demo-caption">Counts committed renders in this demo; development Strict Mode may count the initial mount twice.</small>
  </div>
}
function SpringDemo() {
  const [stiffness, setStiffness] = useState(140)
  const [damping, setDamping] = useState(13)
  const [target, setTarget] = useState(0)
  const ball = useRef(null)
  const position = useRef(0)
  const velocity = useRef(0)
  useEffect(() => {
    let frame = 0
    let last = 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    function paint() { if (ball.current) ball.current.style.left = 'calc(18px + (100% - 72px) * ' + position.current + ')' }
    function tick(time) {
      const dt = Math.min((time - (last || time)) / 1000, 0.05)
      last = time
      const steps = Math.max(1, Math.ceil(dt / 0.008))
      const step = dt / steps
      for (let i = 0; i < steps; i++) {
        velocity.current += (-stiffness * (position.current - target) - damping * velocity.current) * step
        position.current += velocity.current * step
      }
      if (Math.abs(position.current - target) < 0.001 && Math.abs(velocity.current) < 0.001) {
        position.current = target
        velocity.current = 0
        paint()
      } else { paint(); frame = requestAnimationFrame(tick) }
    }
    function start() {
      cancelAnimationFrame(frame)
      if (reduced.matches) { position.current = target; velocity.current = 0; paint() }
      else { last = 0; frame = requestAnimationFrame(tick) }
    }
    start()
    reduced.addEventListener('change', start)
    return () => { cancelAnimationFrame(frame); reduced.removeEventListener('change', start) }
  }, [target, stiffness, damping])
  return <div className="demo-card">
    <div className="demo-title"><Play/><h3>Spring motion lab</h3></div>
    <p>Experiment with real spring dynamics. Higher stiffness accelerates the motion; damping controls overshoot.</p>
    <div className="spring-track" aria-hidden="true"><div className="spring-line"/><div className="spring-stop start"/><div className="spring-stop end"/><div className="spring-ball" ref={ball}/></div>
    <div className="sliders">
      <label htmlFor="spring-stiffness">Stiffness <output>{stiffness}</output><input id="spring-stiffness" aria-label="Stiffness" type="range" min="50" max="300" step="5" value={stiffness} onChange={e => setStiffness(Number(e.target.value))}/></label>
      <label htmlFor="spring-damping">Damping <output>{damping}</output><input id="spring-damping" aria-label="Damping" type="range" min="5" max="40" value={damping} onChange={e => setDamping(Number(e.target.value))}/></label>
    </div>
    <div className="demo-actions"><button className="pill primary" onClick={() => setTarget(v => 1-v)}>Run spring <Play/></button><button className="pill" onClick={() => { setTarget(0); setStiffness(140); setDamping(13) }}><RotateCcw/> Reset</button></div>
  </div>
}
export default function Playground() {
  return <section id="playground"><div className="heading"><div><h2 data-reveal>Engineering playground<span>.</span></h2><p>Small, working experiments in rendering and motion.</p></div></div><div className="grid demo-grid"><RenderDemo/><SpringDemo/></div></section>
}

RenderChild.propTypes = { label: PropTypes.string.isRequired }
