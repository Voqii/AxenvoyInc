'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function StudioLepinePage() {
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
                <span className="text-xs font-bold text-gold-400 tracking-wider">MULTI-DISCIPLINARY CRAFT</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
                Studio Lepine
              </h1>
              
              <p className="text-2xl md:text-3xl text-gold-400 font-medium mb-12 leading-relaxed">
                Where multi-disciplinary craft meets systematic excellence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-12"
            >
              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">The Philosophy</h2>
                <p className="text-lg text-slate-200 leading-relaxed mb-4">
                  Studio Lepine represents a deliberate rejection of hyper-specialization. In an era where everyone is forced into narrow vertical expertise, Studio Lepine operates horizontally—combining woodworking, graphic design, systems engineering, and software development under a unified approach: excellence is learned and earned, not bought and paid for.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed">
                  Named in honor of a legacy that began with tools in hand and problems to solve, Studio Lepine carries forward a craftsman&apos;s ethos into digital infrastructure. The studio doesn&apos;t distinguish between physical and digital craft—both require the same commitment to systematic mastery, attention to detail, and long-term thinking.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">
                  Core <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Disciplines</span>
                </h2>
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Physical Craft</h3>
                    <p className="text-slate-200 leading-relaxed">
                      Woodworking and fabrication with an emphasis on joinery, material selection, and durability. Projects prioritize longevity over trends, using traditional techniques combined with modern precision tooling.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Visual Systems</h3>
                    <p className="text-slate-200 leading-relaxed">
                      Graphic design and brand identity work built on typography, color theory, and information hierarchy. Design decisions driven by function and clarity, not aesthetics divorced from purpose.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Software Development</h3>
                    <p className="text-slate-200 leading-relaxed">
                      Full-stack web applications, native mobile development (Swift, Kotlin), and backend architecture. Code written with the same attention to craft as physical work—systematic, documented, maintainable.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-gold-500/20"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Systems Engineering</h3>
                    <p className="text-slate-200 leading-relaxed">
                      Infrastructure design, workflow automation, and process optimization. Applying engineering discipline to eliminate waste, reduce friction, and compound efficiency over time.
                    </p>
                  </motion.div>
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">Approach</h2>
<p className="text-lg text-slate-200 leading-relaxed mb-4">
                  Studio Lepine doesn&apos;t take shortcuts. Whether building furniture, designing brand systems, or writing software, the methodology remains consistent: understand the problem completely, design for longevity, execute with precision, document thoroughly.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed mb-4">
                  Projects are evaluated against a single standard: Will this survive its creator? Physical pieces built to last decades. Software architected for maintainability by future developers. Design systems that remain coherent as brands evolve.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed">
                  The studio operates on fixed-scope engagements with transparent pricing. No retainers, no ambiguous &quot;discovery phases,&quot; no scope creep. Clear deliverables, clear timelines, clear costs.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-display font-bold text-white mb-6">Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Custom software development',
                    'Brand identity systems',
                    'Web application architecture',
                    'Furniture design and fabrication',
                    'Technical consulting',
                    'Systems optimization'
                  ].map((service, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 1.0 + index * 0.05 }}
                      className="p-4 rounded-lg bg-navy-800/50 border border-navy-700 hover:border-gold-500/50 transition-colors duration-300"
                    >
                      <p className="text-slate-200">{service}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="pt-8 border-t border-navy-700">
                <p className="text-lg text-slate-200 leading-relaxed mb-6">
                  <span className="font-semibold text-white">Availability:</span> Limited project capacity maintained intentionally. Studio Lepine prioritizes depth of execution over breadth of simultaneous commitments.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-600/10 border border-gold-500/30">
                    <p className="text-sm text-gold-400 mb-2 font-semibold">Inquiries</p>
                    <a href="mailto:cody@lepine.biz" className="text-white hover:text-gold-400 transition-colors duration-300 text-lg">
                      cody@lepine.biz
                    </a>
                  </div>
                  <div className="p-6 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-600/10 border border-gold-500/30">
                    <p className="text-sm text-gold-400 mb-2 font-semibold">Portfolio</p>
                    <a href="https://studiolepine.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold-400 transition-colors duration-300 text-lg inline-flex items-center gap-2">
                      studiolepine.com
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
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
