import { useEffect, useState } from 'react'
import { investigationCases } from '../data/investigationCases'
import type { InvestigationCase, RecordedReplay } from '../data/investigationCases'
import { site } from '../data/site'
import '../styles/investigation-lab.css'

const asset = (name: string) => `${import.meta.env.BASE_URL}documents/investigation-lab/${name}`
const metrics = [
  { name: 'Permeate flow', unit: 'm\u00b3/h' },
  { name: 'Pressure drop', unit: 'bar' },
  { name: 'Salt rejection', unit: '%' },
] as const
const categories = ['All cases', 'Membrane condition', 'Membrane integrity', 'Baseline', 'Insufficient evidence'] as const

function Chart({ selected }: { selected: InvestigationCase }) {
  const [metric, setMetric] = useState(0)
  const option = metrics[metric]!
  const values = selected.daily[metric]!
  const first = values[0]!
  const last = values[values.length - 1]!
  const change = option.unit === '%' ? last - first : (last / first - 1) * 100
  const changeUnit = option.unit === '%' ? ' pp' : '%'
  const range = Math.max(...values) - Math.min(...values)
  const padding = Math.max(range * 0.18, Math.abs(first) * 0.012, 0.02)
  const low = Math.min(...values) - padding
  const high = Math.max(...values) + padding
  const x = (i: number) => 51 + i * 498 / (values.length - 1)
  const y = (v: number) => 142 - (v - low) * 118 / (high - low)
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(' ')
  return <div className="il-chart">
    <div className="il-metric-tabs" role="group" aria-label="Chart metric">
      {metrics.map((item, i) => <button key={item.name} type="button" aria-pressed={metric === i} onClick={() => setMetric(i)}>{item.name}</button>)}
    </div>
    <div className="il-chart-head"><div><h4>{option.name}</h4><p>Daily mean ({option.unit})</p></div><div className="il-change"><strong>{change >= 0 ? '+' : ''}{change.toFixed(1)}{changeUnit}</strong><span>Day 7 vs. day 1</span></div></div>
    <svg className="il-plot" viewBox="0 0 568 177" role="img" aria-label={`${option.name} changed from ${first.toFixed(2)} to ${last.toFixed(2)} ${option.unit}`}>
      {[0, 1, 2, 3].map(i => { const v = low + i * (high-low)/3; return <g key={i}><line x1="51" x2="549" y1={y(v)} y2={y(v)} stroke="var(--line-light)"/><text x="43" y={y(v)+4} textAnchor="end">{v.toFixed(2)}</text></g> })}
      <polygon points={`51,142 ${points} 549,142`} fill="#e0eff5"/>
      <polyline key={`${selected.id}-${metric}`} className="il-plot-line" pathLength="1" points={points} fill="none" stroke="var(--blue)" strokeWidth="2.5" strokeLinejoin="round" />
      {values.map((v,i) => <g key={i}><circle cx={x(i)} cy={y(v)} r={i === values.length-1 ? 4.7 : 3.5} stroke="var(--blue)" strokeWidth="1.6" fill={i === values.length-1 ? 'var(--blue)' : 'white'}><title>Day {i+1}: {v.toFixed(2)} {option.unit}</title></circle><text x={x(i)} y="164" textAnchor="middle">D{i+1}</text></g>)}
    </svg>
    <details className="il-readings"><summary>Daily readings</summary><div className="table-scroll"><table><thead><tr><th scope="col">Date (UTC)</th><th scope="col">{option.name} ({option.unit})</th></tr></thead><tbody>{selected.days.map((date,i) => <tr key={date}><th scope="row">{date}</th><td>{values[i]!.toFixed(2)}</td></tr>)}</tbody></table></div></details>
  </div>
}

function TraceReplay({ replay }: { replay: RecordedReplay }) {
  const [progress, setProgress] = useState(0)
  const [playing, setPlaying] = useState(false)
  const complete = progress >= replay.steps.length
  useEffect(() => {
    if (!playing || complete) return
    const timer = window.setTimeout(() => setProgress(previous => Math.min(previous + 1, replay.steps.length)), 850)
    return () => window.clearTimeout(timer)
  }, [playing, complete, progress, replay.steps.length])
  const reset = () => { setPlaying(false); setProgress(0) }
  const toggle = () => {
    if (complete) { setProgress(0); setPlaying(true); return }
    setPlaying(!playing)
  }
  return <div className="il-replay">
    <div className="il-replay-head"><div><p className="il-label">Recorded execution</p><h4>Follow the investigation.</h4></div><span className="il-counter" aria-label={`${progress} of ${replay.steps.length} tool observations revealed`}>{progress}/{replay.steps.length}</span></div>
    <p className="il-request">{replay.request}</p>
    <div className="il-progress" aria-hidden="true"><div style={{width: `${progress / replay.steps.length * 100}%`}}/></div>
    <ol className="il-trace" aria-label="Recorded tool observations">
      {replay.steps.map((step,i) => <li key={step.tool} className={i < progress ? 'il-trace-done' : ''}><span className="il-step-index" aria-hidden="true">{i < progress ? '\u2713' : String(i+1).padStart(2,'0')}</span><div><strong>{step.title}</strong>{i < progress && <p className="il-observation">{step.detail}</p>}</div><span className="il-step-status">{i < progress ? 'Recorded' : 'Pending'}</span></li>)}
    </ol>
    <div className="il-controls"><button className="button button-primary" type="button" onClick={toggle}>{complete ? 'Replay again' : playing ? 'Pause replay' : progress === 0 ? 'Play recorded trace' : 'Resume replay'}</button><button type="button" className="button button-outline" onClick={() => {setPlaying(false);setProgress(p => Math.min(p+1,replay.steps.length))}} disabled={complete}>Next step</button><button className="il-plain" type="button" onClick={reset} disabled={progress === 0 && !playing}>Reset</button></div>
    <p className="il-live-status" role="status">{complete ? 'Recorded replay complete.' : `${progress} of ${replay.steps.length} tool observations revealed.`}</p>
    {complete && <div className="il-report"><p className="il-label">Recorded report</p><p>{replay.summary}</p>{replay.recommendations.length > 0 && <><h5>Verification recommendations</h5><ul>{replay.recommendations.map(r => <li key={r}>{r}</li>)}</ul></>}</div>}
    <div className="il-source-links"><a href={asset(replay.file)} download>Download trace (JSONL)</a><span>Audit integrity: {replay.audit ? 'valid in recorded run' : 'not verified'}</span></div>
  </div>
}

