'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function MarkerPage() {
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
                <span className="text-xs font-bold text-gold-400 tracking-wider">PRODUCTIVITY</span>
              </div>

              <div className="flex items-center gap-5 mb-6">
                <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                  <Image
                    src="/logos/marker.png"
                    alt="#Marker app icon"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h1 className="text-5xl md:text-7xl font-display font-bold text-white">
                  #Marker
                </h1>
              </div>

              <p className="text-2xl md:text-3xl text-gold-400 font-medium mb-8 leading-relaxed">
                Markdown, rendered inline. No accounts, no cloud, no telemetry.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://apps.apple.com/ca/app/marker/id6758643911#Marker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium transition-colors duration-300"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Download on the</div>
                    <div className="text-sm font-semibold -mt-0.5">Mac App Store</div>
                  </div>
                </a>
                <a
                  href="https://apps.apple.com/ca/app/marker/id6758643911"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium transition-colors duration-300"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Download on the</div>
                    <div className="text-sm font-semibold -mt-0.5">App Store</div>
                  </div>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-12"
            >
              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">What It Does</h2>
                <p className="text-lg text-slate-200 leading-relaxed mb-4">
                  #Marker is a clean, distraction-free markdown renderer for macOS and iOS. Open any <code className="text-gold-400 bg-navy-700/50 px-2 py-0.5 rounded">.md</code> file and see it rendered beautifully, inline. That&apos;s it.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed">
                  No accounts to create. No cloud sync to configure. No telemetry phoning home. Just your files, rendered on your device.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">
                  Why It <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Exists</span>
                </h2>
                <div className="space-y-4">
                  <div className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20">
                    <h4 className="font-bold text-white mb-2">Privacy by architecture</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      No data collection. No analytics SDKs. No crash reporters. No third-party frameworks. The app runs in Apple&apos;s sandbox and only touches files you explicitly open.
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20">
                    <h4 className="font-bold text-white mb-2">Native on both platforms</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      Built with Swift and SwiftUI for macOS and iOS. Not a web wrapper, not an Electron app. Real native performance and system integration.
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20">
                    <h4 className="font-bold text-white mb-2">No subscription, no upsell</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      A simple tool at a simple price. No recurring charges, no premium tier, no feature gating.
                    </p>
                  </div>
                </div>
              </section>

              <section className="pt-8 border-t border-navy-700">
                <div className="flex flex-wrap items-center gap-6">
                  <Link
                    href="/privacy/marker"
                    className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-medium transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Privacy Policy
                  </Link>
                  <a
                    href="mailto:hello@axenvoy.com"
                    className="inline-flex items-center gap-2 text-navy-300 hover:text-gold-400 transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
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
