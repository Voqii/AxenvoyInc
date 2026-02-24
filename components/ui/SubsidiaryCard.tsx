'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import type { Subsidiary } from '@/types'

interface SubsidiaryCardProps {
  subsidiary: Subsidiary
  index: number
}

export default function SubsidiaryCard({ subsidiary, index }: SubsidiaryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div 
        className="relative h-full overflow-hidden rounded-2xl border border-navy-200 dark:border-navy-700 bg-white dark:bg-navy-800 p-8 transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] hover:border-ember-500"
        style={{
          background: `linear-gradient(135deg, ${subsidiary.color}08 0%, transparent 100%)`
        }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
          <div 
            className="w-full h-full rounded-full blur-3xl"
            style={{ backgroundColor: subsidiary.color }}
          />
        </div>

        <div className="relative z-10">
          {subsidiary.logoImage ? (
            <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-110">
              <Image
                src={subsidiary.logoImage}
                alt={`${subsidiary.name} logo`}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div
              className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-xl text-2xl font-bold text-white transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: subsidiary.color }}
            >
              {subsidiary.logo}
            </div>
          )}
          
          <h3 className="text-2xl font-display font-bold text-navy-900 dark:text-white mb-2 group-hover:text-ember-600 transition-colors duration-300">
            {subsidiary.name}
          </h3>
          
          <p className="text-sm font-medium text-navy-500 dark:text-navy-400 mb-3 uppercase tracking-wider">
            {subsidiary.industry}
          </p>
          
          <p className="text-base text-navy-700 dark:text-navy-300 mb-6 leading-relaxed">
            {subsidiary.tagline}
          </p>
          
          <div className="pt-4 border-t border-navy-200 dark:border-navy-700">
            <p className="text-sm text-navy-600 dark:text-navy-400 line-clamp-2">
              {subsidiary.description}
            </p>
          </div>

          {subsidiary.link ? (
            subsidiary.link.startsWith('/') ? (
              <Link 
                href={subsidiary.link}
                className="mt-6 flex items-center text-ember-600 dark:text-ember-500 font-medium text-sm group-hover:translate-x-2 transition-transform duration-300"
              >
                Learn More
                <svg 
                  className="w-4 h-4 ml-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M17 8l4 4m0 0l-4 4m4-4H3" 
                  />
                </svg>
              </Link>
            ) : (
              <a 
                href={subsidiary.link} 
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center text-ember-600 dark:text-ember-500 font-medium text-sm group-hover:translate-x-2 transition-transform duration-300"
              >
                Explore
                <svg 
                  className="w-4 h-4 ml-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M17 8l4 4m0 0l-4 4m4-4H3" 
                  />
                </svg>
              </a>
            )
          ) : null}
        </div>
      </div>
    </motion.div>
  )
}
