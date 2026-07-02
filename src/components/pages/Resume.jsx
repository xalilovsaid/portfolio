import { useLang } from '../../i18n/LanguageContext.jsx'

function Timeline({ icon, title, items }) {
  const visible = items.filter((it) => it.title || it.text)
  if (visible.length === 0) return null

  return (
    <section className="timeline">
      <div className="timeline__head">
        <div className="timeline__icon">{icon}</div>
        <h3 className="timeline__heading">{title}</h3>
      </div>

      <ol className="timeline__list">
        {visible.map((it, i) => (
          <li key={i} className="timeline-item">
            <h4 className="timeline-item__title">{it.title}</h4>
            {it.period && <span className="timeline-item__period">{it.period}</span>}
            {it.text && <p className="timeline-item__text">{it.text}</p>}
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function Resume() {
  const { content } = useLang()
  const { experience, education, skillBars, ui } = content

  return (
    <section className="page-section">
      <header>
        <h2 className="page-title">{ui.resumeTitle}</h2>
      </header>

      <Timeline icon="💼" title={ui.experienceTitle} items={experience} />
      <Timeline icon="🎓" title={ui.educationTitle} items={education} />

      <section className="skills-block">
        <h3 className="skills-block__heading">{ui.skillsTitle}</h3>
        <ul className="skills-bars">
          {skillBars.map((s) => (
            <li key={s.name} className="skill-bar">
              <div className="skill-bar__top">
                <h5>{s.name}</h5>
                <data>{s.value}%</data>
              </div>
              <div className="skill-bar__track">
                <div className="skill-bar__fill" style={{ width: `${s.value}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