function CaseDetail({ selected }: { selected: InvestigationCase }) {
  const outcome = selected.termination === 'INSUFFICIENT_EVIDENCE' ? 'Insufficient evidence' : selected.outcome === 'normal_operation' ? 'No actionable directional anomaly' : selected.title.replace(' (compatibility case)','')
  return <div className="il-case-detail">
    <div className="il-case-head"><div><p className="il-label">{selected.group}</p><h3>{selected.title}</h3><p>{selected.description}</p></div><span className="il-case-tag">{selected.replay ? 'Trace available' : 'Evaluation record'}</span></div>
    <dl className="il-stats"><div><dt>Sensor readings</dt><dd>{selected.rows.toLocaleString('en-US')}</dd></div><div><dt>Duration</dt><dd>{selected.days.length} days</dd></div><div><dt>Tool calls (recorded)</dt><dd>{selected.toolCalls}</dd></div></dl>
    <Chart selected={selected}/>
    <div className="il-source-links"><a href={asset(selected.dataset)} download>Download sample CSV</a><a href={asset('diagnostic_scenario_evaluation.txt')} download>Download evaluation record</a></div>
    <div className="il-outcome"><p className="il-label">Recorded evaluation outcome</p><h4>{outcome}</h4><p className="il-termination"><code>{selected.termination}</code> <span>Audit integrity: {selected.audit ? 'valid' : 'not verified'}</span></p><p>{selected.termination === 'INSUFFICIENT_EVIDENCE' ? 'The evaluation ended without a supported diagnosis. No root cause is asserted.' : selected.outcome === 'normal_operation' ? 'No actionable directional anomaly was recorded in this synthetic baseline.' : 'This is a diagnostic hypothesis, not a confirmed physical root cause.'}</p>{selected.evidenceKind === 'evaluation_replay' && <p className="il-note">Outcome comes from evaluation replay, not a matching live runtime observation.</p>}{selected.alias && <p className="il-note">Compatibility case for the existing runtime success test; not a separate diagnostic class.</p>}</div>
    {selected.replay ? <TraceReplay replay={selected.replay}/> : <div className="il-unavailable"><strong>Evaluation summary only</strong><p>No matching detailed execution trace is available in the supplied archive. No steps are simulated here.</p></div>}
  </div>
}

export function InvestigationLab() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All cases')
  const [selectedId, setSelectedId] = useState(investigationCases[0]!.id)
  const visible = investigationCases.filter(item => category === 'All cases' || item.group === category)
  const selected = visible.find(item => item.id === selectedId) ?? visible[0]!
  return <section className="section investigation-lab" id="investigation-lab" aria-labelledby="il-title">
    <div className="shell">
      <div className="section-meta"><p className="eyebrow">Interactive case library</p><span>8 evaluated datasets / 3 detailed traces</span></div>
      <div className="il-intro"><div><h2 id="il-title">Explore the evidence.</h2><p>Compare operating patterns, inspect recorded outcomes, and replay the agent's documented tool observations.</p></div><p className="il-disclaimer">Synthetic data only. This is a recorded demonstration, not a live AI investigation or evidence of field diagnostic accuracy.</p></div>
      <div className="il-workspace">
        <aside className="il-library" aria-label="Choose an investigation">
          <label className="il-label" htmlFor="il-category">Filter cases</label><select id="il-category" value={category} onChange={event => {const next = event.target.value as (typeof categories)[number];setCategory(next);setSelectedId(investigationCases.find(item => next === 'All cases' || item.group === next)!.id)}}>{categories.map(item => <option key={item}>{item}</option>)}</select>
          <div className="il-library-list" role="group" aria-label="Available cases">{visible.map(item => <button key={item.id} type="button" className="il-case-button" aria-pressed={selected.id === item.id} onClick={() => setSelectedId(item.id)}><span><strong>{item.title}</strong><small>{item.replay ? 'Recorded trace' : 'Evaluation summary'}</small></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg></button>)}</div>
          <p className="il-note">8 datasets cover 7 outcome classes, including one compatibility case.</p>
        </aside>
        <CaseDetail key={selected.id} selected={selected}/>
      </div>
      <div className="il-bottom"><p>Want to investigate your own data? Visit the live website.</p><div className="il-controls"><a className="button button-primary" href={site.liveApp} target="_blank" rel="noopener noreferrer">Explore AquaMind</a><a href={site.alternateApp} target="_blank" rel="noopener noreferrer">Streamlit edition</a></div></div>
    </div>
  </section>
}
