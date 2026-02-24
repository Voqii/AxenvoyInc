'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function TermsPage() {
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
                Terms of Service
              </h1>
              <p className="text-xl text-ember-400">
                The terms governing your use of this website.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Agreement to Terms</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  By accessing this website, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use this website.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  Axenvoy Inc. is a Canadian federal corporation. These terms are governed by the laws of Canada and the Province of Saskatchewan.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">About This Website</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  This website is an informational site for Axenvoy Inc., a holding company. It provides general information about our company and our portfolio of subsidiary ventures.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  This website does not offer products or services for purchase, does not create user accounts, and does not process transactions.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Intellectual Property</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  All content on this website, including but not limited to text, graphics, logos, and design elements, is the property of Axenvoy Inc. or its subsidiaries and is protected by Canadian and international intellectual property laws.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  You may not reproduce, distribute, modify, or create derivative works from any content on this website without our prior written consent.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Disclaimer of Warranties</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  This website is provided &quot;as is&quot; and &quot;as available&quot; without any warranties of any kind, either express or implied.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  We do not warrant that the website will be uninterrupted, error-free, or free of viruses or other harmful components. We make no warranties regarding the accuracy or completeness of any information presented.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Limitation of Liability</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  To the fullest extent permitted by applicable law, Axenvoy Inc., its directors, officers, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of this website.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  Our total liability for any claim arising from your use of this website shall not exceed one hundred Canadian dollars (CAD $100).
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Third-Party Links</h2>
                <p className="text-slate-200 leading-relaxed">
                  This website may contain links to third-party websites, including those of our subsidiaries. We are not responsible for the content, privacy practices, or terms of service of any third-party websites. Your use of linked websites is at your own risk.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Our Subsidiaries</h2>
                <p className="text-slate-200 leading-relaxed">
                  Each subsidiary company within the Axenvoy portfolio operates independently and maintains its own terms of service. When you use products or services offered by our subsidiaries, their respective terms apply.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Changes to Terms</h2>
                <p className="text-slate-200 leading-relaxed">
                  We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to this website. Your continued use of the website after any changes constitutes acceptance of the new terms.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Governing Law</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  These terms shall be governed by and construed in accordance with the laws of Canada and the Province of Saskatchewan, without regard to conflict of law principles.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  Any disputes arising from these terms or your use of this website shall be subject to the exclusive jurisdiction of the courts of Saskatchewan, Canada.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Contact</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  For questions about these Terms of Service, please contact us at:
                </p>
                <p className="text-slate-200 leading-relaxed">
                  <a href="mailto:hello@axenvoy.com" className="text-ember-400 hover:text-ember-300 transition-colors">
                    hello@axenvoy.com
                  </a>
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
