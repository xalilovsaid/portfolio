import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import About from './components/pages/About.jsx'
import Resume from './components/pages/Resume.jsx'
import Portfolio from './components/pages/Portfolio.jsx'
import Contact from './components/pages/Contact.jsx'
import { useLang } from './i18n/LanguageContext.jsx'

const TAB_KEYS = ['about', 'resume', 'portfolio', 'contact']

export default function App() {
  const { content } = useLang()
  const [active, setActive] = useState('about')

  const tabs = TAB_KEYS.map((key) => ({ key, label: content.ui.tabs[key] }))

  return (
    <main className="layout">
      <Sidebar />

      <div className="main-content">
        <Navbar tabs={tabs} active={active} onChange={setActive} />

        <article className="page">
          {active === 'about' && <About />}
          {active === 'resume' && <Resume />}
          {active === 'portfolio' && <Portfolio />}
          {active === 'contact' && <Contact />}
        </article>
      </div>
    </main>
  )
}
