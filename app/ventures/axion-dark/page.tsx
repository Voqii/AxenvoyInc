'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AxionDarkPage() {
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
                <span className="text-xs font-bold text-gold-400 tracking-wider">OFF-GRID INFRASTRUCTURE</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
                Axion Dark
              </h1>
              
              <p className="text-2xl md:text-3xl text-gold-400 font-medium mb-12 leading-relaxed">
                Building sovereign compute infrastructure from first principles.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-12"
            >
              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">The Vision</h2>
                <p className="text-lg text-slate-200 leading-relaxed">
                  Axion Dark represents a fundamental rejection of cloud dependency. By building physical datacenter infrastructure with full energy independence, we&apos;re creating compute capacity that exists outside recurring extraction models. Our phased approach progresses from foundational storage to GPU-dense HPC clusters capable of AI training, scientific computing, and institutional-grade workloads—all powered by solar integration and off-grid capability.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">
                  Core <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Principles</span>
                </h2>
                <ul className="space-y-4">
                  {[
                    'Infrastructure sovereignty',
                    'Energy independence through solar',
                    'Zero cloud dependency',
                    'Phased, systematic deployment',
                    'Industrial-grade compute for private use'
                  ].map((principle, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <svg className="w-6 h-6 text-gold-500 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-lg text-slate-200">{principle}</span>
                    </motion.li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">Capability Targets</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Multi-rack datacenter architecture',
                    'GPU-accelerated AI training',
                    'Scientific computing contributions',
                    'Private cloud replacement',
                    'Off-grid operational capacity'
                  ].map((target, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      className="p-4 rounded-lg bg-navy-800/50 border border-navy-700 hover:border-gold-500/50 transition-colors duration-300"
                    >
                      <p className="text-slate-200">{target}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="pt-8 border-t border-navy-700">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
                  </div>
                  <p className="text-lg text-navy-300">
                    <span className="font-semibold text-white">Status:</span> Active development, phased rollout in progress.
                  </p>
                </div>
              </section>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
