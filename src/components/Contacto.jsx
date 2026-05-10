import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import useReveal from '../hooks/useReveal'
import './Contacto.css'

const EMAILJS_SERVICE_ID = 'service_8c3plnb'
const EMAILJS_TEMPLATE_ID = 'template_05z6b0p'
const EMAILJS_PUBLIC_KEY = '69_SCSQgEVRbsvSso'

const serviciosOptions = [
  'Despachos Aduaneros',
  'Agente de Transportes',
  'Representaciones',
  'Consultoría Normativa',
  'Otro',
]

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', servicio: '', mensaje: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  const validate = () => {
    const errs = {}
    if (!form.nombre.trim()) errs.nombre = 'El nombre es obligatorio'
    if (!form.email.trim()) errs.email = 'El correo electrónico es obligatorio'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Correo electrónico inválido'
    if (!form.telefono.trim()) errs.telefono = 'El teléfono es obligatorio'
    if (!form.servicio) errs.servicio = 'Seleccione un servicio'
    if (!form.mensaje.trim()) errs.mensaje = 'El mensaje es obligatorio'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.nombre,
          email: form.email,
          phone: form.telefono,
          service: form.servicio || 'No especificado',
          message: form.mensaje,
          time: new Date().toLocaleString('es-PY', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          }),
          year: new Date().getFullYear(),
        },
        EMAILJS_PUBLIC_KEY,
      )
      setStatus('sent')
      setTimeout(() => {
        setStatus('idle')
        setForm({ nombre: '', email: '', telefono: '', servicio: '', mensaje: '' })
      }, 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const infoItems = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: 'Dirección',
      value: 'Ruta Internacional PY02, Km. 12,5 (ALGESA)',
      value2: 'Ciudad del Este — Alto Paraná, Paraguay',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.29 6.29l1.05-1.05a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.86 16.92z"/>
        </svg>
      ),
      label: 'Teléfonos',
      lines: ['(+595 986) 442 527'],
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      label: 'Correo electrónico',
      value: 'info@sabaestudioaduanero.com.py',
      href: 'mailto:info@sabaestudioaduanero.com.py',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      label: 'Horario de atención',
      lines: ['Lunes a Viernes', '08:00 — 12:00 | 13:30 — 17:30'],
    },
  ]

  return (
    <section id="contacto" className="contacto section" ref={sectionRef}>
      <div className="container">
        <div className="contacto__header">
          <div className="contacto__header-main">
            <div className="divider reveal" />
            <p className="label reveal reveal-delay-1" style={{ color: 'var(--color-secondary)', marginBottom: '16px' }}>
              Hablemos
            </p>
            <h2 className="heading-1 reveal reveal-delay-2" style={{ color: 'var(--text-dark)' }}>
              Pongámonos en{' '}
              <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--color-secondary)' }}>Contacto</em>
            </h2>
          </div>
          <p className="contacto__header-desc reveal reveal-delay-2">
            Estamos aquí para atender sus consultas y asistirle en todas sus necesidades de comercio exterior. Nuestro equipo se pondrá en contacto a la brevedad.
          </p>
        </div>

        <div className="contacto__grid">
          <div className="contacto__info">
            <div className="contacto__cards reveal reveal-delay-1">
              {infoItems.map((item) => (
                <div key={item.label} className="contacto__card">
                  <div className="contacto__card-icon">{item.icon}</div>
                  <div className="contacto__card-body">
                    <span className="contacto__card-label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="contacto__card-value contacto__card-link">
                        {item.value}
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                        </svg>
                      </a>
                    ) : item.lines ? (
                      <div className="contacto__card-value">
                        {item.lines.map((line, j) => <span key={j}>{line}</span>)}
                      </div>
                    ) : (
                      <div className="contacto__card-value">
                        <span>{item.value}</span>
                        {item.value2 && <span className="contacto__card-value-sub">{item.value2}</span>}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contacto__map reveal reveal-delay-2">
              <div className="contacto__map-frame">
                <div className="contacto__map-accent" />
                <div className="contacto__map-label">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>Nuestra ubicación</span>
                </div>
                <div
                  className="contacto__map-overlay"
                  role="button"
                  tabIndex={0}
                  aria-label="Tocar para interactuar con el mapa"
                  onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.remove() }}
                  onClick={(e) => { e.currentTarget.remove() }}
                >
                  <span>Tocar para usar el mapa</span>
                </div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3028.5458928236035!2d-54.72172879300392!3d-25.486085957124505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94f687d04e9d3327%3A0x84a2f03432f42ced!2sSABA%20-%20Estudio%20Aduanero!5e0!3m2!1ses!2spy!4v1778371981305!5m2!1ses!2spy"
                  width="100%"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación SABA Estudio Aduanero"
                />
                <a
                  href="https://maps.app.goo.gl/LMLs5kb7eHKMFMyE6?g_st=ic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contacto__map-link"
                >
                  Abrir en Google Maps
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="contacto__form-wrap reveal reveal-delay-2">
            <div className="contacto__form-accent" />
            <div className="contacto__form-head">
              <h3 className="contacto__form-title">Envíenos su consulta</h3>
              <p className="contacto__form-desc">
                Complete el formulario y nos pondremos en contacto con usted a la brevedad.
              </p>
            </div>

            {status === 'sent' ? (
              <div className="contacto__success">
                <div className="contacto__success-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
                <h4>Su mensaje ha sido enviado</h4>
                <p>Nos pondremos en contacto con usted a la brevedad.</p>
              </div>
            ) : status === 'error' ? (
              <div className="contacto__success contacto__success--error">
                <div className="contacto__success-icon contacto__success-icon--error">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                </div>
                <h4>Error al enviar</h4>
                <p>Intente nuevamente. Si el problema persiste, comuníquese por teléfono o correo electrónico.</p>
              </div>
            ) : (
              <form className="contacto__form" onSubmit={handleSubmit} noValidate>
                <div className="contacto__row">
                  <div className={`contacto__field ${errors.nombre ? 'contacto__field--error' : ''}`}>
                    <label htmlFor="nombre">Nombre completo</label>
                    <input id="nombre" name="nombre" type="text" placeholder="Ingrese su nombre completo" value={form.nombre} onChange={handleChange} autocomplete="name" />
                    {errors.nombre && <span className="contacto__err" role="alert">{errors.nombre}</span>}
                  </div>
                  <div className={`contacto__field ${errors.email ? 'contacto__field--error' : ''}`}>
                    <label htmlFor="email">Correo electrónico</label>
                    <input id="email" name="email" type="email" placeholder="su@email.com" value={form.email} onChange={handleChange} autocomplete="email" />
                    {errors.email && <span className="contacto__err" role="alert">{errors.email}</span>}
                  </div>
                </div>

                <div className="contacto__row">
                  <div className={`contacto__field ${errors.telefono ? 'contacto__field--error' : ''}`}>
                    <label htmlFor="telefono">Teléfono</label>
                    <input id="telefono" name="telefono" type="tel" placeholder="+595 9XX XXX XXX" value={form.telefono} onChange={handleChange} autocomplete="tel" inputMode="tel" />
                    {errors.telefono && <span className="contacto__err" role="alert">{errors.telefono}</span>}
                  </div>
                  <div className={`contacto__field ${errors.servicio ? 'contacto__field--error' : ''}`}>
                    <label htmlFor="servicio">Servicio de interés</label>
                    <div className="contacto__select-wrap">
                      <select id="servicio" name="servicio" value={form.servicio} onChange={handleChange}>
                        <option value="">Seleccione un servicio</option>
                        {serviciosOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                      <svg className="contacto__select-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9l6 6 6-6"/>
                      </svg>
                    </div>
                    {errors.servicio && <span className="contacto__err" role="alert">{errors.servicio}</span>}
                  </div>
                </div>

                <div className={`contacto__field ${errors.mensaje ? 'contacto__field--error' : ''}`}>
                  <label htmlFor="mensaje">Mensaje</label>
                  <textarea id="mensaje" name="mensaje" rows={5} placeholder="Descríbanos cómo podemos asistirlo..." value={form.mensaje} onChange={handleChange} />
                  {errors.mensaje && <span className="contacto__err" role="alert">{errors.mensaje}</span>}
                </div>

                <button type="submit" className="btn btn-primary contacto__submit" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <span>Enviando...</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contacto__spinner" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" strokeDasharray="32" strokeDashoffset="32">
                          <animate attributeName="stroke-dashoffset" values="32;0" dur="1s" repeatCount="indefinite" />
                        </circle>
                      </svg>
                    </>
                  ) : (
                    <>
                      <span>Enviar mensaje</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
