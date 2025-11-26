import Hero from '@/components/sections/Hero'
import Ventures from '@/components/sections/Ventures'
import Values from '@/components/sections/Values'
import Metrics from '@/components/sections/Metrics'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Ventures />
      <Values />
      <Metrics />
      <Footer />
    </main>
  )
}
