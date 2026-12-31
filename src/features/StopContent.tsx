import { ArrowRight, Compass, MousePointer2, Sparkles } from 'lucide-react'
import type { StopId } from '../content/journey-stops'
import { Cinema } from './cinema/Cinema'
import { AiLab } from './ai-lab/AiLab'
import { ChoiceChallenge } from './challenges/ChoiceChallenge'
import { Services } from './services/Services'
import { Booking } from './booking/Booking'
import './features.css'

export function StopContent({ current, onNavigate }: { current: StopId; onNavigate: (id: StopId) => void }) {
  if (current === 'cinema') return <Cinema />
  if (current === 'lab') return <AiLab />
  if (current === 'quiz' || current === 'arcade') return <ChoiceChallenge mode={current} />
  if (current === 'services') return <Services onBook={() => onNavigate('booking')} />
  if (current === 'booking') return <Booking onServices={() => onNavigate('services')} />
  return <div className="welcome-content">
    <div className="feature-heading"><span className="eyebrow">A BRIGHTER WAY TO EXPLORE</span><h2>Not another website. A new perspective.</h2><p>A few small stops. Some hands-on discovery. And a clearer picture of what comes next.</p></div>
    <div className="welcome-cards">
      <article><span className="card-icon"><Compass size={21} strokeWidth={1.4} /></span><h3>Follow your curiosity</h3><p>Take the guided path, or pick any of the seven stops from the journey menu. You’re in charge.</p><button className="text-link" onClick={() => onNavigate('cinema')}>Take the first step <ArrowRight size={14} /></button></article>
      <article><span className="card-icon"><MousePointer2 size={21} strokeWidth={1.4} /></span><h3>Make yourself at home</h3><p>Drag to look around. Tap a campus label to visit. Use Tab and Enter for controls, or switch to simplified view anytime.</p><span className="card-tag">NO GAMING SKILLS REQUIRED</span></article>
      <article><span className="card-icon"><Sparkles size={21} strokeWidth={1.4} /></span><h3>Here with something in mind?</h3><p>Skip the scenic route. Explore possible services or head straight to the conversation lounge.</p><button className="text-link" onClick={() => onNavigate('services')}>Explore the possibilities <ArrowRight size={14} /></button></article>
    </div>
  </div>
}
