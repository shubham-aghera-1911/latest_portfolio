import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'
import { scrollToTop } from '../lib/scroll'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-line">DESIGNED WITH CURIOSITY. BUILT WITH CODE.</p>
        <SocialLinks className="footer-social" />
        <p className="copy">&copy; {new Date().getFullYear()} {profile.name}</p>
        <button className="top-btn" onClick={scrollToTop} aria-label="Back to top" data-cursor><ArrowUp size={18} /></button>
      </div>
    </footer>
  )
}
