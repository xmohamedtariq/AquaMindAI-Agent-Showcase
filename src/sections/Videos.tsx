import { VideoPlayer } from '../components/VideoPlayer'
import { site } from '../data/site'

export function Videos() {
  return (
    <section className="video-section opening-films" id="videos" aria-labelledby="videos-title">
      <div className="shell" id="home">
        <p className="eyebrow eyebrow-rule">AquaMind AI for desalination teams</p>
        <div className="video-heading">
          <h1 id="videos-title">When water production falls, what should an engineer check first?</h1>
          <p>AquaMind reviews reverse osmosis operating data and explains which causes fit the readings. Meet the founder, then watch a sample investigation.</p>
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
          <a href="#collaboration">Explore the proposed pilot</a>
          <a href={site.liveApp} target="_blank" rel="noopener noreferrer">Try AquaMind AI</a>
        </div>
      </div>
    </section>
  )
}
