import { useState } from 'react'
import { useLang } from '../../i18n/LanguageContext.jsx'

export default function Contact() {
  const { content } = useLang()
  const { contact, ui } = content
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(ui.mailSubject(form.name))
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  const valid = form.name && form.email && form.message

  return (
    <section className="page-section">
      <header>
        <h2 className="page-title">{ui.contactTitle}</h2>
      </header>

      <p className="contact-lead">{ui.contactLead}</p>

      <form className="contact-form" onSubmit={onSubmit}>
        <div className="form-row">
          <input
            className="form-input"
            type="text"
            name="name"
            placeholder={ui.formName}
            value={form.name}
            onChange={onChange}
            required
          />
          <input
            className="form-input"
            type="email"
            name="email"
            placeholder={ui.formEmail}
            value={form.email}
            onChange={onChange}
            required
          />
        </div>
        <textarea
          className="form-input"
          name="message"
          placeholder={ui.formMessage}
          rows="5"
          value={form.message}
          onChange={onChange}
          required
        />
        <button className="form-btn" type="submit" disabled={!valid}>
          {ui.formSubmit}
        </button>
      </form>
    </section>
  )
}
