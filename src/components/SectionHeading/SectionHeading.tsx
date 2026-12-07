import './SectionHeading.css'

interface Props {
  id: string
  title: string
  subtitle?: string
}

export default function SectionHeading({ id, title, subtitle }: Props) {
  return (
    <header className="section-heading">
      <h2 id={id} className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </header>
  )
}
