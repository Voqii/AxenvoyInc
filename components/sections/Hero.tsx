'use client'

import { motion } from 'framer-motion'

// Pre-computed particle positions to avoid runtime calculations
const particles = [
  { x: 15, y: 20, endX: 45, endY: 70, delay: 0, duration: 18 },
  { x: 80, y: 10, endX: 30, endY: 50, delay: 2, duration: 20 },
  { x: 50, y: 80, endX: 70, endY: 20, delay: 4, duration: 16 },
  { x: 25, y: 60, endX: 85, endY: 30, delay: 1, duration: 22 },
  { x: 90, y: 45, endX: 20, endY: 80, delay: 3, duration: 19 },
  { x: 10, y: 85, endX: 60, endY: 15, delay: 5, duration: 17 },
  { x: 70, y: 30, endX: 15, endY: 65, delay: 2.5, duration: 21 },
  { x: 40, y: 5, endX: 55, endY: 90, delay: 1.5, duration: 23 },
  { x: 5, y: 45, endX: 75, endY: 25, delay: 0.5, duration: 19 },
  { x: 95, y: 70, endX: 35, endY: 10, delay: 3.5, duration: 17 },
  { x: 60, y: 15, endX: 25, endY: 85, delay: 1, duration: 21 },
  { x: 30, y: 90, endX: 80, endY: 40, delay: 4.5, duration: 18 },
  { x: 85, y: 25, endX: 10, endY: 75, delay: 2, duration: 20 },
  { x: 20, y: 35, endX: 65, endY: 95, delay: 0.8, duration: 22 },
  { x: 75, y: 55, endX: 40, endY: 5, delay: 3, duration: 16 },
  { x: 45, y: 95, endX: 90, endY: 35, delay: 5.5, duration: 19 },
  { x: 8, y: 65, endX: 55, endY: 20, delay: 1.2, duration: 21 },
  { x: 55, y: 40, endX: 15, endY: 90, delay: 2.8, duration: 17 },
  { x: 35, y: 8, endX: 70, endY: 60, delay: 4, duration: 23 },
  { x: 92, y: 85, endX: 25, endY: 45, delay: 0.3, duration: 18 },
  { x: 12, y: 50, endX: 85, endY: 15, delay: 3.2, duration: 20 },
  { x: 68, y: 75, endX: 30, endY: 30, delay: 1.8, duration: 19 },
  { x: 48, y: 25, endX: 5, endY: 70, delay: 4.2, duration: 21 },
  { x: 78, y: 92, endX: 50, endY: 55, delay: 2.5, duration: 16 },
  { x: 22, y: 12, endX: 95, endY: 80, delay: 0.6, duration: 22 },
  { x: 88, y: 38, endX: 18, endY: 58, delay: 3.8, duration: 18 },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-900">
      <div className="absolute inset-0 bg-gradient-mesh opacity-40" />

      {/* CSS-animated particles - much more performant than Framer Motion for continuous animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gold-400 rounded-full opacity-30 animate-particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              '--end-x': `${p.endX - p.x}vw`,
              '--end-y': `${p.endY - p.y}vh`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Static blur orbs - removed animation to reduce GPU load */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-navy-400 rounded-full mix-blend-multiply filter blur-3xl opacity-8" />
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gold-600 rounded-full mix-blend-multiply filter blur-3xl opacity-15" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d2f5d11_1px,transparent_1px),linear-gradient(to_bottom,#0d2f5d11_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative z-10 container mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 mb-8 rounded-full bg-gold-500/10 border border-gold-500/30 backdrop-blur-sm"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
            </span>
            <span className="text-gold-400 font-medium text-sm">Building the Future of Innovation</span>
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight"
        >
          Technology
          <br />
          <span className="bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent">
            Without Compromise
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-2xl text-navy-200 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Axiom and Envoi—a reconciliation between the Affirmative Truth and the Quintessential End.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#ventures"
            className="group relative px-8 py-4 bg-gradient-to-r from-gold-400 to-gold-600 text-navy-900 font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-gold-500/50"
          >
            <span className="relative z-10">See What We&apos;re Building</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gold-500 to-gold-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>

          <a
            href="#contact"
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full transition-all duration-300 hover:bg-white hover:text-navy-900 hover:scale-105"
          >
            Get in Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20"
        >
          <a href="#ventures" className="inline-block">
            <div className="w-6 h-10 border-2 border-gold-400 rounded-full flex items-start justify-center p-2 animate-bounce-slow">
              <div className="w-1 h-2 bg-gold-400 rounded-full" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
