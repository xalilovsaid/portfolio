import LanguageSwitcher from './LanguageSwitcher.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar({ tabs, active, onChange }) {
  return (
    <nav className="navbar">
      <ul className="navbar__list">
        {tabs.map((tab) => (
          <li key={tab.key}>
            <button
              className={`navbar__link ${active === tab.key ? 'navbar__link--active' : ''}`}
              onClick={() => onChange(tab.key)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      <ThemeToggle />
      <LanguageSwitcher />
    </nav>
  )
}
