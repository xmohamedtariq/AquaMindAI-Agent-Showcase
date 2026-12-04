import { site } from '../data/site'
import '../styles/launch-resources.css'

export function Collaboration() {
  return (
    <section className="section tinted launch-resources" id="collaboration" aria-labelledby="collaboration-title">
      <div className="shell editorial-grid launch-grid">
        <div className="section-copy">
          <p className="eyebrow">Incubation &amp; field pilot</p>
          <h2 id="collaboration-title">Help us test AquaMind with an RO operator.</h2>
          <p>We are seeking an incubator that can introduce us to a water treatment operations team and help us design a paid pilot. The first milestone is an engineer-reviewed investigation using authorized plant records.</p>
          <div className="launch-actions">
            <a className="button button-primary" href="mailto:x.mohamedtariq@gmail.com?subject=AquaMind%20incubation%20and%20pilot">Discuss a pilot with Mohammed</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="pilot-list">
          <article><div><h3>What a pilot partner receives</h3><p>An investigation report for each agreed incident and a joint review with the plant engineer. Each review records the supporting measurements, open questions and the checks the engineer considers useful.</p><a href="#verification">Review the engineering evidence</a></div></article>
          <article><div><h3>How we would measure value</h3><p>Start with historical incidents at one plant. Compare the team's usual review with an assisted review, record the time each takes, and ask an RO specialist to assess the suggested checks.</p></div></article>
          <article><div><h3>What we would sell</h3><p>A fixed-scope paid pilot for an operations and maintenance company. If its engineers use the reports repeatedly, test a per-site subscription and track the support cost per plant.</p></div></article>
        </div>
      </div>
    </section>
  )
}
