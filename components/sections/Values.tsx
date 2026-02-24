'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const featured = [
  { numeral: 'II', text: 'If you paid for it, it\u2019s yours.' },
  { numeral: 'III', text: 'Your data never leaves your hands.' },
  { numeral: 'XII', text: 'Consequences should not be optional.' },
  { numeral: 'X', text: 'If it used to be good, someone made it worse on purpose.' },
]

export default function Values() {
  return (
    <section className="relative py-24 md:py-32 bg-navy-800 overflow-hidden">
      {/* Diagonal accent lines — slash motif */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 right-1/4 w-px h-[140%] bg-gradient-to-b from-transparent via-white/[0.08] to-transparent"
          style={{ transform: 'rotate(15deg)', transformOrigin: 'top center' }}
        />
        <div
          className="absolute top-0 right-[30%] w-px h-[140%] bg-gradient-to-b from-transparent via-white/[0.08] to-transparent"
          style={{ transform: 'rotate(15deg)', transformOrigin: 'top center' }}
        />
      </div>

      <div className="relative container mx-auto px-6">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-xs font-mono text-navy-400 tracking-widest uppercase mb-3">First Principles</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
              Not a mission statement.
            </h2>
            <p className="text-navy-300 max-w-xl leading-relaxed">
              The convictions this company was built on. Not aspirational. Operational.
            </p>
          </motion.div>

          <div className="space-y-6 mb-10">
            {featured.map((principle, index) => (
              <motion.div
                key={principle.numeral}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-baseline gap-4 pl-5 border-l-2 border-ember-500/30"
              >
                <span className="text-xs font-mono text-ember-500/60 tracking-widest flex-shrink-0">
                  {principle.numeral}
                </span>
                <p className="text-2xl md:text-3xl font-display font-medium text-white leading-snug">
                  {principle.text}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link
              href="/first-principles"
              className="group inline-flex items-center gap-2 text-sm text-ember-500 hover:text-ember-400 transition-colors duration-300"
            >
              Read all twelve
              <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
