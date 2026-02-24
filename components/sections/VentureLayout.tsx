'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

interface VentureLayoutProps {
  name: string
  tagline: string
  industry: string
  logoImage?: string
  status?: 'active' | 'development' | 'planning'
  externalLink?: string
  children: React.ReactNode
}

export default function VentureLayout({
  name,
  tagline,
  industry,
  logoImage,
  status = 'active',
  externalLink,
  children,
}: VentureLayoutProps) {
  const statusColors = {
    active: 'bg-green-500',
    development: 'bg-amber-500',
    planning: 'bg-navy-400',
  }

  const statusLabels = {
    active: 'Active',
    development: 'In Development',
    planning: 'Planning',
  }

  return (
    <main className="min-h-screen pt-16">
      {/* Hero band */}
      <div className="bg-navy-800">
        <div className="container mx-auto px-6 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-navy-300 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Axenvoy</Link>
              <span>/</span>
              <Link href="/#ventures" className="hover:text-white transition-colors">Ventures</Link>
              <span>/</span>
              <span className="text-white">{name}</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Logo */}
              {logoImage && (
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={logoImage}
                    alt={`${name} logo`}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                {/* Industry + status */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[11px] font-medium text-navy-300 tracking-wider uppercase px-2.5 py-1 rounded-full border border-white/10">
                    {industry}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${statusColors[status]}`} />
                    <span className="text-xs text-navy-300">{statusLabels[status]}</span>
                  </div>
                </div>

                <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-3">
                  {name}
                </h1>

                <p className="text-xl md:text-2xl text-navy-300 leading-relaxed max-w-2xl">
                  {tagline}
                </p>

                {externalLink && (
                  <a
                    href={externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-5 text-sm text-ember-500 hover:text-ember-400 transition-colors duration-200"
                  >
                    Visit {name}
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content area */}
      <div className="bg-navy-900">
        <div className="container mx-auto px-6 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
