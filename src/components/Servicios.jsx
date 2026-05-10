import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import './Servicios.css'

const servicios = [
  {
    id: 'despachos',
    num: '01',
    title: 'Despachos Aduaneros',
    tagline: 'Gestión integral y cumplimiento normativo',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
    items: [
      'Despacho de Importación',
      'Despacho de Exportación',
    ],
  },
  {
    id: 'transporte',
    num: '02',
    title: 'Agente de Transportes',
    tagline: 'Representación logística integral',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2"/>
        <path d="M16 8h4l3 3v5h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    items: [
      'Entrada y Salida de medio de transportes',
      'Habilitación de Empresa de Transportes',
    ],
  },
  {
    id: 'representaciones',
    num: '03',
    title: 'Representaciones',
    tagline: 'Gestiones ante organismos oficiales',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    items: [
      'Representación ante la DNIT',
      'Gestiones ante la DINATRAN',
      'Trámites y Documentación',
      'Asesoría Especializada',
      'Consultoría Normativa',
    ],
  },
]

export default function Servicios() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  const scrollToContact = (e) => {
    e.stopPropagation()
    document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="servicios" className="servicios section" ref={sectionRef}>
      <div className="container">
        <div className="servicios__header reveal">
          <div className="divider" />
          <p className="label" style={{ color: 'var(--text-muted)' }}>
            Especialidades
          </p>
          <h2 className="servicios__title">
            Nuestros{' '}
            <em>Servicios</em>
          </h2>
          <p className="servicios__desc">
            Soluciones integrales para cada necesidad de su operación de comercio exterior, respaldadas por años de trayectoria y un equipo técnico especializado.
          </p>
        </div>

        <div className="servicios__grid reveal reveal-delay-1">
          {servicios.map((svc) => (
            <div
              key={svc.id}
              className="servicios__card"
            >
              <div className="servicios__card-accent" />
              <span className="servicios__card-num">{svc.num}</span>
              <div className="servicios__card-icon">{svc.icon}</div>
              <h3 className="servicios__card-title">{svc.title}</h3>
              <p className="servicios__card-tag">{svc.tagline}</p>

              <div className="servicios__card-items">
                {svc.items.map((item) => (
                  <div key={item} className="servicios__card-item">
                    <div className="servicios__card-item-dot" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="servicios__card-footer"
                onClick={scrollToContact}
              >
                <span>Solicitar información</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
