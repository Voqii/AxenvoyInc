'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const ventures = [
  {
    num: '01',
    name: 'Sergio',
    tagline: 'Built for Trades, by Tradespeople',
    industry: 'Field Service Management',
    logoImage: '/logos/sergio.png',
    link: '/ventures/sergio',
    external: false,
  },
  {
    num: '02',
    name: 'Frontdoor Support',
    tagline: 'AI That Actually Knows Your Customers',
    industry: 'Conversational AI',
    logoImage: '/logos/frontdoor.png',
    link: '/ventures/frontdoor-support',
    external: false,
  },
  {
    num: '03',
    name: '#Marker',
    tagline: 'Markdown, Rendered Inline',
    industry: 'Productivity',
    logoImage: '/logos/marker.png',
    link: '/ventures/marker',
    external: false,
  },
  {
    num: '04',
    name: 'Just A Phone',
    tagline: 'Talk and Text. That\u2019s It.',
    industry: 'VoIP Telecommunications',
    logoImage: '/logos/justaphone.svg',
    link: 'https://justaphone.ca',
    external: true,
  },
  {
    num: '05',
    name: 'Axion Dark',
    tagline: 'Computing Belongs on the Ground',
    industry: 'Off-Grid Infrastructure',
    logoImage: '/logos/axion-dark.svg',
    link: '/ventures/axion-dark',
    external: false,
  },
]

function VentureRow({ venture, index }: { venture: typeof ventures[0]; index: number }) {
  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group grid grid-cols-[auto_1fr] md:grid-cols-[3rem_3rem_1fr_auto_2rem] items-center gap-4 md:gap-6 py-6 md:py-8 px-2 -mx-2 rounded-lg transition-colors duration-300 hover:bg-white/[0.04]"
    >
      {/* Number */}
      <span className="text-sm font-mono text-navy-400 hidden md:block">{venture.num}</span>

      {/* Logo */}
      <div className="w-10 h-10 rounded-lg overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-300 flex-shrink-0">
        <Image
          src={venture.logoImage}
          alt={`${venture.name} logo`}
          width={40}
          height={40}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name + Tagline */}
      <div className="min-w-0">
        <h3 className="font-display font-bold text-white group-hover:text-ember-500 transition-colors duration-300 text-lg md:text-xl truncate">
          {venture.name}
        </h3>
        <p className="text-navy-300 text-sm truncate">{venture.tagline}</p>
      </div>

      {/* Industry tag */}
      <span className="hidden md:inline-block text-[11px] font-medium text-navy-300 tracking-wider uppercase px-3 py-1 rounded-full border border-white/10">
        {venture.industry}
      </span>

      {/* Arrow */}
      <svg
        className="w-5 h-5 text-navy-400 group-hover:text-ember-500 group-hover:translate-x-1 transition-all duration-300 hidden md:block"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </motion.div>
  )

  if (venture.external) {
    return (
      <a href={venture.link} target="_blank" rel="noopener noreferrer" className="block">
        {inner}
      </a>
    )
  }

  return (
    <Link href={venture.link} className="block">
      {inner}
    </Link>
  )
}

export default function Ventures() {
  return (
    <section id="ventures" className="relative py-24 md:py-32 bg-navy-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-navy-400 tracking-widest uppercase mb-3">Ventures</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            What We&apos;re Building
          </h2>
        </motion.div>

        <div className="divide-y divide-white/5">
          {ventures.map((venture, index) => (
            <VentureRow key={venture.num} venture={venture} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
