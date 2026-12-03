import { Component } from 'react'
import { site } from '../data/site'
import { dailyMeans } from '../data/caseStudy'
import { SocialLinks } from '../components/ui/SocialLinks'

const chartOptions = [
  { key: 'permeate_flow', label: 'Permeate flow', unit: 'm\u00b3/h', low: 34, high: 46, step: 4 },
  { key: 'pressure_drop', label: 'Pressure drop', unit: 'bar', low: 1.8, high: 2.7, step: 0.3 },
  { key: 'tds_salt_rejection_pct', label: 'Salt rejection', unit: '%', low: 90, high: 100, step: 2.5 },
] as const

class InvestigationChart extends Component<Record<string, never>, { metric: number }> {
  state = { metric: 0 }
  render() {
    const option = chartOptions[this.state.metric]!
    const values = dailyMeans.map(day => day[option.key])
    const first = values[0]!
    const last = values[values.length - 1]!
    const delta = (last / first - 1) * 100
    const change = `${delta < 0 ? '\u2212' : '+'}${Math.abs(delta).toFixed(1)}%`
    const left = 40, right = 558, top = 15, bottom = 146
    const x = (i: number) => left + (right-left)*i/(values.length-1)
    const y = (value: number) => bottom - (value-option.low)/(option.high-option.low)*(bottom-top)
    const points = values.map((v,i)=>`${x(i)},${y(v)}`).join(' ')
    const ticks = Array.from({length: Math.round((option.high-option.low)/option.step)+1}, (_,i)=>option.low+i*option.step)
    return (
      <div className="chart-wrap">
        <div className="chart-panel">
          <div className="chart-tabs" role="group" aria-label="Select investigation metric">
            {chartOptions.map((metric,i)=><button key={metric.key} type="button" aria-pressed={i===this.state.metric} onClick={()=>this.setState({metric:i})}>{metric.label}</button>)}
          </div>
          <div className="chart-head" aria-live="polite">
            <div><h3>{option.label}</h3><p>Daily mean &middot; {option.unit}</p></div>
            <div className="chart-delta"><strong>{change}</strong><span>Day 7 vs. day 1</span></div>
          </div>
          <svg className="case-chart" viewBox="0 0 578 184" role="img" aria-label={`${option.label}: from ${first.toFixed(2)} to ${last.toFixed(2)} ${option.unit} over seven days`}>
            {ticks.map(value=><g key={value}><line x1={left} x2={right} y1={y(value)} y2={y(value)} stroke="#e0e7e5"/><text x={left-12} y={y(value)+4} textAnchor="end">{Number(value.toFixed(2))}</text></g>)}
            <polygon points={`${left},${bottom} ${points} ${right},${bottom}`} fill="#e0eff5"/>
            <polyline points={points} fill="none" stroke="#07658a" strokeWidth="2.4" strokeLinejoin="round"/>
            {values.map((value,i)=><g key={dailyMeans[i]!.date}><circle cx={x(i)} cy={y(value)} r={i===6?5:3.7} fill={i===6?'#07658a':'#fff'} stroke="#07658a" strokeWidth="1.8"><title>Day {i+1}: {value.toFixed(2)} {option.unit}</title></circle><text x={x(i)} y="170" textAnchor="middle">{i===0?'Day 1':i+1}</text></g>)}
          </svg>
          <details className="chart-table"><summary>View the daily readings</summary><div className="table-scroll"><table><thead><tr><th scope="col">Date</th><th scope="col">{option.label} ({option.unit})</th><th scope="col">Readings</th></tr></thead><tbody>{dailyMeans.map((day,i)=><tr key={day.date}><th scope="row">{day.date}</th><td>{values[i]!.toFixed(2)}</td><td>{day.samples}</td></tr>)}</tbody></table></div></details>
        </div>
        <p className="small-note">Daily averages from 2,016 simulated readings, sampled every five minutes.</p>
      </div>
    )
  }
}

export function CaseStudy() {
  return (
    <section className="section tinted" id="case-study" aria-labelledby="case-title">
      <div className="shell">
        <div className="section-meta"><p className="eyebrow">Sample investigation</p><span>1&ndash;7 October 2026 &middot; Simulated data</span></div>
        <div className="editorial-grid case-grid">
          <div className="section-copy"><h2 id="case-title">Seven days of<br className="desktop-break"/> declining flow.</h2><p>Daily permeate flow fell from <strong>45.0 to 36.9 m&sup3;/h</strong> as pressure drop rose and salt rejection fell.</p><p>The agent identified scaling or colloidal fouling as possible causes. To distinguish them, further feedwater chemistry and pressure readings by stage are needed.</p>
          <div className="text-links"><a href={`${import.meta.env.BASE_URL}documents/scaling_colloidal_fouling.csv`} download>Download the sample CSV</a><a href={site.evidence.trace} target="_blank" rel="noopener noreferrer">Read the run log</a></div></div>
          <InvestigationChart />
        </div>
      </div>
    </section>
  )
}

