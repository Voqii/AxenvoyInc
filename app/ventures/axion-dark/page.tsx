'use client'

import VentureLayout from '@/components/sections/VentureLayout'
import { SectionHeading, Accent, Prose, PullQuote, FeatureBlock, Divider, ScrollReveal } from '@/components/ui/VentureContent'

export default function AxionDarkPage() {
  return (
    <VentureLayout
      name="Axion Dark"
      tagline="Building sovereign compute infrastructure from first principles."
      industry="Off-Grid Infrastructure"
      logoImage="/logos/axion-dark.svg"
      status="development"
    >
      <div className="space-y-12">
        <ScrollReveal>
          <SectionHeading>The Vision</SectionHeading>
          <Prose>
            Axion Dark represents a fundamental rejection of cloud dependency. By building physical datacenter infrastructure with full energy independence, we&apos;re creating compute capacity that exists outside recurring extraction models. Our phased approach progresses from foundational storage to GPU-dense HPC clusters capable of AI training, scientific computing, and institutional-grade workloads—all powered by solar integration and off-grid capability.
          </Prose>

          <PullQuote>
            When your infrastructure runs on someone else&apos;s servers, your business runs at their discretion.
          </PullQuote>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>Core <Accent>Principles</Accent></SectionHeading>
          <ul className="space-y-3">
            {[
              'Infrastructure sovereignty',
              'Energy independence through solar',
              'Zero cloud dependency',
              'Phased, systematic deployment',
              'Industrial-grade compute for private use',
            ].map((principle, index) => (
              <li key={index} className="flex items-start gap-3">
                <svg className="w-5 h-5 text-ember-500 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-lg text-slate-200">{principle}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>Capability Targets</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Multi-rack datacenter architecture',
              'GPU-accelerated AI training',
              'Scientific computing contributions',
              'Private cloud replacement',
              'Off-grid operational capacity',
            ].map((target, index) => (
              <FeatureBlock key={index} title={target} />
            ))}
          </div>
        </ScrollReveal>

        <Divider />

        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </div>
          <p className="text-navy-300">
            <span className="font-semibold text-white">Status:</span> Active development, phased rollout in progress.
          </p>
        </div>
      </div>
    </VentureLayout>
  )
}
