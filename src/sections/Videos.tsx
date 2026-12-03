import { VideoPlayer } from '../components/VideoPlayer'
import { site } from '../data/site'

export function Videos() {
  return <section className="section video-section" id="videos" aria-labelledby="videos-title"><div className="shell">
    <div className="section-meta"><p className="eyebrow">Project films</p><span>Introduction &middot; Product demonstration</span></div>
    <div className="video-heading"><h2 id="videos-title">AquaMind in action.</h2><p>Meet the project and follow an engineering investigation through the live website.</p></div>
    <div className="film-grid">
      <VideoPlayer videoId={site.introVideoId} title="Introducing AquaMind AI" subtitle="The challenge and the project vision." kind="intro"/>
      <VideoPlayer videoId={site.demoVideoId} title="Product demonstration" subtitle="An end-to-end investigation using simulated data." kind="demo"/>
    </div>
    <div className="text-links"><a href={site.liveApp} target="_blank" rel="noopener noreferrer">Open the live website</a><a href={site.alternateApp} target="_blank" rel="noopener noreferrer">Streamlit demo</a></div>
  </div></section>
}
