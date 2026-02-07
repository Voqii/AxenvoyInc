'use client'

import { motion } from 'framer-motion'
import SubsidiaryCard from '@/components/ui/SubsidiaryCard'
import type { Subsidiary } from '@/types'

const subsidiaries: Subsidiary[] = [
  {
    id: '1',
    name: 'Sergio',
    tagline: 'Built for Trades, by Tradespeople',
    industry: 'FIELD SERVICE MANAGEMENT',
    description: 'Comprehensive FSM platform purpose-built for window cleaning and expanding to multi-trade verticals. React web, Swift iOS, Android, powered by Supabase. Replacing expensive solutions with craftsman-grade software.',
    logo: '🔧',
    logoImage: '/logos/sergio.png',
    color: '#0d2f5d',
    link: '/ventures/sergio',
  },
  {
    id: '2',
    name: 'Frontdoor Support',
    tagline: 'AI That Actually Knows Your Customers',
    industry: 'CONVERSATIONAL AI',
    description: 'Intelligent phone support that learns from every interaction. Custom MCP integrations, two-way action resolution, and AI that treats each customer like a person—not a ticket number.',
    logo: '🎧',
    logoImage: '/logos/frontdoor.png',
    color: '#910702',
    link: '/ventures/frontdoor-support',
  },
  {
    id: '3',
    name: '#Marker',
    tagline: 'Markdown, Rendered Inline',
    industry: 'PRODUCTIVITY',
    description: 'A clean, distraction-free markdown renderer for macOS and iOS. No accounts, no cloud sync, no telemetry. Just your files, rendered beautifully on your device.',
    logo: '✏️',
    logoImage: '/logos/marker.png',
    color: '#4a5568',
    link: '/ventures/marker',
  },
  {
    id: '4',
    name: 'Just A Phone',
    tagline: 'Talk and Text. That\'s It.',
    industry: 'VOIP TELECOMMUNICATIONS',
    description: 'A VoIP app that does what your phone was supposed to do—calls, texts, and voicemail. No data plans, no bloat. Pay-as-you-go or subscribe. Built to compete with carriers who forgot that some people just want a phone.',
    logo: '📞',
    logoImage: '/logos/justaphone.svg',
    color: '#2b6cb0',
    link: 'https://justaphone.ca',
  },
  {
    id: '5',
    name: 'Axion Dark',
    tagline: 'Computing Belongs on the Ground',
    industry: 'OFF-GRID INFRASTRUCTURE',
    description: 'Physical datacenter infrastructure built on Saskatchewan\'s solar strip. Pursuing world\'s first fully off-grid datacenter operations with complete energy independence and zero cloud dependency.',
    logo: '⚡',
    logoImage: '/logos/axion-dark.svg',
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
            What We&apos;re <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Building</span>
          </h2>
          <p className="text-xl text-navy-600 dark:text-navy-300 max-w-3xl mx-auto leading-relaxed">
            From productivity tools to off-grid infrastructure. Different scales, same principle—technology you own, not rent.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8">
          {subsidiaries.map((subsidiary, index) => (
            <div key={subsidiary.id} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]">
              <SubsidiaryCard
                subsidiary={subsidiary}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
