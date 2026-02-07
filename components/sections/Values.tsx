'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const featured = [
  'If you paid for it, it\u2019s yours.',
  'Your data never leaves your hands.',
  'Margins exist to sustain, not to extract.',
  'Consequences should not be optional.',
]

export default function Values() {
  return (
    <section className="relative py-20 bg-navy-900 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8c90d06_1px,transparent_1px),linear-gradient(to_bottom,#f8c90d06_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-start md:justify-between gap-10"
          >
            <div className="md:w-1/3">
              <p className="text-sm font-medium text-gold-500/60 tracking-widest uppercase mb-2">
                First Principles
              </p>
              <p className="text-navy-400 text-sm leading-relaxed">
                The convictions this company was built on. Not aspirational. Operational.
              </p>
              <Link
                href="/first-principles"
                className="inline-flex items-center gap-1.5 mt-4 text-sm text-gold-500/70 hover:text-gold-400 transition-colors duration-300"
              >
                Read all twelve
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <div className="md:w-2/3">
              <div className="space-y-4">
                {featured.map((principle, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-lg md:text-xl font-display font-medium text-white/80 pl-4 border-l border-gold-500/20"
                  >
                    {principle}
                  </motion.p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
