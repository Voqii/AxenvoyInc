'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-2xl md:text-3xl font-display font-bold text-white mb-6"
    >
      {children}
    </motion.h2>
  )
}

export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="text-ember-500">{children}</span>
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-slate-200 leading-[1.8] mb-4">{children}</p>
  )
}

export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-8 pl-6 border-l-2 border-ember-500/60">
      <p className="text-xl md:text-2xl font-display font-medium text-white/80 leading-relaxed">
        {children}
      </p>
    </blockquote>
  )
}

export function FeatureBlock({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="p-6 rounded-xl bg-navy-800/50 border border-white/5">
      <h4 className="font-bold text-white mb-2">{title}</h4>
      {children ? <p className="text-slate-200 text-sm leading-relaxed">{children}</p> : null}
    </div>
  )
}

export function Divider() {
  return (
    <div className="flex items-center gap-2 my-12 py-2">
      <div className="w-3 h-3 bg-ember-500/40 transform skew-x-[-12deg]" />
      <div className="w-3 h-3 bg-ember-500/30 transform skew-x-[-12deg]" />
      <div className="w-3 h-3 bg-ember-500/20 transform skew-x-[-12deg]" />
    </div>
  )
}

export function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      }}
    >
      {children}
    </div>
  )
}
