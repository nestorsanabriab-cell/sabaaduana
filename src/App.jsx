import { lazy, Suspense } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'

const Nosotros = lazy(() => import('./components/Nosotros'))
const Servicios = lazy(() => import('./components/Servicios'))
const Clientes = lazy(() => import('./components/Clientes'))
const Contacto = lazy(() => import('./components/Contacto'))
const Footer = lazy(() => import('./components/Footer'))

function SectionFallback() {
  return <div style={{ height: '200px', background: 'transparent' }} />
}

export default function App() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <Nosotros />
          <Servicios />
          <Clientes />
          <Contacto />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
