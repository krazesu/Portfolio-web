import { skillGroups } from '../../data/portfolio'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import Tag from '../../components/Tag/Tag'
import './Skills.css'

export default function Skills() {
  return (
    <section className="section skills" aria-labelledby="skills">
      <div className="container">
        <SectionHeading id="skills" title="Technical skills" subtitle="Tools I use." />
        <div className="skills__grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="skills__group">
              <h3 className="skills__group-title">{group.title}</h3>
              <ul className="skills__list">
                {group.skills.map((s) => <Tag key={s}>{s}</Tag>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
