import { site } from '../../data/site'

export function Logo() {
  return (
    <a className="brand" href="#home" aria-label={`${site.name} home`}>
      <img src={`${import.meta.env.BASE_URL}images/brand-mark.svg`} width="38" height="38" alt="" />
      <span className="brand-wordmark">AquaMind <span>AI</span></span>
    </a>
  )
}
