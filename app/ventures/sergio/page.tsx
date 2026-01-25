'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function SergioPage() {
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
                <span className="text-xs font-bold text-gold-400 tracking-wider">FIELD SERVICE MANAGEMENT</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
                Sergio
              </h1>
              
              <p className="text-2xl md:text-3xl text-gold-400 font-medium mb-8 leading-relaxed">
                Enterprise field service management built by tradespeople, for tradespeople.
              </p>

              <a
                href="https://getsergio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold transition-colors duration-300"
              >
                Visit Sergio
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-12"
            >
              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">The Problem</h2>
                <p className="text-lg text-slate-200 leading-relaxed mb-4">
                  Field service businesses—window cleaners, contractors, trades—are held hostage by subscription software charging $300-500/month for features they don&apos;t need and workflows that don&apos;t match how they actually work. These platforms are built by software companies who&apos;ve never worn a tool belt, never run a route, never invoiced from a ladder.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed">
                  Sergio exists because the founder spent 15 years in the window cleaning industry and got sick of paying Jobber&apos;s fees for software that fought against his workflow instead of supporting it.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">The Solution</h2>
                <p className="text-lg text-slate-200 leading-relaxed mb-6">
                  Sergio is a comprehensive FSM platform built from ground truth—starting with window cleaning and expanding to multi-trade verticals. Every feature exists because it solved a real problem in actual field operations.
                </p>

                <h3 className="text-2xl font-display font-bold text-white mb-4">
                  Cross-Platform <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">by Design</span>
                </h3>
                <div className="space-y-4 mb-6">
                  <div className="p-4 rounded-lg bg-navy-800/50 border border-navy-700">
                    <p className="text-slate-200"><span className="font-semibold text-white">Web application:</span> Full dashboard for office management, scheduling, invoicing</p>
                  </div>
                  <div className="p-4 rounded-lg bg-navy-800/50 border border-navy-700">
                    <p className="text-slate-200"><span className="font-semibold text-white">Native iOS app:</span> Built in Swift with offline-first architecture, home screen widgets, CarPlay integration for navigation</p>
                  </div>
                  <div className="p-4 rounded-lg bg-navy-800/50 border border-navy-700">
                    <p className="text-slate-200"><span className="font-semibold text-white">Native Android app:</span> Kotlin + Jetpack Compose with geofencing, automatic invoice generation, turn-by-turn navigation with voice guidance</p>
                  </div>
                </div>

                <h3 className="text-2xl font-display font-bold text-white mb-4">Core Capabilities</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  {[
                    'Customer relationship management with job history',
                    'Intelligent route optimization using real-world traffic',
                    'Offline-first mobile apps that work without connectivity',
                    'Automated invoicing with geofence triggers',
                    'Real-time sync across all devices',
                    'Multi-tenant architecture supporting white-label',
                    'SMS/email automation for customer communications',
                    'Comprehensive quote generation with approval workflows'
                  ].map((capability, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                      className="flex items-start gap-2"
                    >
                      <svg className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-slate-200 text-sm">{capability}</span>
                    </motion.li>
                  ))}
                </ul>

                <h3 className="text-2xl font-display font-bold text-white mb-4">Security & Enterprise Features</h3>
                <p className="text-slate-200 leading-relaxed mb-4">
                  7-layer authentication system with tenant isolation, biometric authentication on mobile (fingerprint/face), row-level security ensuring complete data separation between companies, 30-minute inactivity timeout with tamper-resistant session management, hardware-backed AES256 encryption on mobile devices, granular role-based access control (19 distinct permissions), complete audit logging for compliance.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">
                  What Makes Sergio <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Different</span>
                </h2>
                <div className="space-y-4">
                  <div className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20">
                    <h4 className="font-bold text-white mb-2">Built by someone who&apos;s actually done the work</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      The route optimization understands that you can&apos;t just draw straight lines between jobs—you need to account for equipment loading, site-specific access requirements, and the reality that some buildings take longer than the schedule suggests.
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20">
                    <h4 className="font-bold text-white mb-2">Offline-first is non-negotiable</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      Field technicians work in areas with spotty coverage. Sergio&apos;s mobile apps function completely offline, syncing automatically when connectivity returns. This isn&apos;t a feature—it&apos;s fundamental architecture.
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20">
                    <h4 className="font-bold text-white mb-2">Native mobile, not web wrappers</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      Real iOS and Android apps built with platform-native tools for performance, battery efficiency, and integration with device capabilities (CarPlay, biometrics, background location).
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20">
                    <h4 className="font-bold text-white mb-2">Price transparency</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      No hidden fees, no surprise charges. Subscription tiers are straightforward and scale with business size, not arbitrary &quot;enterprise&quot; pricing that forces upgrade calls.
                    </p>
                  </div>
                </div>
              </section>

              <section className="pt-8 border-t border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Current Status</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  Active development across all platforms. iOS app targeting App Store release Q4 2025. Android app in final testing. Web platform in production serving pilot customers. Built as a bootstrapped alternative to venture-backed FSM incumbents—prioritizing sustainable business model over growth-at-all-costs.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-navy-800/50 border border-navy-700">
                    <p className="text-sm text-navy-400 mb-1">Platform</p>
                    <p className="text-slate-200">React + Next.js (web), Swift/SwiftUI (iOS), Kotlin + Jetpack Compose (Android), Supabase (backend)</p>
                  </div>
                  <div className="p-4 rounded-lg bg-navy-800/50 border border-navy-700">
                    <p className="text-sm text-navy-400 mb-1">Industries</p>
                    <p className="text-slate-200">Window cleaning (primary), expanding to additional trade verticals</p>
                  </div>
                </div>
              </section>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
