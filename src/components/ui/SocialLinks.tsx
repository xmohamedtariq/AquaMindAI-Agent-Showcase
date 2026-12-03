import { site } from '../../data/site'
import '../../styles/personal-brand.css'

function GitHubIcon() {
  return <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.48 11.48 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.93.43.37.82 1.1.82 2.22v3.3c0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12C24 5.37 18.63 0 12 0Z"/></svg>
}
function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.65c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.77 1.2-1.77 2.44V19h-3V9.5h2.88v1.3h.04a3.15 3.15 0 0 1 2.83-1.55C18.46 9.25 19 11.22 19 13.78V19Z"/></svg>
}
function PersonalBrandIcon() {
  return <img className="mt-brand-icon" src={`${import.meta.env.BASE_URL}images/mt-brand.png`} alt="" width="47" height="47" aria-hidden="true" />
}
const githubProfile = 'https://github.com/xmohamedtariq'

export function SocialLinks({ footer = false }: { footer?: boolean }) {
  return <nav className={`social-links${footer ? ' social-links-footer' : ''}`} aria-label={footer ? 'Developer profiles in footer' : 'Developer profiles'}>
    <a href={githubProfile} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub profile"><GitHubIcon /></a>
    <a href={site.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn profile"><LinkedInIcon /></a>
    <a className={`portfolio-link${footer ? ' developer-signature' : ''}`} href={site.portfolio} target="_blank" rel="noopener noreferrer" title="Mohammed Tariq - Portfolio" aria-label="Mohammed Tariq - Personal portfolio website"><PersonalBrandIcon />{footer && <span>Built by Mohammed Tariq</span>}</a>
  </nav>
}
