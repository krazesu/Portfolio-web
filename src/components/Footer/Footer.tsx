import { profile } from '../../data/portfolio'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with Vite, React, and TypeScript</p>
      </div>
    </footer>
  )
}
