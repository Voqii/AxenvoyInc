import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/sections/Navigation'
import CookieBanner from '@/components/ui/CookieBanner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Axenvoy - Technology Without Compromise',
  description: 'A holding company building technology that serves people. Self-hosting, data sovereignty, and freedom from corporate capture.',
  keywords: ['holding company', 'self-hosting', 'data sovereignty', 'technology', 'independence'],
  authors: [{ name: 'Axenvoy' }],
  icons: {
    icon: '/Axenvoy Logo.png',
    apple: '/Axenvoy Logo.png',
  },
  openGraph: {
    title: 'Axenvoy - Technology Without Compromise',
    description: 'A holding company building technology that serves people. Self-hosting, data sovereignty, and freedom from corporate capture.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased bg-navy-900 text-white`}>
        <Navigation />
        {children}
        <CookieBanner />
      </body>
    </html>
  )
}
