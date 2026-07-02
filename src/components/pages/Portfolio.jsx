import { useState } from 'react'
import { useLang } from '../../i18n/LanguageContext.jsx'

function ProjectCard({ project }) {
  const [imgOk, setImgOk] = useState(true)

  const Wrapper = project.link ? 'a' : 'div'
  const wrapperProps = project.link
    ? { href: project.link, target: '_blank', rel: 'noreferrer' }
    : {}

  return (
    <li className="project-item">
      <Wrapper className="project-card" {...wrapperProps}>
        <figure className="project-card__media">
          {project.preview ? (
            <iframe
              className="project-card__frame"
              src={project.preview}
              title={project.name}
              loading="lazy"
              scrolling="no"
              tabIndex={-1}
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin"
            />
          ) : imgOk && project.image ? (
            <img src={project.image} alt={project.name} onError={() => setImgOk(false)} />
          ) : (
            <div className="project-card__media-placeholder">{project.name}</div>
          )}
          <div className="project-card__overlay">
            <span className="project-card__eye">↗</span>
          </div>
        </figure>

        <div className="project-card__body">
          <div className="project-card__head">
            <h3 className="project-card__title">{project.name}</h3>
            {project.status && (
              <span className="project-card__status">
                <span className="status-dot" /> {project.status}
              </span>
            )}
          </div>
          {project.category && <p className="project-card__category">{project.category}</p>}
          <p className="project-card__desc">{project.description}</p>

          {project.highlights?.length > 0 && (
            <ul className="project-card__highlights">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}

          <div className="project-card__tags">
            {project.tags?.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </Wrapper>
    </li>
  )
}

export default function Portfolio() {
  const { content } = useLang()
  const { projects, skillGroups, ui } = content

  return (
    <section className="page-section">
      <header>
        <h2 className="page-title">{ui.portfolioTitle}</h2>
      </header>

      <ul className="project-list">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </ul>

      <section className="skills-block">
        <h3 className="skills-block__heading">{ui.technologiesTitle}</h3>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
              <h4 className="skill-group__title">{group.title}</h4>
              <ul className="skill-group__chips">
                {group.items.map((item) => (
                  <li key={item} className="chip">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </section>
  )
}
