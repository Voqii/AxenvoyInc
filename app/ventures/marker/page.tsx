'use client'

import VentureLayout from '@/components/sections/VentureLayout'
import { SectionHeading, Accent, Prose, FeatureBlock, Divider, ScrollReveal } from '@/components/ui/VentureContent'
import Link from 'next/link'

export default function MarkerPage() {
  return (
    <VentureLayout
      name="#Marker"
      tagline="Markdown, rendered inline. No accounts, no cloud, no telemetry."
      industry="Productivity"
      logoImage="/logos/marker.png"
      status="active"
    >
      <div className="space-y-12">
        {/* App Store buttons */}
        <div className="flex flex-wrap gap-4">
          <a
            href="https://apps.apple.com/ca/app/marker/id6758643911#Marker"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors duration-300"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] uppercase tracking-wider opacity-80">Download on the</div>
              <div className="text-sm font-semibold -mt-0.5">Mac App Store</div>
            </div>
          </a>
          <a
            href="https://apps.apple.com/ca/app/marker/id6758643911"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors duration-300"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] uppercase tracking-wider opacity-80">Download on the</div>
              <div className="text-sm font-semibold -mt-0.5">App Store</div>
            </div>
          </a>
        </div>

        <ScrollReveal>
          <SectionHeading>What It Does</SectionHeading>
          <Prose>
            #Marker is a clean, distraction-free markdown renderer for macOS and iOS. Open any <code className="text-ember-400 bg-navy-700/50 px-2 py-0.5 rounded">.md</code> file and see it rendered beautifully, inline. That&apos;s it.
          </Prose>
          <Prose>
            No accounts to create. No cloud sync to configure. No telemetry phoning home. Just your files, rendered on your device.
          </Prose>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>Why It <Accent>Exists</Accent></SectionHeading>
          <div className="space-y-4">
            <FeatureBlock title="Privacy by architecture">
              No data collection. No analytics SDKs. No crash reporters. No third-party frameworks. The app runs in Apple&apos;s sandbox and only touches files you explicitly open.
            </FeatureBlock>
            <FeatureBlock title="Native on both platforms">
              Built with Swift and SwiftUI for macOS and iOS. Not a web wrapper, not an Electron app. Real native performance and system integration.
            </FeatureBlock>
            <FeatureBlock title="No subscription, no upsell">
              A simple tool at a simple price. No recurring charges, no premium tier, no feature gating.
            </FeatureBlock>
          </div>
        </ScrollReveal>

        <Divider />

        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/privacy/marker"
            className="inline-flex items-center gap-2 text-ember-400 hover:text-ember-300 font-medium transition-colors duration-300 text-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Privacy Policy
          </Link>
          <a
            href="mailto:hello@axenvoy.com"
            className="inline-flex items-center gap-2 text-navy-300 hover:text-ember-400 transition-colors duration-300 text-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            hello@axenvoy.com
          </a>
        </div>
      </div>
    </VentureLayout>
  )
}
