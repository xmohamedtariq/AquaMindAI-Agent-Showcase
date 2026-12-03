import { Component } from 'react'
import { site } from '../data/site'
import '../styles/architecture-tour.css'

const source = `${site.repository}/blob/main`

const stages = [
  {
    label: 'Data intake', heading: 'Start with reliable readings',
    description: 'Validate the uploaded operational data before drawing engineering conclusions. Recover approved data-quality issues and reassess the available evidence.',
    tools: ['validate_sensor_data'], boundary: 'Missing or unreliable evidence must not be invented.',
    link: `${source}/agent_spec.md`, linkLabel: 'Data and agent specification',
  },
  {
    label: 'Investigation', heading: 'Measure what changed',
    description: 'Calculate relevant reverse osmosis operating indicators and detect abnormal patterns. The bounded agent loop can revisit its analysis when necessary.',
    tools: ['calculate_plant_kpis', 'detect_anomalies'], boundary: 'Raw changes are not automatically normalized diagnostic measurements.',
    link: `${source}/docs/REACT_RUNTIME.md`, linkLabel: 'Runtime methodology',
  },
  {
    label: 'Grounding', heading: 'Connect observations to evidence',
    description: 'Retrieve supporting engineering knowledge through the MCP knowledge layer and look for relevant previous incidents in persistent memory.',
    tools: ['search_operational_knowledge', 'search_incident_memory'], boundary: 'Read-only analytical tools may execute automatically; persistent writes require approval.',
    link: site.evidence.mcp, linkLabel: 'MCP verification record',
  },
  {
    label: 'Diagnosis', heading: 'Evaluate a defensible hypothesis',
    description: 'Combine the deterministic troubleshooting classifier with structured evidence, source-grounded rules and the reference case library. Withhold diagnosis when the evidence is insufficient.',
    tools: ['diagnose_issue'], boundary: 'A hypothesis is not a confirmed root cause.',
    link: `${source}/docs/REACT_RUNTIME.md`, linkLabel: 'Source-grounded diagnosis',
  },
  {
    label: 'Reporting', heading: 'Support the engineer\'s next decision',
    description: 'Prepare a structured investigation report with observations, supported hypotheses and safe verification recommendations. The engineer remains responsible for operational decisions.',
    tools: ['generate_incident_report'], boundary: 'Autonomous physical plant control is not authorized.',
    link: site.evidence.trace, linkLabel: 'Recorded example investigation',
  },
] as const

const views = [
  { id: 'investigation', name: 'Investigation', description: 'The investigation workspace shows the operator request, agent response and progress through the diagnostic workflow.', x: 30, y: 43, width: 546, height: 746 },
  { id: 'operating-metrics', name: 'Operating indicators', description: 'Compare example feed pressure, differential pressure and permeate flow readings against their reference conditions.', x: 73, y: 21, width: 1016, height: 118 },
  { id: 'performance-metrics', name: 'Performance indicators', description: 'Review recovery, salt rejection and specific energy consumption together. These indicators help frame the engineering investigation.', x: 73, y: 37, width: 1016, height: 117 },
  { id: 'flow-trend', name: 'Flow trend', description: 'Inspect changes in permeate flow and compare the example time series with its baseline.', x: 60, y: 65, width: 595, height: 304 },
  { id: 'system-view', name: 'RO system view', description: 'Locate the example train within the simplified reverse osmosis process. The system view is for engineering context, not remote plant control.', x: 86, y: 65, width: 413, height: 304 },
] as const

function Arrow() {
  return <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>
}

