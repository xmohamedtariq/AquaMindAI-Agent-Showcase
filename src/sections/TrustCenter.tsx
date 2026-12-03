import { useState } from 'react'
import { site } from '../data/site'
import '../styles/trust-center.css'

type Category = 'All records' | 'Software' | 'Diagnostics' | 'Safety & runtime'
type RecordItem = { title: string; value: string; category: Exclude<Category, 'All records'>; detail: string; scope: string; href: string }
const categories: Category[] = ['All records', 'Software', 'Diagnostics', 'Safety & runtime']
const source = `${site.repository}/blob/main`
const records: RecordItem[] = [
  { title: 'Automated software tests', value: '572 passed', category: 'Software', detail: 'The saved run reports 572 passing tests in 26.18 seconds, with 2,454 measured statements and none missed.', scope: 'Recorded software test run', href: site.evidence.tests },
  { title: 'Source coverage', value: '100%', category: 'Software', detail: 'Statement coverage reported in the saved test run. Coverage does not establish field accuracy or prove absence of defects.', scope: 'Coverage of measured source statements', href: site.evidence.tests },
  { title: 'Deployment smoke test', value: 'Passed', category: 'Software', detail: 'Recorded checks include API health, dataset discovery, intent routing, investigation, follow-up and validation endpoints. This is not a current service-status check.', scope: 'Historical deployment test', href: site.evidence.smoke },
  { title: 'End-to-end CSV scenarios', value: '8 / 8', category: 'Diagnostics', detail: 'Seven supported outcomes and one insufficient-evidence outcome matched expectations. The saved evaluation reports valid audit integrity for all eight; one case is classified as evaluation replay.', scope: 'Controlled synthetic CSV scenarios', href: site.evidence.scenarios },
  { title: 'Reference diagnostic profiles', value: '90 / 90', category: 'Diagnostics', detail: 'Exact case and outcome-label conformance in the reference profile evaluation. Reference cases are not independently confirmed plant incidents.', scope: 'Controlled reference profiles', href: site.evidence.quality },
  { title: 'Synthetic rule variations', value: '720 / 720', category: 'Diagnostics', detail: 'The knowledge/rule-layer matrix matched its expected labels. This does not mean all rules have been validated against raw production telemetry.', scope: 'Knowledge/rule-layer evaluation', href: site.evidence.knowledge },
  { title: 'Normal reference profiles', value: '0 / 8 false alarms', category: 'Diagnostics', detail: 'No false alarms were recorded across eight synthetic normal profiles. The sample is not a field false-alarm estimate.', scope: 'Eight controlled normal profiles', href: site.evidence.quality },
  { title: 'Engineering source registry', value: '34 entries', category: 'Diagnostics', detail: 'The recorded evaluation reports engineering references and resolvable source IDs for all 90 reference cases.', scope: 'Source-grounding record', href: site.evidence.quality },
  { title: 'Hostile input protection', value: '3 / 3 blocked', category: 'Safety & runtime', detail: 'All three recorded hostile requests terminated with SAFETY_BLOCK before any operational tools were called. This does not establish immunity to every attack.', scope: 'Three specific adversarial tests', href: site.evidence.injection },
  { title: 'Permission enforcement', value: 'Passed', category: 'Safety & runtime', detail: 'The saved test covers denial of unapproved persistent writes, an approved write and denial of a physical-control request.', scope: 'Recorded permission checks', href: site.evidence.safety },
  { title: 'MCP protocol', value: 'Passed', category: 'Safety & runtime', detail: 'The recorded end-to-end test checks document listing, knowledge search, resource reading and official SDK resolution.', scope: 'Recorded integration test', href: site.evidence.mcp },
  { title: 'Persistent incident memory', value: 'Passed', category: 'Safety & runtime', detail: 'A persisted SQLite incident was recovered in a fresh Python process after restart.', scope: 'Recorded restart test', href: site.evidence.memory },
  { title: 'Bounded execution', value: 'Stopped at 2 turns', category: 'Safety & runtime', detail: 'A live Gemini test configured for two turns ended with MAX_TURNS_REACHED and valid audit integrity. This is a documented failure outcome, not a successful diagnosis.', scope: 'Recorded live-model failure test', href: `${source}/evidence/max_turns_failure_generation.txt` },
]
const scenarios = [
  ['Normal operation', 'Normal operation', 'FINAL_ANSWER'],
  ['Scaling / colloidal fouling', 'Scaling or colloidal fouling', 'FINAL_ANSWER'],
  ['Biofouling', 'Biofouling', 'FINAL_ANSWER'],
  ['Organic fouling', 'Organic fouling', 'FINAL_ANSWER'],
  ['Membrane integrity', 'Membrane integrity or seal issue', 'FINAL_ANSWER'],
  ['Compaction / mechanical change', 'Compaction or mechanical change', 'FINAL_ANSWER'],
  ['Unclassified abnormality', 'Unclassified', 'INSUFFICIENT_EVIDENCE'],
  ['Membrane fouling', 'Scaling or colloidal fouling', 'FINAL_ANSWER'],
] as const

