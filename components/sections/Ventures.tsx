'use client'

import { motion } from 'framer-motion'
import SubsidiaryCard from '@/components/ui/SubsidiaryCard'
import type { Subsidiary } from '@/types'

const subsidiaries: Subsidiary[] = [
  {
    id: '1',
    name: 'TechNova',
    tagline: 'Enterprise AI Solutions',
    industry: 'Technology',
    description: 'Transforming businesses through cutting-edge artificial intelligence and machine learning platforms.',
    logo: '🚀',
    color: '#3B82F6',
  },
  {
    id: '2',
    name: 'GreenScale',
    tagline: 'Sustainable Energy Systems',
    industry: 'Energy',
    description: 'Pioneering renewable energy solutions for commercial and industrial applications worldwide.',
    logo: '⚡',
    color: '#10B981',
  },
  {
    id: '3',
    name: 'UrbanFlow',
    tagline: 'Smart City Infrastructure',
    industry: 'Infrastructure',
    description: 'Building intelligent urban systems that enhance quality of life through IoT and data analytics.',
    logo: '🏙️',
    color: '#8B5CF6',
  },
  {
    id: '4',
    name: 'HealthBridge',
    tagline: 'Digital Healthcare Platforms',
    industry: 'Healthcare',
    description: 'Connecting patients with providers through innovative telemedicine and health monitoring solutions.',
    logo: '🏥',
    color: '#EF4444',
  },
  {
    id: '5',
    name: 'EduVerse',
    tagline: 'Immersive Learning Experiences',
    industry: 'Education',
    description: 'Revolutionizing education through virtual reality and adaptive learning technologies.',
    logo: '🎓',
    color: '#F59E0B',
  },
  {
    id: '6',
    name: 'FinTrust',
    tagline: 'Next-Gen Financial Services',
    industry: 'Finance',
    description: 'Democratizing access to sophisticated financial tools through blockchain and digital banking.',
    logo: '💎',
    color: '#06B6D4',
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
