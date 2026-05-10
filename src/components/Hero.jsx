import { useEffect, useRef } from 'react'
import anime from 'animejs'
import './Hero.css'

const stats = [
  { raw: 15, suffix: '+', label: 'Años de\nExperiencia', color: 'blue' },
  { raw: 5000, suffix: '+', label: 'Despachos\nRealizados', color: 'gold', format: true },
  { raw: 500, suffix: '+', label: 'Clientes\nSatisfechos', color: 'blue' },
]

export default function Hero() {
  const sectionRef = useRef(null)
  const statRefs = useRef([])

  useEffect(() => {
    let raf
    const bg = sectionRef.current?.querySelector('.hero__bg')

    const onScroll = () => {
      if (raf || window.innerWidth < 768) return
      raf = requestAnimationFrame(() => {
        if (bg) bg.style.transform = `translateY(${window.scrollY * 0.4}px)`
        raf = null
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          stats.forEach((s, i) => {
            const el = statRefs.current[i]
            if (!el) return
            if (prefersReduced) {
              const v = s.format ? s.raw.toLocaleString('es-ES') : s.raw
              el.textContent = v + s.suffix
              return
            }
            const obj = { val: 0 }
            anime({
              targets: obj,
              val: s.raw,
              round: 1,
              easing: 'easeInOutExpo',
              duration: 1800,
              delay: i * 200,
              update: () => {
                const v = s.format ? obj.val.toLocaleString('es-ES') : obj.val
                el.textContent = v + s.suffix
              },
            })
          })
          observer.unobserve(entries[0].target)
        }
      },
      { threshold: 0.4 }
    )
    const statsCard = sectionRef.current?.querySelector('.hero__stats-card')
    if (statsCard) observer.observe(statsCard)

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  const scrollTo = (href) => {
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="inicio" className="hero" ref={sectionRef}>
      {/* Background */}
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
        <div className="hero__grid" />
        <div className="hero__noise" />
      </div>

      {/* Decorative floating shapes */}
      <div className="hero__floating-shapes">
        <div className="hero__shape hero__shape--1" />
        <div className="hero__shape hero__shape--2" />
        <div className="hero__shape hero__shape--3" />
      </div>

      <div className="container hero__content">
        {/* Left column */}
        <div className="hero__left">
<div className="tag hero__tag">
              <span className="tag-dot" />
              Referentes en Comercio Exterior — Paraguay
            </div>

            <h1 className="hero__title">
              <span className="hero__title-top">SABA</span>
              <span className="hero__title-bottom">
                <span className="hero__title-stroke">Estudio</span>
                <br />
                <em className="hero__title-italic">Aduanero</em>
              </span>
            </h1>

            <p className="hero__desc">
              Más de 15 años respaldando operaciones de importación, exportación y logística internacional en el Paraguay, con eficiencia, precisión y cumplimiento normativo absoluto.
            </p>

            <div className="hero__pillars">
              {[
                { label: 'Despachos Aduaneros' },
                { label: 'Agente de Transportes' },
                { label: 'Representaciones' },
              ].map((p) => (
                <div key={p.label} className="hero__pillar">
                  <span className="hero__pillar-dot" />
                  <span>{p.label}</span>
                </div>
              ))}
            </div>

            <div className="hero__ctas">
              <button className="btn btn-primary" onClick={() => scrollTo('#nosotros')}>
                <span>Conocer más</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <button className="btn btn-secondary" onClick={() => scrollTo('#contacto')}>
                <span>Contactar ahora</span>
              </button>
            </div>
        </div>

        {/* Right column - Stats */}
        <div className="hero__right">
          <div className="hero__stats-card">
            <div className="hero__stats-header">
              <div className="hero__stats-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <span className="label" style={{ color: 'var(--text-muted)' }}>Trayectoria</span>
            </div>

            <div className="hero__stats-grid">
              {stats.map((s, i) => (
                <div key={s.label} className={`hero__stat hero__stat--${s.color}`}>
                  <span
                    className="hero__stat-num"
                    ref={(el) => { statRefs.current[i] = el }}
                  >0{s.suffix}</span>
                  <span className="hero__stat-label">
                    {s.label.split('\n').map((l, j) => <span key={j}>{l}<br /></span>)}
                  </span>
                </div>
              ))}
            </div>

            <div className="hero__stats-footer">
              <div className="hero__stats-bar">
                <div className="hero__stats-bar-fill" />
              </div>
              <span className="hero__stats-footer-text">
                Cobertura en todas las aduanas del territorio paraguayo
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-inner">
          <span className="hero__scroll-text">Scroll</span>
          <div className="hero__scroll-line">
            <div className="hero__scroll-dot" />
          </div>
        </div>
      </div>
    </section>
  )
}