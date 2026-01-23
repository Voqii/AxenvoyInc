'use client'

import { motion } from 'framer-motion'
import SubsidiaryCard from '@/components/ui/SubsidiaryCard'
import type { Subsidiary } from '@/types'

const subsidiaries: Subsidiary[] = [
  {
    id: '1',
    name: 'Frontdoor Support',
    tagline: 'AI That Actually Knows Your Customers',
    industry: 'CONVERSATIONAL AI',
    description: 'Intelligent phone support that learns from every interaction. Custom MCP integrations, two-way action resolution, and AI that treats each customer like a person—not a ticket number.',
    logo: '🎧',
    color: '#910702',
    link: '/ventures/frontdoor-support',
  },
  {
    id: '2',
    name: 'Sergio',
    tagline: 'Built for Trades, by Tradespeople',
    industry: 'FIELD SERVICE MANAGEMENT',
    description: 'Comprehensive FSM platform purpose-built for window cleaning and expanding to multi-trade verticals. React web, Swift iOS, Android, powered by Supabase. Replacing expensive solutions with craftsman-grade software.',
    logo: '🔧',
    color: '#0d2f5d',
    link: '/ventures/sergio',
  },
  {
    id: '3',
    name: 'Axion Dark',
    tagline: 'Computing Belongs on the Ground',
    industry: 'OFF-GRID INFRASTRUCTURE',
    description: 'Physical datacenter infrastructure built on Saskatchewan\'s solar strip. Pursuing world\'s first fully off-grid datacenter operations with complete energy independence and zero cloud dependency.',
    logo: '⚡',
    color: '#2d4a75',
    link: '/ventures/axion-dark',
  },
]

export default function Ventures() {
  return (
    <section id="ventures" className="relative py-32 bg-gradient-to-b from-white to-navy-50 dark:from-navy-900 dark:to-navy-800">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(248,201,13,0.05),transparent_50%)]" />
      
      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-navy-900 dark:text-white mb-6">
            Our <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Ventures</span>
          </h2>
          <p className="text-xl text-navy-600 dark:text-navy-300 max-w-3xl mx-auto leading-relaxed">
            A diversified portfolio of companies driving innovation across industries,
            each united by a commitment to excellence and transformative impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subsidiaries.map((subsidiary, index) => (
            <SubsidiaryCard 
              key={subsidiary.id} 
              subsidiary={subsidiary} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}
