'use client'

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'
import type { Metric } from '@/types'

interface MetricCounterProps {
  metric: Metric
  index: number
}

export default function MetricCounter({ metric, index }: MetricCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: 2000 })
  const displayValue = useMotionValue('0')

  useEffect(() => {
    if (isInView) {
      const numericValue = parseInt(metric.value.replace(/[^0-9]/g, ''))
      motionValue.set(numericValue)

      const unsubscribe = springValue.on('change', (latest) => {
        displayValue.set(Math.round(latest).toLocaleString())
      })

      return unsubscribe
    }
  }, [isInView, metric.value, motionValue, springValue, displayValue])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
    >
      <div className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white">
        {metric.prefix}
        <motion.span>{displayValue}</motion.span>
        {metric.suffix}
      </div>

      <p className="mt-2 text-xs uppercase tracking-widest text-navy-300 font-medium">
        {metric.label}
      </p>
    </motion.div>
  )
}
