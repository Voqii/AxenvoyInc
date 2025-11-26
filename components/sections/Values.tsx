'use client'

import { motion } from 'framer-motion'
import ValueCard from '@/components/ui/ValueCard'
import type { CoreValue } from '@/types'

const values: CoreValue[] = [
  {
    id: '1',
    title: 'Systematic Excellence Over Rushed Scaling',
    description: 'Growth without foundation crumbles. We build systems that scale sustainably, prioritizing quality and operational excellence over artificial timelines.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: '2',
    title: 'Excellence is Learned and Earned',
    description: 'True excellence cannot be purchased or shortcut. We invest in deliberate practice, systematic improvement, and the long game of building genuine expertise.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: '3',
    title: 'The Clouds Are in the Sky for a Reason',
    description: 'Computing infrastructure belongs on the ground, where you control the stack. We believe in physical ownership, energy independence, and reducing cloud dependency.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
  },
  {
    id: '4',
    title: 'Legacy Through Systems',
    description: 'Honoring craftsmanship by building the infrastructure that lets craftsmen focus on their craft. The best tools are made by those who\'ve worn the belt.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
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
