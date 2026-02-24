'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CareersPage() {
  return (
    <main className="min-h-screen pt-16 bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#B91C1C11_1px,transparent_1px),linear-gradient(to_bottom,#B91C1C11_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-navy-300 hover:text-ember-400 transition-colors duration-300 mb-12"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>

          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12"
            >
              <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
                Careers
              </h1>
              <p className="text-xl text-ember-400">
                We&apos;re not actively hiring right now.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Current Openings</h2>
                <p className="text-slate-200 leading-relaxed">
                  None at the moment. We&apos;re a small operation and we like it that way.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">That Said...</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  If you believe in what we&apos;re building: technology that serves people instead of extracting from them, infrastructure that you actually own, and software built by craftsmen rather than committees. We&apos;re always open to a conversation.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  No job postings. No application portals. Just reach out and tell us what you&apos;re about.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Get in Touch</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  If you think there&apos;s a fit, send us an email:
                </p>
                <p className="text-slate-200 leading-relaxed">
                  <a href="mailto:hello@axenvoy.com" className="text-ember-400 hover:text-ember-300 transition-colors">
                    hello@axenvoy.com
                  </a>
                </p>
              </section>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
