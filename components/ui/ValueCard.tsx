'use client'

import { motion } from 'framer-motion'
import type { CoreValue } from '@/types'

interface ValueCardProps {
  value: CoreValue
  index: number
}

export default function ValueCard({ value, index }: ValueCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="relative h-full p-8 rounded-2xl bg-gradient-to-br from-white to-navy-50 dark:from-navy-800 dark:to-navy-900 border border-navy-200 dark:border-navy-700 transition-all duration-300 hover:shadow-xl hover:border-ember-500 hover:-translate-y-2">
        <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-ember-400 to-ember-600 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          {value.icon}
        </div>
        
        <h3 className="text-xl font-display font-bold text-navy-900 dark:text-white mb-3">
          {value.title}
        </h3>
        
        <p className="text-navy-600 dark:text-navy-300 leading-relaxed">
          {value.description}
        </p>

        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-ember-400 to-ember-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-b-2xl" />
      </div>
    </motion.div>
  )
}
