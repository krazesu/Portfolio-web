import { about, profile } from '../../data/portfolio'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './About.css'

export default function About() {
  return (
    <section className="section about" aria-labelledby="about">
      <div className="container">
        <SectionHeading id="about" title="About me" />

        <div className="about__top">
          <div className="about__text">
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <img
            className="about__photo"
            src="/profile.png"
            alt={`Portrait of ${profile.name}`}
            width={480}
            height={320}
          />
        </div>

        <dl className="about__facts">
          {about.facts.map((f) => (
            <div key={f.label} className="about__fact">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}