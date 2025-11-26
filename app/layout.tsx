import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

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
  title: 'Axenvoy - Portfolio of Innovation',
  description: 'Strategic holdings spanning multiple industries, unified by excellence. Built by craftsmen, scaled by systems.',
  keywords: ['holding company', 'portfolio', 'ventures', 'innovation', 'entrepreneurship'],
  authors: [{ name: 'Axenvoy' }],
  openGraph: {
    title: 'Axenvoy - Portfolio of Innovation',
    description: 'Strategic holdings spanning multiple industries, unified by excellence.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Axenvoy - Portfolio of Innovation',
    description: 'Strategic holdings spanning multiple industries, unified by excellence.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
