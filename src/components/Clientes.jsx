import { useState, useRef, useEffect } from 'react'
import anime from 'animejs'
import useReveal from '../hooks/useReveal'
import './Clientes.css'

const clientesList = [
  { nombre: 'TRANSPORTADORA BINACIONAL LTDA' },
  { nombre: 'BINACIONAL ASSESORIA DE COM. EXT. E LOG. LTDA.' },
  { nombre: 'TRANSPORTADORA BINACIONAL SRL' },
  { nombre: 'ITACORA LOGISTICA S.A.' },
  { nombre: 'AGRIBAG S.A.' },
  { nombre: 'BRILHANTE TRANSP NAC E INT LTD.' },
  { nombre: 'TRANSPORTES RODOVIARIOS LETSARA LTDA.' },
  { nombre: 'CARGA GRANEL S.A.' },
  { nombre: 'ADAMES TRANSP. DE CARGAS RODOV. NAC. E INT. LTDA.' },
  { nombre: 'MACC S.R.L. AGRICULTURA DE PRECISION' },
  { nombre: 'ROFRAN TRANSPORTES LTDA' },
  { nombre: 'SD LOGISTICA INTERNACIONAL LTDA. ME.' },
  { nombre: 'TRANSPORTES CAVALINHO LTDA' },
  { nombre: 'BOA ESPERANCA TRANSPORTES LTDA.' },
  { nombre: 'RODOMORGAN TRANSP INT LTDA' },
  { nombre: 'SULCARGO TRANSPORTES LTDA.' },
  { nombre: 'MORGAN, GLINKE & SANTOS LOGISTICA LTDA.' },
  { nombre: 'WORLD BRASIL COMERCIO E LOGISTICA LTDA.' },
  { nombre: 'CONTISUL TRANSPORTES LTDA.' },
  { nombre: 'TRANSPORTADORA TRANS TORRES LTDA.' },
  { nombre: 'MATTE & VINICIUS S.R.L.' },
  { nombre: 'GRUPO MORO S.A.' },
  { nombre: 'ZUKI TRANSPORTES LTDA.' },
  { nombre: 'QBOX TRANSP. NAC. E INT. LTDA. - BRASIL' },
  { nombre: 'CLC GROUP S.A.' },
  { nombre: 'CLC LOGISTICA LTDA.' },
  { nombre: 'RODOVAN TRANSPORTES E LOGISTICA LTDA.' },
  { nombre: 'IMPORTADORA JMG THOR.PY E.A.S. - IMPORTADOR' },
  { nombre: 'ABC CARGAS LTDA.' },
  { nombre: 'ADRIELLY TRANSPORTES LTDA.' },
  { nombre: 'TRANZIRAN TRANSPORTES LTDA' },
  { nombre: 'CALLEGARO & JESUS LTDA.' },
  { nombre: 'GLOBAL TRANSP., COM. E REP. LTDA.' },
  { nombre: 'JC LOG. EM TRANSP. E COLHEITAS LTDA.' },
]

export default function Clientes() {
  const [expanded, setExpanded] = useState(false)
  const sectionRef = useRef(null)
  const listRef = useRef(null)
  useReveal(sectionRef)

  useEffect(() => {
    if (expanded && listRef.current) {
      const items = listRef.current.querySelectorAll('.clientes__list-item')
      anime({
        targets: items,
        opacity: [0, 1],
        translateY: [8, 0],
        delay: anime.stagger(25),
        duration: 350,
        easing: 'easeOutCubic',
      })
    }
  }, [expanded])

  return (
    <section id="clientes" className="clientes section" ref={sectionRef}>
      <div className="container">
        <div className="clientes__header reveal">
          <div className="divider" />
          <p className="label" style={{ color: 'var(--text-muted)' }}>
            Confían en nosotros
          </p>
          <h2 className="clientes__title">
            Algunos de nuestros{' '}
            <em>Clientes</em>
          </h2>
          <p className="clientes__desc">
            Empresas líderes del mercado paraguayo y regional respaldan nuestra trayectoria, confiando en nosotros para la gestión de sus operaciones de comercio exterior.
          </p>
        </div>

        <div className="clientes__image-wrap reveal reveal-delay-1">
          <img
            src="/Clientes.png"
            alt="Clientes que confían en SABA Estudio Aduanero"
            className="clientes__image"
            loading="lazy"
            width="1200"
            height="200"
          />
          <div className="clientes__image-overlay" />
        </div>

        <div className="clientes__toggle-wrap reveal reveal-delay-2">
          <button
            type="button"
            className={`clientes__toggle ${expanded ? 'clientes__toggle--open' : ''}`}
            onClick={() => setExpanded(!expanded)}
          >
            <span>{expanded ? 'Ocultar listado' : 'Ver listado completo'}</span>
            <svg
              width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="clientes__toggle-chevron"
            >
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>

        <div className={`clientes__list ${expanded ? 'clientes__list--open' : ''}`} ref={listRef}>
          {expanded && clientesList.map((item, i) => (
            <div key={i} className="clientes__list-item">
              <span className="clientes__list-dot" />
              <span className="clientes__list-name">{item.nombre}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
