'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/90 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/Axenvoy Logo White.png"
            alt="Axenvoy"
            width={28}
            height={28}
            className="w-7 h-7"
          />
          <span className="font-display font-bold text-white text-lg tracking-tight">
            Axenvoy
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-8">
          <Link
            href="/#ventures"
            className="text-sm text-navy-200 hover:text-white transition-colors duration-200"
          >
            Ventures
          </Link>
          <Link
            href="/first-principles"
            className="text-sm text-navy-200 hover:text-white transition-colors duration-200"
          >
            First Principles
          </Link>
          <a
            href="mailto:hello@axenvoy.com"
            className="text-sm text-navy-200 hover:text-white transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}
