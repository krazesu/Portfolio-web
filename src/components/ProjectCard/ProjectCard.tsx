import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../../data/portfolio'
import Tag from '../Tag/Tag'
import './ProjectCard.css'

export default function ProjectCard({ project }: { project: Project }) {
  const { slug, title, summary, tech, repoUrl, liveUrl } = project

  const summaryRef = useRef<HTMLParagraphElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [overflowing, setOverflowing] = useState(false)

  useLayoutEffect(() => {
    const el = summaryRef.current
    if (!el || expanded) return

    const check = () => setOverflowing(el.scrollHeight > el.clientHeight + 1)
    check()

    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [expanded, summary])

  const summaryId = `summary-${slug}`

  return (
    <article className="project-card">
      {/* Placeholder for a screenshot. Swap for an <img> when you have one. */}
      <div className="project-card__media">
        <img src={project.image} alt={`${title} project`} />
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        
        <p
          id={summaryId}
          ref={summaryRef}
          className={`project-card__summary ${expanded ? 'is-expanded' : ''}`}
        >
          {summary}
        </p>

        {overflowing && (
          <button
            type="button"
            className="project-card__toggle"
            aria-expanded={expanded}
            aria-controls={summaryId}
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? 'See less' : 'See more'}
          </button>
        )}

        <ul className="project-card__tech" aria-label="Technologies used">
          {tech.map((t) => <Tag key={t}>{t}</Tag>)}
        </ul>
      </div>

      <footer className="project-card__links">
        {repoUrl && <a href={repoUrl} className="project-card__primary" target="_blank" rel="noreferrer noopener">View project</a>}
        {liveUrl && <a href={liveUrl} target="_blank" rel="noreferrer noopener">Live site</a>}

        
        {/*
        Different project pages
        <Link to={`/projects/${slug}`} className="project-card__primary">View project</Link>
        {liveUrl && <a href={liveUrl} target="_blank" rel="noreferrer noopener">Live site</a>}
        {repoUrl && <a href={repoUrl} target="_blank" rel="noreferrer noopener">Source</a>}
        */}
      </footer>
    </article>
  )
}