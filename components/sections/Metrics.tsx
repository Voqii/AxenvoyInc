'use client'

import { motion } from 'framer-motion'
import MetricCounter from '@/components/ui/MetricCounter'
import type { Metric } from '@/types'

const metrics: Metric[] = [
  { id: '1', value: '1', label: 'Founder' },
  { id: '2', value: '5', label: 'Ventures' },
  { id: '3', value: '15', label: 'Years in the Field', suffix: '+' },
  { id: '4', value: '0', label: 'Investors' },
]

export default function Metrics() {
  return (
    <section className="relative py-24 md:py-32 bg-navy-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-3">
            Bootstrapped. Not funded.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {metrics.map((metric, index) => (
            <MetricCounter key={metric.id} metric={metric} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
