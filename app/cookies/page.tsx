'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CookiesPage() {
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
                Cookie Policy
              </h1>
              <p className="text-xl text-ember-400">
                The short version: We don&apos;t use cookies.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">What We Use</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  This website uses local storage only to remember your cookie preference. That&apos;s it.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  No analytics. No tracking. No data collection. No third-party cookies. Nothing.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Why?</h2>
                <p className="text-slate-200 leading-relaxed">
                  Because we don&apos;t need to know where you&apos;ve been, how long you stayed, or what you clicked. If you want to reach out, there&apos;s contact information in the footer.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">The Banner</h2>
                <p className="text-slate-200 leading-relaxed">
                  The cookie banner you saw (or dismissed) only stores your preference in local storage so we don&apos;t keep asking you. That&apos;s the extent of our &quot;data collection.&quot;
                </p>
              </section>

              <section className="pt-8 border-t border-navy-700">
                <p className="text-sm text-navy-300">
                  Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </section>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
