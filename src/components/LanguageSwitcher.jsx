import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function LanguageSwitcher() {
  const { lang, setLang, languages } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  const current = languages.find((l) => l.code === lang) || languages[0]

  // Tashqariga bosilganda menyuni yopish
  useEffect(() => {
    if (!open) return
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  const choose = (code) => {
    setLang(code)
    setOpen(false)
  }

  return (
    <div className="lang" ref={ref}>
      <button
        className="lang__btn"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Til / Language"
      >
        <span className="lang__flag">{current.flag}</span>
        <span className="lang__code">{current.short}</span>
        <span className="lang__caret">{open ? '▴' : '▾'}</span>
      </button>

      {open && (
        <ul className="lang__menu" role="listbox">
          {languages.map((l) => (
            <li key={l.code}>
              <button
                className={`lang__option ${l.code === lang ? 'lang__option--active' : ''}`}
                onClick={() => choose(l.code)}
                role="option"
                aria-selected={l.code === lang}
              >
                <span className="lang__flag">{l.flag}</span>
                <span>{l.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
