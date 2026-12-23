import { lazy, Suspense, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TransitionOverlay from '../components/TransitionOverlay.jsx'
import { useMechanicalSound } from '../hooks/useMechanicalSound.js'
import { profile, terminalLines } from '../data/site.js'

const ReticleScene = lazy(() => import('../components/three/ReticleScene.jsx'))

export default function Landing() {
  const navigate = useNavigate()
  const playMechanical = useMechanicalSound()
  const [transitioning, setTransitioning] = useState(false)

  
const enter = () => {
  if (transitioning) return;

  playMechanical();
  setTransitioning(true);

  window.setTimeout(() => {
    navigate("/home");
  }, 3200);
};


  return (
    <main className="landing-screen">
      <TransitionOverlay active={transitioning} label="OPENING PORTFOLIO" />
      <div className="terminal-grid" aria-hidden="true" />
      <div className="scan-beam" aria-hidden="true" />
      <section className="landing-contract">
        <div className="contract-header">
          <div className="contract-status"><span className="status-light" /> CHRISWICK PRODUCTIONS</div>
          <span className="terminal-clock">RALEIGH / DURHAM, NC</span>
        </div>
        <div className="landing-3d">
          <Suspense fallback={<div className="reticle-fallback"><div className="fallback-ring"><span>CW</span></div></div>}>
            <ReticleScene />
          </Suspense>
        </div>
        <div className="contract-copy">
          <small>EXECUTIVE PORTFOLIO / CREATIVE STUDIO</small>
          <h1>CHRIS<span>WICK</span></h1>
          <p>Christopher Gloetzel leads communications and creative production for schools, teams and businesses. Explore the strategy behind the work or plan a project with ChrisWick Productions.</p>
          <div className="contract-actions">
            <button onClick={enter} className="for-hire">ENTER PORTFOLIO <span>↗</span></button>
            <span className="sound-note">PLAYS A SHORT SOUND</span>
          </div>
        </div>
        <div className="terminal-readout">
          {terminalLines.map(([key, value]) => <div key={key}><span>{key}</span><strong>{value}</strong></div>)}
          <div><span>STUDIO</span><strong>{profile.brand.toUpperCase()}</strong></div>
        </div>
        <div className="contract-footer"><span>STRATEGIC COMMUNICATIONS</span><span>CREATIVE DIRECTION</span></div>
      </section>
    </main>
  )
}
