import { useState } from 'react'
import { documentation, documentationUrl } from '../data/documentation'
import '../styles/launch-resources.css'

export function DocumentationCenter() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All topics')
  const categories = ['All topics', ...new Set(documentation.map(d => d.category))]
  const search = query.trim().toLowerCase()
  const visible = documentation.filter(d => (category === 'All topics' || category === d.category) && [d.title, d.category, d.description, ...d.points].join(' ').toLowerCase().includes(search))
  return <section className="section tinted launch-resources" id="documentation" aria-labelledby="documentation-title"><div className="shell">
    <div className="section-meta"><p className="eyebrow">Documentation</p><span>Guides &middot; Technical reference</span></div>
    <div className="editorial-grid launch-grid">
      <div className="section-copy"><h2 id="documentation-title">Understand the system.</h2><p>Explore the operational inputs, diagnostic workflow, integration points and safety boundaries behind AquaMind.</p><div className="text-links"><a href={`${import.meta.env.BASE_URL}documents/scaling_colloidal_fouling.csv`} download>Download example CSV</a><a href="#verification">Verification records</a></div><p className="small-note">Source links refer to the project snapshot used for this update.</p></div>
      <div className="docs-panel">
        <label className="resource-label" htmlFor="docs-search">Search technical guides</label><input id="docs-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="CSV, MCP, safety..." />
        <div className="resource-filters" role="group" aria-label="Filter documentation topics">{categories.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <p className="small-note" aria-live="polite">{visible.length} of {documentation.length} guides</p>
        {visible.length===0 && <p className="resource-empty">No matching guides. <button type="button" onClick={()=>{setQuery('');setCategory('All topics')}}>Clear filters</button></p>}
        {visible.map(d=><details className="resource-doc" key={d.id}><summary><span>{d.title}<small>{d.category}</small></span><span className="resource-plus" aria-hidden="true" /></summary><div className="resource-doc-body"><p>{d.description}</p><ul>{d.points.map(p=><li key={p}>{p}</li>)}</ul><div className="resource-links">{d.links.map(l=><a key={l.path} href={documentationUrl(l.path)} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</div></div></details>)}
      </div>
    </div>
  </div></section>
}
