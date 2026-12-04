const roles = [
  {
    name: 'Operations director',
    value: 'An operations and maintenance contractor is the proposed buyer. Its director can use a pilot at one site to judge the quality of the reports and the staff time needed per case.',
  },
  {
    name: 'Plant engineer',
    value: 'The engineer uploads an operating log and gets a report linking plausible causes to readings. It identifies missing evidence so the engineer can decide what to check on site.',
  },
  {
    name: 'Plant owner and shift supervisors',
    value: 'The owner receives a documented explanation of a production decline. The next shift can see what the team has checked and which questions are still open.',
  },
]

export function Customers() {
  return (
    <section className="section tinted" id="customers" aria-labelledby="customer-title">
      <div className="shell editorial-grid launch-grid">
        <div className="section-copy">
          <p className="eyebrow">Who it serves</p>
          <h2 id="customer-title">For the teams responsible for water production.</h2>
          <p>Our first target customers are companies contracted to operate and maintain reverse osmosis plants. A good pilot partner already records flow, pressure and water quality, and has a past incident its engineers can review with us.</p>
          <div className="text-links"><a href="#collaboration">Discuss a site pilot</a></div>
        </div>
        <div className="pilot-list">
          {roles.map(role => (
            <article key={role.name}>
              <h3>{role.name}</h3>
              <p>{role.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
