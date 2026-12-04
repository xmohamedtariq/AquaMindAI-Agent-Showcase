import { useEffect, useRef, useState } from 'react'
import { Logo } from './ui/Logo'
import { site } from '../data/site'
import '../styles/navigation.css'

type NavLink = { label: string; href: string; external?: boolean }
const groups: { label: string; links: NavLink[] }[] = [
  { label: 'Product', links: [{ label: 'Why AquaMind?', href: '#product-overview' }, { label: 'Who it serves', href: '#customers' }, { label: 'Sample case', href: '#case-study' }, { label: 'Case library', href: '#investigation-lab' }, { label: 'Product tour', href: '#product-tour' }, { label: 'Impact calculator', href: '#impact' }] },
  { label: 'Technology', links: [{ label: 'Architecture', href: '#technology' }, { label: 'Trust center', href: '#verification' }, { label: 'Safety & boundaries', href: '#safety' }] },
  { label: 'Resources', links: [{ label: 'Documentation', href: '#documentation' }, { label: 'Incubation & pilot', href: '#collaboration' }, { label: 'Agent specification', href: site.evidence.specification, external: true }, { label: 'Source code', href: site.repository, external: true }, { label: 'Engineering validation', href: site.evidence.quality, external: true }] },
]
function Arrow() { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg> }
function Chevron() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg> }
function MenuLink({ item, close }: { item: NavLink; close: () => void }) { return <a href={item.href} onClick={close} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}>{item.label}{item.external && <Arrow />}</a> }

export function Navbar() {
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const header = useRef<HTMLElement>(null)
  const desktop = useRef<HTMLElement>(null)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function outside(event: PointerEvent) { if (event.target instanceof Node && !header.current?.contains(event.target)) { setOpen(null); setMobile(false) } }
    function resize() { setOpen(null); setMobile(false) }
    const breakpoint = window.matchMedia('(max-width: 900px)')
    document.addEventListener('pointerdown', outside)
    breakpoint.addEventListener('change', resize)
    return () => { document.removeEventListener('pointerdown', outside); breakpoint.removeEventListener('change', resize) }
  }, [])
  const close = () => { setOpen(null); setMobile(false) }
  return <header className="site-header" ref={header} onKeyDown={event => {
    if (event.key !== 'Escape') return
    if (mobile) { setMobile(false); mobileToggle.current?.focus(); event.preventDefault() }
    else if (open) { desktop.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus(); setOpen(null); event.preventDefault() }
  }}>
    <div className="shell nav-inner">
      <Logo />
      <nav className="main-nav" aria-label="Main navigation" ref={desktop} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null) }}>
        <a href="#videos" onClick={close}>Watch films</a>
        {groups.map((group, i) => <div className="nav-group" key={group.label}>
          <button type="button" className="nav-group-button" aria-expanded={open === group.label} aria-controls={`nav-group-${i}`} onClick={() => setOpen(current => current === group.label ? null : group.label)}>{group.label}<Chevron /></button>
          <div className="nav-dropdown" id={`nav-group-${i}`} hidden={open !== group.label}>{group.links.map(item => <MenuLink key={item.href} item={item} close={close} />)}</div>
        </div>)}
        <a href="#about" onClick={close}>About</a>
      </nav>
      <a className="button button-primary nav-website" href={site.liveApp} target="_blank" rel="noopener noreferrer">Try AquaMind AI <Arrow /></a>
      <div className="mobile-nav" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMobile(false) }}>
        <button ref={mobileToggle} type="button" className="mobile-toggle" aria-label={mobile ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobile} aria-controls="mobile-navigation" onClick={() => setMobile(current => !current)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d={mobile ? 'M6 6l12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} /></svg></button>
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!mobile}>
          <a href="#videos" onClick={close}>Watch films</a>
          {groups.map(group => <div className="mobile-nav-group" key={group.label}><p>{group.label}</p>{group.links.map(item => <MenuLink key={item.href} item={item} close={close} />)}</div>)}
          <a href="#about" onClick={close}>About</a><a className="mobile-try" href={site.liveApp} target="_blank" rel="noopener noreferrer" onClick={close}>Try AquaMind AI <Arrow /></a>
        </nav>
      </div>
    </div>
  </header>
}
