import { profile } from '../../data/portfolio'
import Button from '../../components/Button/Button'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__greeting">Hi, I'm {profile.name}</p>
          <h1 id="hero-title" className="hero__title">{profile.role}</h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__actions">
            <Button to={{ pathname: '/', hash: 'contact' }}>Contact me</Button>
            <Button variant="secondary" to={{ pathname: '/', hash: 'projects' }}>View projects</Button>
            <Button variant="ghost" href={profile.resumeUrl}>Download resume</Button>
          </div>
        </div>

        <pre className="hero__code" aria-hidden="true">
          <code>
            <span className="c-key">const</span> developer = {'{'}{'\n'}
            {'  '}name: <span className="c-str">'{profile.name}'</span>,{'\n'}
            {'  '}Skills: [<span className="c-str">'Java'</span>, <span className="c-str">'Python'</span>, <span className="c-str">'TypeScript'</span>],{'\n'}
            {'  '}location: <span className="c-str">'{profile.location}'</span>,{'\n'}
            {'  '}openToWork: <span className="c-key">true</span>,{'\n'}
            {'}'}
          </code>
        </pre>
      </div>
    </section>
  )
}
