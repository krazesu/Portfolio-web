import { useEffect, useState } from 'react'
import { availability, profile } from '../../data/portfolio'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import Button from '../../components/Button/Button'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  // Reset the "Copied" label after 2 seconds
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      /* clipboard blocked: the visible email address is still selectable */
    }
  }

  return (
    <section className="section contact" aria-labelledby="contact">
      <div className="container">
        <SectionHeading
          id="contact"
          title="Contact"
          subtitle="Hiring for a software role? Email is the quickest way to reach me."
        />

        <div className="contact__card">
          <div className="contact__top">
            <div className="contact__intro">
              <p className="contact__status">
                <span className="contact__dot" aria-hidden="true" />
                {availability.status}
              </p>
              <h3 className="contact__headline">{availability.headline}</h3>
              <p className="contact__roles">{availability.roles}</p>
              <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>

            <div className="contact__actions">
              <Button href={`mailto:${profile.email}`}>Email me</Button>
              <Button variant="secondary" type="button" onClick={copyEmail}>
                {copied ? 'Copied' : 'Copy email'}
              </Button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>

          <dl className="contact__facts">
            {availability.facts.map((f) => (
              <div key={f.label} className="contact__fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
            <div className="contact__fact">
              <dt>Links</dt>
              <dd className="contact__links">
                {profile.socials.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noreferrer noopener">{s.label}</a>
                ))}
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer noopener">Resume</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}