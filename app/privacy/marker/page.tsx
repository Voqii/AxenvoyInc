'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function MarkerPrivacyPage() {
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
                #Marker Privacy Policy
              </h1>
              <p className="text-xl text-ember-400">
                A markdown renderer, not a data collector.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Overview</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  #Marker is a markdown renderer for macOS and iOS, developed by Axenvoy Inc. It is designed to work entirely on your device.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  We do not collect, transmit, or store any personal data. There are no accounts, no analytics, no telemetry, and no tracking of any kind.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Data We Collect</h2>
                <p className="text-slate-200 leading-relaxed">
                  None.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">File Access</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  #Marker only accesses files you explicitly open. It does not scan directories, monitor folders, or read files in the background.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  The app runs in Apple&apos;s sandbox with user-selected file access only. Your documents never leave your device through us.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Network Activity</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  #Marker makes <strong className="text-white">one type of network request</strong>: loading images referenced in your markdown files.
                </p>
                <p className="text-slate-200 leading-relaxed mb-4">
                  When your document contains an image link (e.g. <code className="text-ember-400 bg-navy-700/50 px-2 py-0.5 rounded">![photo](https://example.com/image.png)</code>), the app fetches that image to display it inline. These requests go directly to whatever server hosts the image—we never see or proxy them.
                </p>
                <p className="text-slate-200 leading-relaxed mb-4">
                  This means:
                </p>
                <ul className="list-disc list-inside text-slate-200 space-y-2 mb-4">
                  <li>The image host will receive a standard HTTP request from your device</li>
                  <li>Your IP address is visible to the image host, as with any web request</li>
                  <li>If a document contains a tracking pixel disguised as an image, it will be loaded</li>
                </ul>
                <p className="text-slate-200 leading-relaxed">
                  There are no other network requests. No analytics pings, no update checks, no data sent to Axenvoy or any third party.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Third-Party Services</h2>
                <p className="text-slate-200 leading-relaxed">
                  None. #Marker uses Apple&apos;s Swift Markdown library for parsing. There are no third-party analytics SDKs, crash reporters, or tracking frameworks.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Cloud Sync</h2>
                <p className="text-slate-200 leading-relaxed">
                  None. #Marker does not use iCloud, CloudKit, or any cloud storage. If you save a file to iCloud Drive, that&apos;s between you and Apple—we have no involvement.
                </p>
              </section>

              <section className="p-6 rounded-xl bg-navy-800/50 border border-navy-700">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Contact</h2>
                <p className="text-slate-200 leading-relaxed mb-4">
                  Questions about this policy:
                </p>
                <p className="text-slate-200 leading-relaxed">
                  <a href="mailto:hello@axenvoy.com" className="text-ember-400 hover:text-ember-300 transition-colors">
                    hello@axenvoy.com
                  </a>
                </p>
              </section>

              <section className="pt-8 border-t border-navy-700">
                <p className="text-sm text-navy-300">
                  Last updated: February 2026
                </p>
              </section>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