const tools = [
  ['Validate sensor data', 'Check timestamps, missing values, duplicates and recoverable data-quality issues.', 'validate_sensor_data'],
  ['Calculate operating indicators', 'Calculate recovery, salt rejection, pressure drop and other available KPIs.', 'calculate_plant_kpis'],
  ['Detect anomalies', 'Identify abnormal patterns across the operating measurements.', 'detect_anomalies'],
  ['Retrieve engineering knowledge', 'Find relevant supporting references through the MCP knowledge layer.', 'search_operational_knowledge'],
  ['Recall previous incidents', 'Retrieve relevant incident records from persistent memory.', 'search_incident_memory'],
  ['Develop a diagnostic hypothesis', 'Assess evidence, identify plausible mechanisms and acknowledge insufficient evidence.', 'diagnose_issue'],
  ['Prepare the investigation report', 'Summarize evidence and suggest safe engineering verification steps.', 'generate_incident_report'],
] as const

export function Technology() {
  return (
    <section className="section" id="technology" aria-labelledby="how-title">
      <div className="shell editorial-grid how-grid">
        <div className="section-copy"><p className="eyebrow">How it works</p><h2 id="how-title">From readings<br className="desktop-break"/> to a hypothesis.</h2><p>AquaMind investigates a performance change with seven approved tools. It follows a bounded plan, act, observe, reflect and decide loop.</p><p>The report distinguishes supporting evidence from possible causes and leaves the final decision to the engineer.</p><div className="text-links"><a href={site.evidence.specification} target="_blank" rel="noopener noreferrer">Read the agent specification</a></div></div>
        <div className="tool-list">
          <div className="workflow" aria-label="Agent workflow"><span>Data</span><svg className="workflow-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6"/></svg><span>Analysis</span><svg className="workflow-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6"/></svg><span>Evidence</span></div>
          {tools.map(([name,description,code],i)=><details key={code} className="tool-row"><summary><span className="tool-index">0{i+1}</span><span>{name}</span></summary><div><p>{description}</p><code>{code}</code></div></details>)}
          <p className="small-note">Read-only analysis is allowlisted. Persistent writes need approval; physical plant control is not authorized.</p>
        </div>
      </div>
    </section>
  )
}

const primaryEvidence = [
  {title:'Automated tests', value:'572 passed', description:'The recorded test run measured 100% source coverage.', href:site.evidence.tests},
  {title:'CSV investigations', value:'8 of 8', description:'Each synthetic scenario reached its expected outcome.', href:site.evidence.scenarios},
  {title:'Reference profiles', value:'90 of 90', description:'All reference cases matched their expected diagnostic labels.', href:site.evidence.quality},
]
const additionalEvidence = [
  {title:'Rule variation matrix', value:'720 of 720', description:'Controlled synthetic rule variations matched their expected labels.', href:site.evidence.quality},
  {title:'Engineering source registry', value:'34 entries', description:'Recorded source grounding and reference coverage.', href:site.evidence.quality},
  {title:'MCP protocol', value:'Passed', description:'Recorded end-to-end MCP checks.', href:site.evidence.mcp},
  {title:'Persistent memory', value:'Passed', description:'Incident retrieval verified after restart.', href:site.evidence.memory},
  {title:'Permission policy', value:'Documented', description:'Permission checks and human approval boundaries.', href:site.evidence.safety},
  {title:'Hostile inputs', value:'Test record', description:'Prompt-injection and prohibited-control checks.', href:site.evidence.injection},
  {title:'Production smoke test', value:'Test record', description:'Recorded deployment verification, not a live status check.', href:site.evidence.smoke},
]

export function Evidence() {
  return (
    <section className="section verification-section" id="verification" aria-labelledby="verification-title">
      <div className="shell editorial-grid verification-grid">
        <div className="section-copy"><p className="eyebrow">Verification</p><h2 id="verification-title">What has been tested?</h2><p>These records cover software behavior and simulated operating conditions. Field diagnostic accuracy still needs independent validation with plant data.</p></div>
        <div className="evidence-list">
          {primaryEvidence.map(item=><EvidenceRow key={item.title} {...item}/>)}
          <details className="more-evidence"><summary>More verification records</summary>{additionalEvidence.map(item=><EvidenceRow key={item.title} {...item}/>)}</details>
        </div>
      </div>
    </section>
  )
}
function EvidenceRow({title,value,description,href}:{title:string;value:string;description:string;href:string}) {
  return <article className="evidence-row"><div><a href={href} target="_blank" rel="noopener noreferrer">{title}</a><span>{value}</span></div><p>{description}</p></article>
}

export function Developer() {
  return (
    <section className="section tinted about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div className="section-copy">
          <p className="eyebrow">The developer</p>
          <h2 id="about-title">Mohammed Tariq</h2>
          <p className="developer-role">Mechatronics Engineer &amp; AI Solutions Developer</p>
          <p className="developer-bio">I built AquaMind to make reverse osmosis diagnostics clearer and help engineers make evidence-informed decisions.</p>
          <SocialLinks />
        </div>
        <figure className="developer-portrait">
          <img src={`${import.meta.env.BASE_URL}images/developer-portrait.webp`} alt="Illustrated portrait of the developer" width="640" height="640" loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  )
}