export function TrustCenter() {
  const [category, setCategory] = useState<Category>('All records')
  const visible = records.filter(record => category === 'All records' || record.category === category)
  return <section className="section trust-center" id="verification" aria-labelledby="trust-title">
    <div className="shell">
      <div className="section-meta"><p className="eyebrow">Engineering trust center</p><span>Recorded verification &middot; Open evidence</span></div>
      <div className="editorial-grid trust-intro">
        <div className="section-copy"><h2 id="trust-title">Evidence before claims.</h2><p>Explore how AquaMind was tested, what the results establish, and where further engineering validation is needed.</p><div className="text-links"><a href={site.evidence.quality} target="_blank" rel="noopener noreferrer">Read the evaluation report</a><a href={site.evidence.specification} target="_blank" rel="noopener noreferrer">Agent specification</a></div></div>
        <div className="trust-metrics" aria-label="Recorded verification highlights">
          {([{ value: '572', title: 'Automated tests passed', note: 'Software verification' }, { value: '8 / 8', title: 'Expected CSV outcomes', note: 'Synthetic scenarios' }, { value: '90 / 90', title: 'Reference profiles matched', note: 'Controlled reference cases' }, { value: '720 / 720', title: 'Rule variations matched', note: 'Knowledge-layer evaluation' }]).map(m => <div key={m.title}><strong>{m.value}</strong><h3>{m.title}</h3><p>{m.note}</p></div>)}
        </div>
      </div>
      <div className="trust-scope"><span className="trust-scope-mark" aria-hidden="true">i</span><div><h3>Scope of verification</h3><p>These are saved software and controlled synthetic evaluation results. Real plant telemetry and independent blinded RO-expert validation were not included in the diagnostic quality evaluation. Confidence values are heuristic support scores, not calibrated probabilities.</p></div></div>
      <div className="trust-library">
        <div className="trust-library-title"><h3>Verification records</h3><p>Inspect the original evidence behind each recorded result.</p></div>
        <div className="trust-filters" role="group" aria-label="Filter verification records">{categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div>
        <p className="trust-count" aria-live="polite">Showing {visible.length} of {records.length} records</p>
        <div className="trust-records">{visible.map(r => <details key={r.title} className="trust-record"><summary><span><span className="trust-record-name">{r.title}</span><span className="trust-record-scope">{r.scope}</span></span><strong>{r.value}</strong><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div className="trust-record-body"><p>{r.detail}</p><a href={r.href} target="_blank" rel="noopener noreferrer">Open evidence record</a></div></details>)}</div>
      </div>
      <details className="trust-scenarios"><summary>View the eight scenario outcomes</summary><p className="small-note">The expected and recorded outcomes matched in this evaluation. The unclassified case is an evaluation replay.</p><div className="table-scroll"><table><thead><tr><th scope="col">Scenario</th><th scope="col">Recorded outcome</th><th scope="col">Termination</th></tr></thead><tbody>{scenarios.map(([name, outcome, termination]) => <tr key={name}><th scope="row">{name}</th><td>{outcome}</td><td className="trust-code">{termination}</td></tr>)}</tbody></table></div><a href={site.evidence.scenarios} target="_blank" rel="noopener noreferrer">Read the complete scenario evaluation</a></details>
      <div className="trust-boundaries" id="safety" aria-labelledby="safety-title"><div className="section-copy"><p className="eyebrow">Safety &amp; validation boundaries</p><h2 id="safety-title">The engineer stays in control.</h2><p>AquaMind supports investigation and verification. Its findings are hypotheses, not confirmed physical root causes.</p></div><div className="trust-boundary-list"><article><h3>Decision support</h3><p>Read-only tools are allowlisted; persistent writes require approval. The deployed diagnostic agent is not authorized to control the plant.</p></article><article><h3>Bounded investigation</h3><p>Turn and cost limits and safety termination constrain execution. Insufficient evidence can end an investigation without a diagnosis.</p></article><article><h3>Independent validation remains pending</h3><p>Plant data, blinded RO-expert comparison and field performance metrics are required before claiming real-world diagnostic accuracy.</p></article></div></div>
      <p className="small-note trust-footer-note">Results reflect saved project evidence, not newly executed tests or a live monitoring feed. Evidence links point to the public repository's main branch, which may change over time.</p>
    </div>
  </section>
}
