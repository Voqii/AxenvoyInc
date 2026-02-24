'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutPage() {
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
                About Us
              </h1>
              <p className="text-xl text-ember-400">
                All great things started as an idea.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">What We Are</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  Axenvoy is a Canadian holding company for technology-focused ventures. We build, acquire, and operate brands that share a common belief: technology should serve people, not the other way around.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  We&apos;re not venture-backed. We&apos;re not chasing unicorn valuations. We&apos;re building things that work, that last, and that respect the people who use them.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">What We Believe</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-ember-400 mb-2">Data Sovereignty</h3>
                    <p className="text-slate-200 leading-relaxed">
                      Your data is yours. Not ours, not a third party&apos;s, not a government&apos;s. We build systems where you control what you create.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-ember-400 mb-2">Self-Hosting</h3>
                    <p className="text-slate-200 leading-relaxed">
                      The cloud is just someone else&apos;s computer. We believe in infrastructure you can touch, own, and control—not rent month-to-month at someone else&apos;s mercy.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-ember-400 mb-2">Against Corporate Capture</h3>
                    <p className="text-slate-200 leading-relaxed">
                      Industries shouldn&apos;t be owned by a handful of giants who dictate terms to everyone else. We build alternatives.
                    </p>
                  </div>
                </div>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">The Problem We See</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  Somewhere along the way, technology stopped being a tool and became a tollbooth. You need fifteen different subscriptions just to run a business. Every service wants monthly fees that creep up year after year. Your data lives on servers you&apos;ll never see, in countries you didn&apos;t choose, governed by terms you didn&apos;t read.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  And if any one of those companies decides to change their pricing, their policies, or their entire business model? You&apos;re along for the ride whether you like it or not.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">What We&apos;re Building</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  Consolidation without monopolization. A unified hub for the services you need—hosted on infrastructure distributed across the globe, cached on multiple CDNs, with no single point of failure. One place to manage everything, one fair price, and actual ownership of your stack.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  Not another walled garden. A foundation you can build on without asking permission.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Freedom in Technology</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  We want people to stop being dependent on corporations that see them as revenue streams. We want small businesses to have the same tools as enterprises without enterprise pricing. We want individuals to own their digital lives.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  That&apos;s the idea. Everything we build works toward it.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Based In</h2>
                <p className="text-slate-200 leading-relaxed">
                  Saskatchewan, Canada. Federally incorporated. Independently operated.
                </p>
              </section>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
