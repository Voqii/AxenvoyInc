'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function FrontdoorSupportPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#B91C1C11_1px,transparent_1px),linear-gradient(to_bottom,#B91C1C11_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-navy-300 hover:text-gold-400 transition-colors duration-300 mb-12"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/30 backdrop-blur-sm mb-6">
                <span className="text-xs font-bold text-gold-400 tracking-wider">CONVERSATIONAL AI</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
                Frontdoor Support
              </h1>

              <p className="text-2xl md:text-3xl text-gold-400 font-medium mb-12 leading-relaxed">
                AI that actually knows your customers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-12"
            >
              <section className="p-6 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🚧</span>
                  <h3 className="text-xl font-bold text-amber-400">In Active Development</h3>
                </div>
                <p className="text-slate-200 leading-relaxed">
                  Frontdoor Support is currently being built. Planned rollout is 2027.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">The Problem</h2>
                <p className="text-lg text-slate-200 leading-relaxed mb-4">
                  Phone support is broken. Customers wait on hold to explain their problem to someone who&apos;s never heard of them, reading from scripts, hunting through systems for context. Every call starts from zero.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed">
                  Meanwhile, companies drown in support volume they can&apos;t afford to staff, watching customer satisfaction tank because they can&apos;t respond fast enough. The current model doesn&apos;t scale, and throwing more bodies at it just burns money.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">
                  The <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Solution</span>
                </h2>
                <p className="text-lg text-slate-200 leading-relaxed mb-4">
                  Frontdoor Support is conversational AI that doesn&apos;t start from zero. It knows who&apos;s calling before they say a word. It remembers every interaction—emails, texts, previous calls. It understands context, history, and nuance.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed">
                  Not another chatbot that frustrates people into demanding a human. An actual intelligent frontdoor that handles what it can, escalates what it can&apos;t, and makes every customer feel like they matter.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">How It Works</h2>
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Custom MCP Integration</h3>
                    <p className="text-slate-200 leading-relaxed">
                      We build a Model Context Protocol server tailored to your business. It connects to your CRM, ticketing system, email, SMS—whatever holds customer data. The AI sees what your best support rep would see, instantly.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Contextual Memory</h3>
                    <p className="text-slate-200 leading-relaxed">
                      Every email exchange, every SMS, every previous phone interaction—the AI remembers. It builds a picture of each customer over time. Preferences, pain points, communication style. No more &quot;can you explain that again?&quot;
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Two-Way Action</h3>
                    <p className="text-slate-200 leading-relaxed">
                      The MCP server isn&apos;t read-only. The AI can take action—update records, process requests, resolve issues—before ever involving a human. Real resolution, not just deflection.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Intelligent Escalation</h3>
                    <p className="text-slate-200 leading-relaxed">
                      When the AI can&apos;t resolve something, it doesn&apos;t just transfer and disappear. It hands off with full context—what was tried, what the customer needs, what the human should do next. Seamless, not frustrating.
                    </p>
                  </motion.div>
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">The Goal</h2>
                <p className="text-lg text-slate-200 leading-relaxed mb-4">
                  Drastically reduce the volume of calls that need human intervention. Not by making customers give up—by actually solving their problems. The calls that do reach your team are the ones that genuinely need a person.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed">
                  Your support staff stops being ticket processors and starts being problem solvers. Better for them, better for customers, better for your bottom line.
                </p>
              </section>

              <section className="pt-8 border-t border-navy-700">
                <div className="p-6 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-600/10 border border-gold-500/30">
                  <p className="text-sm text-gold-400 mb-2 font-semibold">Interested in Early Access?</p>
                  <p className="text-slate-200 mb-4">
                    We&apos;re building Frontdoor Support now, with rollout planned for 2027. If you want to be part of the early adopter program, reach out.
                  </p>
                  <a href="mailto:hello@axenvoy.com" className="text-white hover:text-gold-400 transition-colors duration-300 text-lg">
                    hello@axenvoy.com
                  </a>
                </div>
              </section>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
