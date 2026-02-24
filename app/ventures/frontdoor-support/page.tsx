'use client'

import VentureLayout from '@/components/sections/VentureLayout'
import { SectionHeading, Accent, Prose, FeatureBlock, Divider, ScrollReveal } from '@/components/ui/VentureContent'

export default function FrontdoorSupportPage() {
  return (
    <VentureLayout
      name="Frontdoor Support"
      tagline="AI that actually knows your customers."
      industry="Conversational AI"
      logoImage="/logos/frontdoor.png"
      status="development"
    >
      <div className="space-y-12">
        {/* Status warning */}
        <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <p className="text-amber-400 font-medium text-sm">In Active Development — Planned rollout 2027</p>
          </div>
        </div>

        <ScrollReveal>
          <SectionHeading>The Problem</SectionHeading>
          <Prose>
            Phone support is broken. Customers wait on hold to explain their problem to someone who&apos;s never heard of them, reading from scripts, hunting through systems for context. Every call starts from zero.
          </Prose>
          <Prose>
            Meanwhile, companies drown in support volume they can&apos;t afford to staff, watching customer satisfaction tank because they can&apos;t respond fast enough. The current model doesn&apos;t scale, and throwing more bodies at it just burns money.
          </Prose>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>The <Accent>Solution</Accent></SectionHeading>
          <Prose>
            Frontdoor Support is conversational AI that doesn&apos;t start from zero. It knows who&apos;s calling before they say a word. It remembers every interaction—emails, texts, previous calls. It understands context, history, and nuance.
          </Prose>
          <Prose>
            Not another chatbot that frustrates people into demanding a human. An actual intelligent frontdoor that handles what it can, escalates what it can&apos;t, and makes every customer feel like they matter.
          </Prose>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>How It Works</SectionHeading>
          <div className="space-y-4">
            <FeatureBlock title="Custom MCP Integration">
              We build a Model Context Protocol server tailored to your business. It connects to your CRM, ticketing system, email, SMS—whatever holds customer data. The AI sees what your best support rep would see, instantly.
            </FeatureBlock>
            <FeatureBlock title="Contextual Memory">
              Every email exchange, every SMS, every previous phone interaction—the AI remembers. It builds a picture of each customer over time. Preferences, pain points, communication style. No more &quot;can you explain that again?&quot;
            </FeatureBlock>
            <FeatureBlock title="Two-Way Action">
              The MCP server isn&apos;t read-only. The AI can take action—update records, process requests, resolve issues—before ever involving a human. Real resolution, not just deflection.
            </FeatureBlock>
            <FeatureBlock title="Intelligent Escalation">
              When the AI can&apos;t resolve something, it doesn&apos;t just transfer and disappear. It hands off with full context—what was tried, what the customer needs, what the human should do next. Seamless, not frustrating.
            </FeatureBlock>
          </div>
        </ScrollReveal>

        <Divider />

        <ScrollReveal>
          <SectionHeading>The Goal</SectionHeading>
          <Prose>
            Drastically reduce the volume of calls that need human intervention. Not by making customers give up—by actually solving their problems. The calls that do reach your team are the ones that genuinely need a person.
          </Prose>
          <Prose>
            Your support staff stops being ticket processors and starts being problem solvers. Better for them, better for customers, better for your bottom line.
          </Prose>
        </ScrollReveal>

        <Divider />

        <div className="p-6 rounded-xl bg-ember-500/5 border border-ember-500/20">
          <p className="text-sm text-ember-400 mb-2 font-semibold">Interested in Early Access?</p>
          <p className="text-slate-200 text-sm mb-4">
            We&apos;re building Frontdoor Support now, with rollout planned for 2027. If you want to be part of the early adopter program, reach out.
          </p>
          <a href="mailto:hello@axenvoy.com" className="text-white hover:text-ember-400 transition-colors duration-300">
            hello@axenvoy.com
          </a>
        </div>
      </div>
    </VentureLayout>
  )
}
