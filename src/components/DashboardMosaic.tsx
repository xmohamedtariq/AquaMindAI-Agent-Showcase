import '../styles/dashboard-mosaic.css'

const tiles = [
  { id: 'investigation', title: 'Investigation', width: 546, height: 746 },
  { id: 'operating-metrics', title: 'Operating indicators', width: 1016, height: 118 },
  { id: 'performance-metrics', title: 'Performance indicators', width: 1016, height: 117 },
  { id: 'flow-trend', title: 'Flow trend', width: 595, height: 304 },
  { id: 'system-view', title: 'RO system', width: 413, height: 304 },
] as const

export function DashboardMosaic() {
  const base = `${import.meta.env.BASE_URL}images/mosaic/`
  return (
    <div className="am-mosaic" aria-label="AquaMind diagnostic workspace highlights">
      {tiles.map(tile => {
        const image = `${base}${tile.id}.webp`
        return (
          <a key={tile.id} className={`am-tile am-tile-${tile.id}`} href={image} target="_blank" rel="noopener noreferrer" aria-label={`View ${tile.title} picture`}>
            <span className="am-tile-label">{tile.title}<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg></span>
            <img src={image} alt={`${tile.title} from the example AquaMind investigation dashboard`} width={tile.width} height={tile.height} decoding="async" />
          </a>
        )
      })}
    </div>
  )
}
