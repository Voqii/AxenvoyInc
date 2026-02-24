'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function PrivacyPage() {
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
                Privacy Policy
              </h1>
              <p className="text-xl text-ember-400">
                Your privacy matters. Here&apos;s how we protect it.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Introduction</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  Axenvoy Inc. (&quot;Axenvoy,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is a Canadian federal corporation. This Privacy Policy explains how we handle information when you visit our website.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  We are committed to protecting your privacy in accordance with the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable Canadian privacy laws.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Information We Collect</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  <strong className="text-white">The short answer: Almost nothing.</strong>
                </p>
                <p className="text-slate-200 leading-relaxed mb-4">
                  This website does not use analytics, tracking pixels, or third-party cookies. We do not collect, store, or process personal information through this website.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  The only data stored is your cookie banner preference, which is saved locally in your browser and never transmitted to us.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">When You Contact Us</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  If you choose to contact us via email, we will receive the information you provide (such as your name, email address, and message content). This information is used solely to respond to your inquiry.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  We do not sell, share, or use this information for marketing purposes.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Our Subsidiaries</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  Axenvoy is a holding company. Each of our subsidiary companies maintains its own privacy practices and policies appropriate to their operations.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  When you interact with our subsidiary companies or their products, their respective privacy policies apply.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Your Rights</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  Under Canadian privacy law, you have the right to:
                </p>
                <ul className="list-disc list-inside text-slate-200 space-y-2 mb-4">
                  <li>Access any personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Withdraw consent for processing</li>
                </ul>
                <p className="text-slate-200 leading-relaxed">
                  Since we don&apos;t collect personal information through this website, these rights primarily apply to any direct communications you initiate with us.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Contact</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  For privacy-related inquiries, please contact us at:
                </p>
                <p className="text-slate-200 leading-relaxed">
                  <a href="mailto:hello@axenvoy.com" className="text-ember-400 hover:text-ember-300 transition-colors">
                    hello@axenvoy.com
                  </a>
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Changes to This Policy</h2>
                <p className="text-slate-200 leading-relaxed">
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
                </p>
              </section>

              <section className="pt-8 border-t border-navy-700">
                <p className="text-sm text-navy-300">
                  Last updated: January 2025
                </p>
              </section>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
