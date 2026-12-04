import { VideoPlayer } from '../components/VideoPlayer'
import { site } from '../data/site'

export function Videos() {
  return (
    <section className="video-section opening-films" id="videos" aria-labelledby="videos-title">
      <div className="shell" id="home">
        <p className="eyebrow eyebrow-rule">AquaMind AI for reverse osmosis operations</p>
        <div className="video-heading">
          <h1 id="videos-title">Water output is falling. What should your team check first?</h1>
          <p>For companies that operate and maintain desalination plants, AquaMind turns flow, pressure and water quality records into a diagnostic report. Engineers can review the evidence and choose their next check.</p>
        </div>
        <div className="film-grid">
          <VideoPlayer
            videoId={site.introVideoId}
            title="Meet AquaMind AI"
            subtitle="Mohammed Tariq introduces the problem and the idea behind AquaMind."
            kind="intro"
          />
          <VideoPlayer
            videoId={site.demoVideoId}
            title="Watch a diagnostic investigation"
            subtitle="Follow a simulated case from operating readings to a report for the engineer."
            kind="demo"
          />
        </div>
        <div className="text-links">
          <a href="#product-overview">Why AquaMind?</a>
          <a href="#collaboration">Discuss a pilot</a>
          <a href={site.liveApp} target="_blank" rel="noopener noreferrer">Try AquaMind AI</a>
        </div>
      </div>
    </section>
  )
}
