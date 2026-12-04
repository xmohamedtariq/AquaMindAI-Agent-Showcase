import { Customers } from './sections/Customers'
import { DocumentationCenter } from './sections/DocumentationCenter'
import { ImpactCalculator } from './sections/ImpactCalculator'
import { Collaboration } from './sections/Collaboration'
import { TrustCenter } from './sections/TrustCenter'
import { InteractiveArchitecture } from './sections/InteractiveArchitecture'
import { InvestigationLab } from './sections/InvestigationLab'
import { Navbar } from './components/Navbar'
import { Logo } from './components/ui/Logo'
import { Hero } from './sections/Hero'
import { CaseStudy, Developer } from './sections/Showcase'
import { Videos } from './sections/Videos'
import { SocialLinks } from './components/ui/SocialLinks'
import { site } from './data/site'

export default function App() {
  return <div className="app-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">
      <Videos />
      <Hero />
      <Customers />
      <CaseStudy />
      <ImpactCalculator />
      <Collaboration />
      <InvestigationLab />
      <InteractiveArchitecture />
      <TrustCenter />
      <DocumentationCenter />
      <Developer />
    </main>
    <footer className="site-footer"><div className="shell footer-inner"><Logo/><nav aria-label="Footer navigation"><a href={site.repository} target="_blank" rel="noopener noreferrer">Source code</a><a href={site.alternateApp} target="_blank" rel="noopener noreferrer">Streamlit demo</a><a href="#videos">Videos</a></nav><SocialLinks footer /></div></footer>
  </div>
}
