import { ArrowUpRight, Compass, FlaskConical, GraduationCap, Layers3, Workflow } from 'lucide-react'
import { services } from '../../content/services'

const icons = [Compass, FlaskConical, Workflow, GraduationCap, Layers3]
export function Services({ onBook }: { onBook: () => void }) {
  return <div className="services-feature">
    <div className="feature-heading"><span className="eyebrow">THE POSSIBILITY STUDIO</span><h2>Less noise. More meaningful progress.</h2><p>Illustrative service categories—editable placeholders, not a confirmed company offering. Explore what could be relevant to you.</p></div>
    <div className="service-grid">{services.map((service, i) => {
      const Icon = icons[i] ?? Layers3
      return <article className="service-card" key={service.id}><div className="service-card-top"><Icon size={24} strokeWidth={1.3} aria-hidden="true" /><span className="pill">EXAMPLE SERVICE</span></div><h3>{service.title}</h3><p>{service.description}</p><div className="service-outcome"><span className="eyebrow">POTENTIAL OUTCOME</span><p>{service.outcome}</p></div><details><summary>Explore {service.title.toLowerCase()}</summary><p>{service.detail}</p></details><button className="text-link" onClick={onBook}>Discuss {service.title.toLowerCase()}<ArrowUpRight size={14} aria-hidden="true" /></button></article>
    })}</div>
  </div>
}
