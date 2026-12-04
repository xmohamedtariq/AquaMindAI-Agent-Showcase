import { site } from '../data/site'
import { DashboardMosaic } from '../components/DashboardMosaic'

export function Hero() {
  const dashboard = `${import.meta.env.BASE_URL}images/agent-dashboard.webp`
  return (
    <section className="shell hero" id="product-overview" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow eyebrow-rule">Why AquaMind?</p>
        <h2 id="hero-title">From a falling flow trend to a specific next check.</h2>
        <p className="hero-description">A dashboard can show when output dropped. An engineer still has to compare pressure and salt rejection, consult references and explain which cause fits. AquaMind brings those steps into one investigation that another engineer can review.</p>
        <p className="hero-description">In the simulated case below, flow fell from 45.0 to 36.9 m³/h. The pattern fit both scaling and colloidal fouling. The report called for feedwater chemistry and pressure readings by stage to distinguish them.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={site.liveApp} target="_blank" rel="noopener noreferrer">Try AquaMind AI <svg style={{ marginLeft: 8 }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10" /></svg></a>
          <a className="hero-secondary" href="#case-study">Inspect the sample readings</a>
        </div>
      </div>
      <figure className="hero-dashboard">
        <DashboardMosaic />
        <figcaption><span>AquaMind AI &mdash; Interface highlights</span><a href={dashboard} target="_blank" rel="noopener noreferrer">View full picture</a></figcaption>
        <p className="dashboard-note">Product interface preview. Example investigation; not evidence of field deployment.</p>
      </figure>
    </section>
  )
}
