'use client'

import VentureLayout from '@/components/sections/VentureLayout'
import { SectionHeading, Accent, Prose, PullQuote, FeatureBlock, Divider, ScrollReveal } from '@/components/ui/VentureContent'

export default function SergioPage() {
  return (
    <VentureLayout
      name="Sergio"
      tagline="Enterprise field service management built by tradespeople, for tradespeople."
      industry="Field Service Management"
      logoImage="/logos/sergio.png"
      status="active"
      externalLink="https://getsergio.com"
    >
      <div className="space-y-12">
        <ScrollReveal>
          <SectionHeading>The Problem</SectionHeading>
          <Prose>
            Field service businesses—window cleaners, contractors, trades—are held hostage by subscription software charging $300-500/month for features they don&apos;t need and workflows that don&apos;t match how they actually work. These platforms are built by software companies who&apos;ve never worn a tool belt, never run a route, never invoiced from a ladder.
          </Prose>
          <Prose>
            Sergio exists because the founder spent 15 years in the window cleaning industry and got sick of paying Jobber&apos;s fees for software that fought against his workflow instead of supporting it.
          </Prose>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>The <Accent>Solution</Accent></SectionHeading>
          <Prose>
            Sergio is a comprehensive FSM platform built from ground truth—starting with window cleaning and expanding to multi-trade verticals. Every feature exists because it solved a real problem in actual field operations.
          </Prose>

          <PullQuote>
            The route optimization understands that you can&apos;t just draw straight lines between jobs—you need to account for equipment loading, site-specific access requirements, and the reality that some buildings take longer than the schedule suggests.
          </PullQuote>

          <h3 className="text-xl font-display font-bold text-white mb-4 mt-8">
            Cross-Platform by Design
          </h3>
          <div className="space-y-4">
            <FeatureBlock title="Web application">
              Full dashboard for office management, scheduling, invoicing
            </FeatureBlock>
            <FeatureBlock title="Native iOS app">
              Built in Swift with offline-first architecture, home screen widgets, CarPlay integration for navigation
            </FeatureBlock>
            <FeatureBlock title="Native Android app">
              Kotlin + Jetpack Compose with geofencing, automatic invoice generation, turn-by-turn navigation with voice guidance
            </FeatureBlock>
          </div>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <h3 className="text-xl font-display font-bold text-white mb-4">Core Capabilities</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            {[
              'Customer relationship management with job history',
              'Intelligent route optimization using real-world traffic',
              'Offline-first mobile apps that work without connectivity',
              'Automated invoicing with geofence triggers',
              'Real-time sync across all devices',
              'Multi-tenant architecture supporting white-label',
              'SMS/email automation for customer communications',
              'Comprehensive quote generation with approval workflows',
            ].map((capability, index) => (
              <li key={index} className="flex items-start gap-2">
                <svg className="w-5 h-5 text-ember-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-slate-200 text-sm">{capability}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>What Makes Sergio <Accent>Different</Accent></SectionHeading>
          <div className="space-y-4">
            <FeatureBlock title="Built by someone who&apos;s actually done the work">
              The route optimization understands that you can&apos;t just draw straight lines between jobs—you need to account for equipment loading, site-specific access requirements, and the reality that some buildings take longer than the schedule suggests.
            </FeatureBlock>
            <FeatureBlock title="Offline-first is non-negotiable">
              Field technicians work in areas with spotty coverage. Sergio&apos;s mobile apps function completely offline, syncing automatically when connectivity returns. This isn&apos;t a feature—it&apos;s fundamental architecture.
            </FeatureBlock>
            <FeatureBlock title="Native mobile, not web wrappers">
              Real iOS and Android apps built with platform-native tools for performance, battery efficiency, and integration with device capabilities (CarPlay, biometrics, background location).
            </FeatureBlock>
            <FeatureBlock title="Price transparency">
              No hidden fees, no surprise charges. Subscription tiers are straightforward and scale with business size, not arbitrary &quot;enterprise&quot; pricing that forces upgrade calls.
            </FeatureBlock>
          </div>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>Security &amp; Enterprise Features</SectionHeading>
          <Prose>
            7-layer authentication system with tenant isolation, biometric authentication on mobile (fingerprint/face), row-level security ensuring complete data separation between companies, 30-minute inactivity timeout with tamper-resistant session management, hardware-backed AES256 encryption on mobile devices, granular role-based access control (19 distinct permissions), complete audit logging for compliance.
          </Prose>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>Current Status</SectionHeading>
          <Prose>
            Active development across all platforms. iOS app targeting App Store release Q4 2025. Android app in final testing. Web platform in production serving pilot customers. Built as a bootstrapped alternative to venture-backed FSM incumbents—prioritizing sustainable business model over growth-at-all-costs.
          </Prose>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <FeatureBlock title="Platform">
              React + Next.js (web), Swift/SwiftUI (iOS), Kotlin + Jetpack Compose (Android), Supabase (backend)
            </FeatureBlock>
            <FeatureBlock title="Industries">
              Window cleaning (primary), expanding to additional trade verticals
            </FeatureBlock>
          </div>
        </ScrollReveal>
      </div>
    </VentureLayout>
  )
}
