'use client'

import { motion } from 'framer-motion'
import ValueCard from '@/components/ui/ValueCard'
import type { CoreValue } from '@/types'

const values: CoreValue[] = [
  {
    id: '1',
    title: 'Multi-Disciplinary Excellence',
    description: 'We bring together diverse expertise from technology, business, and design to create holistic solutions that address complex challenges.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: '2',
    title: 'Systems-Driven Growth',
    description: 'Every venture is built on proven frameworks and repeatable processes, ensuring sustainable scaling and operational excellence.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: '3',
    title: 'Craftsman\'s Approach',
    description: 'We obsess over details and take pride in our work, treating each product and service as a masterpiece to be perfected.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
  },
  {
    id: '4',
    title: 'Strategic Portfolio Management',
    description: 'Each company is carefully selected and nurtured, with strategic oversight that maximizes synergies across our ecosystem.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
]

export default function Values() {
  return (
    <section className="relative py-32 bg-navy-900 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8c90d11_1px,transparent_1px),linear-gradient(to_bottom,#f8c90d11_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gold-600 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />

      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Philosophy</span>
          </h2>
          <p className="text-xl text-navy-300 max-w-3xl mx-auto leading-relaxed">
            Guiding principles that shape every decision and define our approach to building exceptional companies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <ValueCard key={value.id} value={value} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
