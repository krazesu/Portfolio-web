import { education, experience, type TimelineItem } from '../../data/portfolio'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Experience.css'

function Timeline({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <div>
      <h3 className="experience__col-title">{title}</h3>
      <ol className="timeline">
        {items.map((item) => (
          <li key={`${item.org}-${item.period}`} className="timeline__item">
            <p className="timeline__period">{item.period}</p>
            <h4 className="timeline__title">{item.title}</h4>
            <p className="timeline__org">{item.org}</p>
            <p className="timeline__desc">{item.description}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Experience() {
  return (
    <section className="section experience" aria-labelledby="experience">
      <div className="container">
        <SectionHeading id="experience" title="Experience and education" />
        <div className="experience__grid">
          <Timeline title="Experience" items={experience} />
          <Timeline title="Education" items={education} />
        </div>
      </div>
    </section>
  )
}
