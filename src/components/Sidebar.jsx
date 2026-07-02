import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'

function InitialsAvatar({ name }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
  return <div className="avatar avatar--placeholder">{initials}</div>
}

export default function Sidebar() {
  const { content } = useLang()
  const { profile, contact, ui } = content
  const [open, setOpen] = useState(false)
  const [imgOk, setImgOk] = useState(true)

  const socials = [
    contact.github && { label: 'GitHub', href: contact.github },
    contact.linkedin && { label: 'LinkedIn', href: contact.linkedin },
    contact.telegram && { label: 'Telegram', href: contact.telegram },
  ].filter(Boolean)

  const infoItems = [
    contact.email && {
      label: ui.email,
      icon: '✉️',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    contact.phone && {
      label: ui.phone,
      icon: '📞',
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, '')}`,
    },
    profile.location && { label: ui.location, icon: '📍', value: profile.location, href: null },
  ].filter(Boolean)

  return (
    <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
      <div className="sidebar__top">
        <figure className="avatar-box">
          {imgOk ? (
            <img
              className="avatar"
              src={profile.photo}
              alt={profile.name}
              onError={() => setImgOk(false)}
            />
          ) : (
            <InitialsAvatar name={profile.name} />
          )}
        </figure>

        <div className="sidebar__intro">
          <h1 className="sidebar__name">{profile.name}</h1>
          <p className="sidebar__title">{profile.role}</p>
        </div>

        <button
          className="sidebar__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={ui.showContacts}
        >
          <span>{open ? ui.close : ui.contacts}</span>
          <span className="sidebar__toggle-icon">{open ? '▴' : '▾'}</span>
        </button>
      </div>

      <div className="sidebar__more">
        <div className="separator" />

        <ul className="contacts-list">
          {infoItems.map((item) => (
            <li key={item.label} className="contact-item">
              <div className="contact-icon">{item.icon}</div>
              <div className="contact-info">
                <p className="contact-title">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="contact-link">{item.value}</a>
                ) : (
                  <span className="contact-link">{item.value}</span>
                )}
              </div>
            </li>
          ))}
        </ul>

        {socials.length > 0 && (
          <>
            <div className="separator" />
            <ul className="social-list">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="social-link">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </aside>
  )
}