class Architecture extends Component<Record<string, never>, { selected: number }> {
  state = { selected: 0 }
  render() {
  const { selected } = this.state
  const current = stages[selected]!
  return (
    <div className="am-architecture">
      <div className="section-meta"><p className="eyebrow">How it works</p><span>Single agent &middot; Seven approved tools</span></div>
      <div className="am-architecture-intro">
        <div className="section-copy"><h2 id="how-title">From readings to a hypothesis.</h2><p>Follow the evidence through AquaMind's investigation architecture. Select any stage to inspect its tools and engineering boundaries.</p></div>
        <div className="am-runtime" aria-label="Bounded agent execution loop">
          <p className="eyebrow">Agent runtime</p>
          <ol className="am-runtime-steps">{['Plan', 'Act', 'Observe', 'Reflect', 'Decide'].map(item => <li key={item}>{item}</li>)}</ol>
          <p className="small-note">May repeat, seek approval or terminate. The specification sets a 12-turn limit and a USD 0.10 task budget; deployment settings can vary.</p>
        </div>
      </div>
      <div className="am-architecture-panel">
        <div className="am-stages" role="group" aria-label="Explore architecture stages">
          {stages.map((stage, i) => <button type="button" key={stage.label} aria-pressed={selected === i} onClick={() => this.setState({ selected: i })}><span className="am-step-number">0{i + 1}</span><span>{stage.label}</span></button>)}
        </div>
        <div aria-live="polite"><div className="am-stage-detail" key={current.label}>
          <div><p className="eyebrow">Stage 0{selected + 1} / 05</p><h3>{current.heading}</h3><p>{current.description}</p><a className="am-source-link" href={current.link} target="_blank" rel="noopener noreferrer">{current.linkLabel} <Arrow /></a></div>
          <div className="am-stage-tools"><p className="eyebrow">Approved tools</p><ul>{current.tools.map(tool => <li key={tool}><code>{tool}</code></li>)}</ul><p className="am-boundary">{current.boundary}</p></div>
        </div>
        </div>
        <div className="am-architecture-footer"><span>Conceptual architecture, not a live execution trace.</span><a href={site.evidence.specification} target="_blank" rel="noopener noreferrer">Read the agent specification <Arrow /></a></div>
      </div>
    </div>
  )
  }
}

class ProductTour extends Component<Record<string, never>, { selected: number }> {
  state = { selected: 0 }
  render() {
  const { selected } = this.state
  const view = views[selected]!
  const base = import.meta.env.BASE_URL
  const full = `${base}images/agent-dashboard.webp`
  const crop = `${base}images/mosaic/${view.id}.webp`
  return (
    <div className="am-product-tour" id="product-tour" aria-labelledby="product-tour-title">
      <div className="section-meta"><p className="eyebrow">Product tour</p><span>Original interface images</span></div>
      <div className="section-copy am-tour-intro"><h2 id="product-tour-title">Inside the investigation.</h2><p>Explore the web-based diagnostic workspace, from the first question to the operating indicators and system view.</p></div>
      <div className="am-tour-grid">
        <div className="am-tour-overview">
          <div className="am-hotspot-map" aria-label="Dashboard overview with five interactive points">
            <img src={full} alt="Overview of the AquaMind example investigation workspace" loading="lazy" decoding="async" />
            {views.map((item, i) => <button key={item.id} type="button" className="am-hotspot" style={{ left: `${item.x}%`, top: `${item.y}%` }} onClick={() => this.setState({ selected: i })} aria-label={`Explore ${item.name}`} aria-pressed={i === selected}>{i + 1}</button>)}
          </div>
          <p className="small-note">Choose a numbered point, or select a view below.</p>
          <div className="am-tour-choices" role="group" aria-label="Choose a dashboard view">{views.map((item, i) => <button key={item.id} type="button" aria-pressed={i === selected} onClick={() => this.setState({ selected: i })}><span>0{i + 1}</span>{item.name}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>)}</div>
        </div>
        <div className="am-tour-focus" aria-live="polite">
          <div className="am-tour-focus-header"><p className="eyebrow">View 0{selected + 1} / 05</p><a href={crop} target="_blank" rel="noopener noreferrer" className="am-source-link">View full picture <Arrow /></a></div>
          <h3>{view.name}</h3><p>{view.description}</p>
          <figure key={view.id} className={`am-focus-image am-focus-${view.id}`}><img src={crop} width={view.width} height={view.height} alt={`${view.name} detail from the example AquaMind dashboard`} loading="lazy" decoding="async"/></figure>
          <div className="am-tour-controls"><button type="button" className="button button-outline" disabled={selected === 0} onClick={() => this.setState(state => ({ selected: Math.max(0, state.selected - 1) }))}>Previous</button><button type="button" className="button button-outline" disabled={selected === views.length - 1} onClick={() => this.setState(state => ({ selected: Math.min(views.length - 1, state.selected + 1) }))}>Next view</button></div>
        </div>
      </div>
      <div className="am-tour-end"><p className="small-note">Illustrated with the supplied product interface preview. The displayed example is not evidence of field deployment.</p><div className="text-links"><a href={site.liveApp} target="_blank" rel="noopener noreferrer">Try AquaMind AI <Arrow /></a><a href={site.alternateApp} target="_blank" rel="noopener noreferrer">Streamlit edition</a></div></div>
    </div>
  )
  }
}

export function InteractiveArchitecture() {
  return <section className="section am-technology" id="technology" aria-labelledby="how-title"><div className="shell"><Architecture /><ProductTour /></div></section>
}
