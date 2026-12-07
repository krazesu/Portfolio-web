import { Link, useParams } from 'react-router-dom'
import { projects } from '../../data/portfolio'
import './ProjectPage.css'

/** Placeholder. Build the full case-study layout here later. */
export default function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  return (
    <section className="section project-page">
      <div className="container">
        <Link to={{ pathname: '/', hash: 'projects' }} className="project-page__back">Back to projects</Link>
        {project ? (
          <>
            <h1 className="project-page__title">{project.title}</h1>
            <p className="project-page__summary">{project.summary}</p>
            <p className="project-page__note">The full project page is coming soon.</p>
          </>
        ) : (
          <>
            <h1 className="project-page__title">Page not found</h1>
            <p className="project-page__summary">That page doesn't exist. Head back to the projects list.</p>
          </>
        )}
      </div>
    </section>
  )
}
