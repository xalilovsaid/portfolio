import { useLang } from '../../i18n/LanguageContext.jsx'

export default function About() {
  const { content } = useLang()
  const { about, services, ui } = content

  return (
    <section className="page-section">
      <header>
        <h2 className="page-title">{ui.aboutTitle}</h2>
      </header>

      <div className="about-text">
        {about.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <section className="service">
        <h3 className="service__heading">{ui.servicesTitle}</h3>

        <ul className="service__list">
          {services.map((s) => (
            <li key={s.title} className="service-item">
              <div className="service-item__icon">{s.icon}</div>
              <div className="service-item__content">
                <h4 className="service-item__title">{s.title}</h4>
                <p className="service-item__text">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
