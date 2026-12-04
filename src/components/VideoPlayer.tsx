import { Component } from 'react'
import '../styles/video-thumbnail.css'

type Props = { videoId: string; title: string; subtitle: string; kind: 'intro' | 'demo' }
export class VideoPlayer extends Component<Props, {playing: boolean; thumbnailFailed: boolean}> {
  state = { playing: false, thumbnailFailed: false }
  render() {
    const {videoId,title,subtitle,kind} = this.props
    const id=videoId.trim()
    const available=/^[A-Za-z0-9_-]{11}$/.test(id)
    const showThumbnail = available && !this.state.thumbnailFailed
    return <figure className="film-player" id={kind==='intro'?'intro-video':'demonstration'}>
      <div className="film-stage">
        {available && this.state.playing ? <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/> : showThumbnail ? (
          <button type="button" className={kind === "demo" ? "film-thumbnail film-thumbnail-demo" : "film-thumbnail"} onClick={()=>this.setState({playing:true})} aria-label={`Play ${title}`}>
            <img src={`${import.meta.env.BASE_URL}images/${kind === 'intro' ? 'intro-thumbnail.webp' : 'demo-thumbnail.webp'}`} alt="" width={1280} height={720} loading="eager" decoding="async" onError={()=>this.setState({thumbnailFailed:true})} />
          </button>
        ) : <div className="film-cover">
          <span className="eyebrow">{kind==='intro'?'01 / Introduction':'02 / Live demonstration'}</span>
          {available ? <button className="film-play" type="button" onClick={()=>this.setState({playing:true})} aria-label={`Play ${title}`}><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5v14l12-7z"/></svg></button> : <span className="film-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m10 9 5 3-5 3z"/></svg></span>}
          <span className="film-status">{available?'Play video':'Video in preparation'}</span>
        </div>}
      </div>
      <figcaption><h3>{title}</h3><p>{subtitle}</p>{available && <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>}</figcaption>
    </figure>
  }
}
