import { site } from '../data/site'
import '../styles/launch-resources.css'

const tracks = [
  ['01', 'Water treatment professionals', 'Explore an anonymized operating dataset and compare the resulting hypothesis with your engineering review.'],
  ['02', 'Researchers and RO specialists', 'Discuss independent evaluation, reference labels, diagnostic uncertainty and verification methodology.'],
  ['03', 'Technology and integration partners', 'Discuss suitable data interfaces, evidence workflows and an agreed scope for a controlled pilot.'],
]
export function Collaboration() {
  return <section className="section tinted launch-resources" id="collaboration" aria-labelledby="collaboration-title"><div className="shell">
    <div className="section-meta"><p className="eyebrow">Pilot &amp; collaboration</p><span>Invitation to explore &middot; Not an active deployment</span></div>
    <div className="editorial-grid launch-grid"><div className="section-copy"><h2 id="collaboration-title">Test the idea together.</h2><p>We welcome conversations with engineers, researchers and water treatment teams interested in evaluating AquaMind under a clearly agreed pilot scope.</p><div className="launch-actions"><a className="button button-primary" href={site.linkedin} target="_blank" rel="noopener noreferrer">Discuss a pilot on LinkedIn</a><a href={site.portfolio} target="_blank" rel="noopener noreferrer">Developer portfolio</a></div><p className="small-note">Do not send confidential telemetry or credentials in initial outreach. Agree on data authorization, handling, evaluation criteria and human oversight first.</p></div><div className="pilot-list">{tracks.map(([n,title,description])=><article key={n}><span className="pilot-index">{n}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}<div className="pilot-note"><h3>Suggested pilot sequence</h3><p>Define a scope &rarr; agree on data access &rarr; compare with expert review &rarr; document limitations and outcomes.</p><a href="#safety">Read safety boundaries</a></div></div></div>
  </div></section>
}
