import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import './Nosotros.css'

export default function Nosotros() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  const values = [
    {
      title: 'Cumplimiento Normativo',
      desc: 'Aseguramos que cada operación respete la normativa aduanera vigente.',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
      ),
    },
    {
      title: 'Equipo Técnico Capacitado',
      desc: 'Profesionales especializados en cada área del comercio exterior.',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
    },
    {
      title: 'Cobertura Nacional',
      desc: 'Presencia en todas las aduanas del territorio paraguayo.',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
    },
  ]

  return (
    <section id="nosotros" className="nosotros section" ref={sectionRef}>
      <div className="container">

        {/* Editorial Header */}
        <div className="nosotros__header reveal">
          <span className="nosotros__eyebrow">Quiénes Somos</span>
          <h2 className="nosotros__title">
            Acerca de <em>Nosotros</em>
          </h2>
        </div>

        {/* Editorial Body: text left + magazine photo right */}
        <div className="nosotros__body">

          {/* Text column */}
          <div className="nosotros__text-col reveal reveal-delay-1">
            <p className="nosotros__lead">
              Somos un <strong>Estudio Aduanero</strong>, <strong>Agente de Transportes</strong> y <strong>Representaciones</strong>, que brinda soluciones al exigente mercado de importación y exportación de diversos productos, con funcionarios técnicos capacitados en importaciones, exportaciones, tránsitos y reembarques.
            </p>
            <p className="nosotros__sub">
              Cubrimos todas las aduanas del territorio paraguayo, ofreciendo un servicio integral y personalizado para cada cliente, garantizando eficiencia y cumplimiento normativo en todos nuestros procesos.
            </p>
          </div>

          {/* Magazine photo — with overlaid text */}
          <div className="nosotros__photo-wrap reveal reveal-delay-2">
            <img
              src="/foto-equipo.png"
              alt="Equipo humano de SABA Estudio Aduanero"
              className="nosotros__photo"
              width="800"
              height="533"
              loading="lazy"
            />

            {/* Overlay — magazine style text on photo */}
            <div className="nosotros__photo-overlay">
              <div className="nosotros__photo-overlay-inner">

                <div className="nosotros__photo-tag">
                  <span className="nosotros__photo-tag-line" />
                  <span>Nuestro Equipo Humano</span>
                </div>

                <div className="nosotros__photo-pull">
                  <span className="nosotros__photo-stat">15+</span>
                  <span className="nosotros__photo-stat-label">Años respaldando<br />operaciones en Paraguay</span>
                </div>

                <div className="nosotros__photo-divider" />

                <div className="nosotros__photo-cobertura">
                  Cobertura en todas<br />las aduanas del país
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Values grid */}
        <div className="nosotros__values-grid">
          {values.map((v, i) => (
            <div key={v.title} className={`nosotros__value-card reveal reveal-delay-${i + 1}`}>
              <div className="nosotros__value-icon">{v.icon}</div>
              <div className="nosotros__value-content">
                <h4 className="nosotros__value-title">{v.title}</h4>
                <p className="nosotros__value-desc">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
