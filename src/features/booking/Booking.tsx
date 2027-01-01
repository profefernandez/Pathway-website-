import { ArrowUpRight, CalendarDays, Handshake, MessageCircle } from 'lucide-react'
import { partners } from '../../content/partners'
import { services } from '../../content/services'
import { safeUrl, siteConfig } from '../../lib/config'

export function Booking({ bookingUrl = siteConfig.bookingUrl, onServices }: { bookingUrl?: string; onServices: () => void }) {
  const url = safeUrl(bookingUrl)
  return <div className="booking-feature">
    <div className="feature-heading"><span className="eyebrow">GOOD THINGS HAPPEN IN GOOD COMPANY</span><h2>A conversation is a good place to start.</h2><p>No pitch maze. No need to finish the tour. Just a clear next step when you’re ready.</p></div>
    <div className="booking-layout"><div className="booking-card"><MessageCircle size={28} strokeWidth={1.3} aria-hidden="true" /><h3>What’s on your horizon?</h3><p>Start with a question, a team challenge, or a possibility you’d like to explore.</p><div className="service-summary" aria-label="Example service summary">{services.map((service) => <span key={service.id}>{service.title}</span>)}</div>
      {url ? <><a className="button button-rust" href={url} target="_blank" rel="noopener noreferrer"><CalendarDays size={16} aria-hidden="true" />Book a conversation<ArrowUpRight size={16} aria-hidden="true" /></a><p className="booking-disclaimer">Opens the configured external booking service in a new tab. Your appointment is only confirmed there.</p></> : <><button className="button button-dark" disabled><CalendarDays size={16} aria-hidden="true" />Booking not configured</button><p className="booking-disclaimer" role="status">Booking placeholder: no booking URL or contact details have been supplied. No appointment can be made here yet.</p></>}
      <button className="text-link" onClick={onServices}>Revisit example services<ArrowUpRight size={14} aria-hidden="true" /></button>
    </div><div className="partners-panel"><Handshake size={25} strokeWidth={1.3} aria-hidden="true" /><h3>Room for great collaborations.</h3><p>No approved partners have been supplied. These reserved spaces do not represent existing partnerships.</p><div className="partner-list">{partners.map((partner) => <article key={partner.name}><span className="partner-monogram" aria-hidden="true">+</span><div><h4>{partner.name}</h4><p>{partner.description}</p><span className="pill">{partner.placeholder ? 'PLACEHOLDER · NOT A PARTNER' : 'APPROVED PARTNER'}</span></div></article>)}</div></div></div>
  </div>
}
