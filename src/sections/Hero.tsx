import { site } from '../data/site'
import { DashboardMosaic } from '../components/DashboardMosaic'

export function Hero() {
  const dashboard = `${import.meta.env.BASE_URL}images/agent-dashboard.webp`
  return (
    <section className="shell hero" id="product-overview" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow eyebrow-rule">Reverse osmosis diagnostics</p>
        <h2 id="hero-title">Why is permeate<br className="desktop-break" /> flow <em>falling?</em></h2>
        <p className="hero-description">AquaMind is a web-based AI agent for reverse osmosis diagnostics. Upload operational data, investigate changes in flow, pressure and salt rejection, and identify what to check next.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={site.liveApp} target="_blank" rel="noopener noreferrer">Explore AquaMind <svg style={{ marginLeft: 8 }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10" /></svg></a>
          <a className="hero-secondary" href={site.alternateApp} target="_blank" rel="noopener noreferrer">Streamlit edition</a>
        </div>
        <div className="text-links"><a href="#case-study">View the sample investigation</a></div>
      </div>
      <figure className="hero-dashboard">
        <DashboardMosaic />
        <figcaption><span>AquaMind AI &mdash; Interface highlights</span><a href={dashboard} target="_blank" rel="noopener noreferrer">View full picture</a></figcaption>
        <p className="dashboard-note">Product interface preview. Example investigation; not evidence of field deployment.</p>
      </figure>
    </section>
  )
}
