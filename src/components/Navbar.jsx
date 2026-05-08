import { useEffect, useState } from 'react'
import './Navbar.css'

// Цэс — текстээ ЭНД засаарай.
const links = [
  { id: 'home',     label: 'Нүүр' },
  { id: 'students', label: 'Сурагчид' },
  { id: 'gallery',  label: 'Зургийн сан' },
  { id: 'teacher',  label: 'Багш' },
  { id: 'about',    label: 'Бидний тухай' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  // гүйлгэх үед навиг агшина / харанхуйлна
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // одоо харагдаж буй хэсгийн линкийг идэвхтэй болгох
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)
    if (!sections.length) return

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const handleClick = (e, id) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner container">
        <a
          href="#home"
          className="nav__brand"
          aria-label="Indra Cyber School — нүүр хуудас"
          onClick={(e) => handleClick(e, 'home')}
        >
          <img
            src="/logo.webp"
            alt="Indra Cyber School Logo"
            className="nav__brand-logo"
            width="60"
            height="60"
            loading="eager"
            decoding="async"
          />
          <span className="nav__brand-text">
            <span className="nav__brand-name">Indra Cyber School</span>
            <span className="nav__brand-sub">Class 7-2 · 2026</span>
          </span>
        </a>

        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-label="Цэсийг нээх / хаах"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav__link ${active === link.id ? 'is-active' : ''}`}
              onClick={(e) => handleClick(e, link.id)}
            >
              <span className="nav__link-num">0{i + 1}</span>
              <span className="nav__link-text">{link.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
