import { useState, useEffect } from 'react'
import './Header.css'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="container header__inner">
          {/* Logo */}
          <a href="#inicio" className="header__logo" onClick={(e) => scrollTo(e, '#inicio')}>
            <img
              src={scrolled ? '/logo.svg?v=3' : '/saba_logo_blanco2.svg?v=3'}
              alt="SABA Estudio Aduanero"
              className="header__logo-img"
              style={{ width: '181px' }}
            />
          </a>

          {/* Desktop Nav */}
          <nav className="header__nav">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="header__nav-link"
                onClick={(e) => scrollTo(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Webmail CTA */}
          <div className="header__actions">
            <a
              href="https://cloudmail.sabaestudioaduanero.com.py/"
              target="_blank"
              rel="noopener noreferrer"
              className="header__webmail"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <span>Webmail</span>
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`header__hamburger ${menuOpen ? 'header__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        id="mobile-menu"
        role="dialog"
        aria-label="Menú de navegación"
        aria-modal="true"
      >
        <div className="mobile-menu__inner">
          <nav className="mobile-menu__nav">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-menu__link"
                style={{ transitionDelay: menuOpen ? `${i * 80 + 100}ms` : '0ms' }}
                onClick={(e) => scrollTo(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="https://cloudmail.sabaestudioaduanero.com.py/"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-menu__webmail"
            style={{ transitionDelay: menuOpen ? '500ms' : '0ms' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            Acceder al Webmail
          </a>
        </div>
      </div>
      {menuOpen && <div className="mobile-menu__backdrop" onClick={() => setMenuOpen(false)} />}
    </>
  )
}