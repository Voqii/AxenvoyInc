'use client'

import { motion } from 'framer-motion'
import MetricCounter from '@/components/ui/MetricCounter'
import type { Metric } from '@/types'

const metrics: Metric[] = [
  {
    id: '1',
    value: '12',
    label: 'Active Companies',
    suffix: '+',
  },
  {
    id: '2',
    value: '8',
    label: 'Industries',
  },
  {
    id: '3',
    value: '50',
    label: 'Years Combined Experience',
    suffix: '+',
  },
  {
    id: '4',
    value: '500',
    label: 'Team Members',
    suffix: '+',
  },
]

export default function Metrics() {
  return (
    <section className="relative py-32 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900">
      <div className="absolute inset-0 bg-gradient-radial opacity-20" />
      
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -top-1/2 -right-1/2 w-full h-full border border-gold-500/10 rounded-full"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full border border-gold-500/10 rounded-full"
        />
      </div>

      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Impact <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">By Numbers</span>
          </h2>
          <p className="text-xl text-navy-300 max-w-3xl mx-auto leading-relaxed">
            Building a legacy of innovation and excellence across multiple ventures
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {metrics.map((metric, index) => (
            <MetricCounter key={metric.id} metric={metric} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
