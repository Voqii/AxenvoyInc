'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const principles = [
  {
    numeral: 'I',
    title: 'Software should consolidate, not fragment.',
    body: 'The average person pays for dozens of subscriptions to do things that should be handled by a few well-built tools. We build products that replace many with one \u2014 not by doing everything poorly, but by doing the right things completely. If we can\u2019t justify why something is a separate purchase, it isn\u2019t one.',
  },
  {
    numeral: 'II',
    title: 'If you paid for it, it\u2019s yours.',
    body: 'No ads on paid products. No telemetry behind your back. No degrading the experience you already bought to push you toward a more expensive tier. The transaction is the transaction. Once you pay, we work for you \u2014 not the other way around.',
  },
  {
    numeral: 'III',
    title: 'Your data never leaves your hands.',
    body: 'We will never sell, broker, license, or monetize user data. We will never build products that require surrendering personal information as the cost of entry. If a product needs your data to function, it stays on your device or under your explicit control. Dark patterns designed to trick you into consenting to things you don\u2019t understand are a form of theft, and we won\u2019t practice them.',
  },
  {
    numeral: 'IV',
    title: 'Margins exist to sustain, not to extract.',
    body: 'Profit is necessary. Obscene profit at the expense of the people who made it possible is not. We will never raise prices without raising value. We will never celebrate growing revenue while the people who depend on our platforms see nothing from it. If the margin doesn\u2019t serve the product and the people who use it, the margin is wrong.',
  },
  {
    numeral: 'V',
    title: 'Ownership means ownership.',
    body: 'You should be able to repair what you buy. You should be able to leave a platform and take your data with you. You should not need permission from the company that sold you something to use it the way you see fit. We build products that belong to the people who pay for them \u2014 not products that hold them hostage.',
  },
  {
    numeral: 'VI',
    title: 'No entity should control too much of anything.',
    body: 'Consolidation of media, land, infrastructure, or markets into fewer and fewer hands is not efficiency \u2014 it\u2019s capture. We will not pursue growth through acquisition for the sake of dominance. We will not build ecosystems designed to make leaving impossible. Scale should serve people, not trap them.',
  },
  {
    numeral: 'VII',
    title: 'Wealth is a tool, not a trophy.',
    body: 'No individual needs a billion dollars. Past a point, accumulation becomes hoarding, and hoarding while others go without is a choice. Axenvoy exists to build things that work and to direct the proceeds toward people and places that need them. The goal is not to become wealthy. The goal is to become useful.',
  },
  {
    numeral: 'VIII',
    title: 'The cloud belongs to someone else.',
    body: 'When your infrastructure runs on someone else\u2019s servers, your business runs at their discretion. We pursue physical ownership of our computing infrastructure, energy independence, and architectures that don\u2019t evaporate when a provider changes their terms. Renting convenience is fine. Renting your foundation is reckless.',
  },
  {
    numeral: 'IX',
    title: 'Build for people who build for others.',
    body: 'The people who teach, who care for the sick, who keep communities standing \u2014 they are consistently the most undervalued and overworked. We build tools for people who do real work, and we price them for people who live on real wages. If our software is only affordable to the people who least need help, we\u2019ve failed.',
  },
  {
    numeral: 'X',
    title: 'If it used to be good, someone made it worse on purpose.',
    body: 'Products don\u2019t degrade by accident. Every ad injected into a paid experience, every feature stripped to create an upsell, every price increase with nothing behind it \u2014 those are decisions made in rooms by people who chose extraction over integrity. We will not make that choice. If something we build gets worse, we\u2019ve broken this principle, and you should leave.',
  },
  {
    numeral: 'XI',
    title: 'Hidden fees are a lie by omission.',
    body: 'The price is the price. No service fees at checkout. No cleaning fees after booking. No add-ons required to make the product functional. If we can\u2019t justify a cost as part of the listed price, we don\u2019t get to charge it. Surprising people with costs they didn\u2019t agree to is not a revenue strategy \u2014 it\u2019s dishonesty with a receipt.',
  },
  {
    numeral: 'XII',
    title: 'Consequences should not be optional.',
    body: 'A company that knowingly harms people and pays a fine instead of facing accountability has not been punished \u2014 it has paid for a license. We will not operate as though consequences are a cost of doing business. When we are wrong, we will say so plainly, fix it publicly, and accept what follows. There is no version of Axenvoy that is too profitable to be held accountable.',
  },
]

export default function FirstPrinciplesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#B91C1C11_1px,transparent_1px),linear-gradient(to_bottom,#B91C1C11_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-navy-300 hover:text-gold-400 transition-colors duration-300 mb-12"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>

          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-16"
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8">
                First Principles
              </h1>
              <div className="space-y-4 text-lg text-slate-200 leading-relaxed">
                <p>
                  This is not a mission statement. Mission statements are written to sound good in pitch decks and get forgotten by the people who approved them.
                </p>
                <p>
                  These are the convictions Axenvoy was founded on. They are not aspirational. They are operational. Every product we build, every price we set, every decision we make is measured against them. If we ever violate one, this document is how you hold us accountable.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-12"
            >
              {principles.map((principle, index) => (
                <motion.section
                  key={principle.numeral}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.05 }}
                >
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="text-gold-500/40 font-display font-bold text-sm tracking-widest">
                      {principle.numeral}
                    </span>
                    <h2 className="text-2xl font-display font-bold text-white">
                      {principle.title}
                    </h2>
                  </div>
                  <p className="text-slate-200 leading-relaxed pl-10">
                    {principle.body}
                  </p>
                </motion.section>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-20 pt-12 border-t border-navy-700"
            >
              <h2 className="text-3xl font-display font-bold text-white mb-8">
                What We Build Toward
              </h2>
              <div className="space-y-4 text-lg text-slate-200 leading-relaxed">
                <p>
                  Axenvoy is not a charity. It is a company that makes products, charges for them, and intends to be profitable. But profit is the mechanism, not the mission.
                </p>
                <p>
                  The money this company generates will be directed &mdash; deliberately, systematically, and permanently &mdash; toward the people and institutions that hold communities together. Toward shelter for those who&apos;ve lost their own. Toward the people who educate the next generation of doctors, engineers, and tradespeople. Toward the families choosing between groceries and rent. Toward libraries, clinics, and the quiet infrastructure that no one funds because it doesn&apos;t generate returns.
                </p>
                <p>
                  We will not publicize every dollar we give. We will not film it. We will not turn generosity into a marketing strategy. The work either matters enough to do quietly, or it doesn&apos;t matter at all.
                </p>
                <p className="text-gold-400 font-medium">
                  This is not a pledge we&apos;ll fulfill when we&apos;re big enough. It is the reason we intend to get there.
                </p>
              </div>

              <div className="mt-12 flex justify-end">
                <div className="w-48 text-white/30">
                  <Image
                    src="/signature.svg"
                    alt=""
                    width={192}
                    height={71}
                    className="w-full h-auto invert opacity-30"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
