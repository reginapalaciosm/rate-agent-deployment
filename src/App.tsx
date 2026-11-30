import { SkipLink } from './components/layout/SkipLink'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Roadmap } from './components/sections/Roadmap'
import { Sop } from './components/sections/Sop'
import { KpiDashboard } from './components/sections/KpiDashboard'
import { RiskRegister } from './components/sections/RiskRegister'
import { Contact } from './components/sections/Contact'

export function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Roadmap />
        <Sop />
        <KpiDashboard />
        <RiskRegister />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
