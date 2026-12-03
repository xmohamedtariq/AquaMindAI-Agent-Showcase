import { useState } from 'react'
import { calculateImpact, impactDefaults, type ImpactInputs } from '../data/impact'
import '../styles/launch-resources.css'

const fields: { key: keyof ImpactInputs; label: string; unit: string; min: number; max: number; step: string }[] = [
  { key: 'capacity', label: 'Baseline daily production', unit: 'm3/day', min: 0, max: 10000000, step: 'any' },
  { key: 'decline', label: 'Production decline', unit: '%', min: 0, max: 100, step: 'any' },
  { key: 'value', label: 'Value of produced water', unit: 'USD/m3', min: 0, max: 10000, step: 'any' },
  { key: 'days', label: 'Duration', unit: 'days', min: 1, max: 3650, step: '1' },
]
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })
function defaults() { return { capacity: String(impactDefaults.capacity), decline: String(impactDefaults.decline), value: String(impactDefaults.value), days: String(impactDefaults.days) } }

export function ImpactCalculator() {
  const [inputs, setInputs] = useState(defaults)
  const parsed = Object.fromEntries(fields.map(f=>[f.key, inputs[f.key].trim()===''?NaN:Number(inputs[f.key])])) as ImpactInputs
  const result = calculateImpact(parsed)
  return <section className="section launch-resources" id="impact" aria-labelledby="impact-title"><div className="shell">
    <div className="section-meta"><p className="eyebrow">Operational impact</p><span>Illustrative calculation &middot; USD</span></div>
    <div className="editorial-grid launch-grid"><div className="section-copy"><h2 id="impact-title">What does declining flow cost?</h2><p>Estimate the volume and gross value of water production lost during a sustained decline. Adjust the assumptions to your own operating context.</p><p>This model does not estimate AquaMind savings, net profit, energy costs or verified return on investment.</p><div className="text-links"><a href="#case-study">Explore the sample investigation</a></div></div>
      <div className="impact-panel"><div className="impact-heading"><h3>Production assumptions</h3><button className="resource-reset" type="button" onClick={()=>setInputs(defaults())}>Reset</button></div>
        <div className="impact-fields">{fields.map(f=><label key={f.key} htmlFor={`impact-${f.key}`}><span>{f.label}</span><div className="impact-input"><input id={`impact-${f.key}`} type="number" min={f.min} max={f.max} step={f.step} value={inputs[f.key]} aria-invalid={!Number.isFinite(parsed[f.key]) || parsed[f.key]<f.min || parsed[f.key]>f.max || (f.key==='days'&&!Number.isInteger(parsed.days))} onChange={e=>setInputs(current=>({...current,[f.key]:e.target.value}))}/><span>{f.unit}</span></div></label>)}</div>
        {result ? <div className="impact-results" aria-live="polite"><div className="impact-hero-result"><p>Estimated gross production value lost</p><strong data-testid="impact-value">{currency.format(result.grossValue)}</strong><span>Over {number.format(parsed.days)} days</span></div><div className="impact-result-grid"><div><span>Daily volume lost</span><strong>{number.format(result.dailyLoss)} m&sup3;</strong></div><div><span>Total volume lost</span><strong>{number.format(result.totalLoss)} m&sup3;</strong></div></div><div className="impact-bar" role="img" aria-label={`${parsed.decline}% lost, ${100-parsed.decline}% remaining`}><span style={{width:`${100-parsed.decline}%`}}/><span style={{width:`${parsed.decline}%`}}/></div><div className="impact-legend"><span>Remaining production</span><span>Lost production</span></div></div> : <p className="resource-empty" role="status">Enter valid nonnegative values within the displayed limits. Duration must be a whole number (1–3650), decline 0–100%.</p>}
        <p className="small-note">Formula: baseline daily production &times; decline fraction &times; water value &times; days. Assumes a constant decline and value throughout the period; actual production and economics may differ.</p>
      </div></div>
  </div></section>
}
