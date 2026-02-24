'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-900">
      {/* Noise texture */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {/* Slow ambient gradient — CSS-only, no JS overhead */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[120%] h-[120%] -top-[10%] -left-[10%] opacity-[0.30]"
          style={{
            background: 'radial-gradient(ellipse at 30% 50%, #C92A2A 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, #1a4480 0%, transparent 50%)',
            animation: 'ambientLeft 20s ease-in-out infinite alternate',
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="flex items-start gap-6 md:gap-8">
          {/* Accent bar — sits flush against the headline */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block w-1 self-stretch bg-ember-500 rounded-full origin-top flex-shrink-0"
          />

          <div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display font-bold text-white leading-[0.9] mb-8"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
            >
              Technology
              <br />
              Without
              <br />
              <span className="text-ember-500">Compromise</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg md:text-xl text-navy-200 max-w-2xl leading-relaxed mb-10"
            >
              Five ventures. One founder. Fifteen years of building software
              for people who got tired of being the product.
            </motion.p>

            <motion.a
              href="#ventures"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="group inline-flex items-center gap-2 text-white/90 hover:text-ember-500 transition-colors duration-300 text-sm tracking-wide uppercase"
            >
              See what we&apos;re building
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
