# First Principles — Design Document

## Overview

A public document articulating Axenvoy's non-negotiable operating convictions. Structured as a formal charter with 12 numbered principles, a preamble, and a closing commitment section. Tone: calm, certain, immovable — the format commands respect, the voice is steady, the content has teeth.

Named "First Principles" to tie into the Axiom root of Axenvoy — irreducible truths the company is built on.

No specific companies named. Principles only. Timeless over topical.

## Implementation

### 1. Full page: `/first-principles`

New page at `app/first-principles/page.tsx` containing the complete document:

- **Preamble** — Declaration of purpose. Not a mission statement.
- **12 Principles** — Numbered articles (Roman numerals I-XII), each with a title and 2-4 sentence expansion.
- **The Commitment** — Where the money goes. Broad enough to cover all philanthropic work. No performative charity.

Styling consistent with existing venture pages (navy-900 gradient background, gold accents, motion animations).

### 2. Homepage section replacement

Replace the current "Our Philosophy" section (`components/sections/Values.tsx`) with a "First Principles" summary section that displays the 12 principle titles in a compact grid, plus a "Read First Principles" link to the full page.

### 3. Footer update

Add "First Principles" link to the Company column in the footer.

---

## Full Document Content

### Preamble

This is not a mission statement. Mission statements are written to sound good in pitch decks and get forgotten by the people who approved them.

These are the convictions Axenvoy was founded on. They are not aspirational. They are operational. Every product we build, every price we set, every decision we make is measured against them. If we ever violate one, this document is how you hold us accountable.

### The Principles

**I. Software should consolidate, not fragment.**

The average person pays for dozens of subscriptions to do things that should be handled by a few well-built tools. We build products that replace many with one — not by doing everything poorly, but by doing the right things completely. If we can't justify why something is a separate purchase, it isn't one.

**II. If you paid for it, it's yours.**

No ads on paid products. No telemetry behind your back. No degrading the experience you already bought to push you toward a more expensive tier. The transaction is the transaction. Once you pay, we work for you — not the other way around.

**III. Your data never leaves your hands.**

We will never sell, broker, license, or monetize user data. We will never build products that require surrendering personal information as the cost of entry. If a product needs your data to function, it stays on your device or under your explicit control. Dark patterns designed to trick you into consenting to things you don't understand are a form of theft, and we won't practice them.

**IV. Margins exist to sustain, not to extract.**

Profit is necessary. Obscene profit at the expense of the people who made it possible is not. We will never raise prices without raising value. We will never celebrate growing revenue while the people who depend on our platforms see nothing from it. If the margin doesn't serve the product and the people who use it, the margin is wrong.

**V. Ownership means ownership.**

You should be able to repair what you buy. You should be able to leave a platform and take your data with you. You should not need permission from the company that sold you something to use it the way you see fit. We build products that belong to the people who pay for them — not products that hold them hostage.

**VI. No entity should control too much of anything.**

Consolidation of media, land, infrastructure, or markets into fewer and fewer hands is not efficiency — it's capture. We will not pursue growth through acquisition for the sake of dominance. We will not build ecosystems designed to make leaving impossible. Scale should serve people, not trap them.

**VII. Wealth is a tool, not a trophy.**

No individual needs a billion dollars. Past a point, accumulation becomes hoarding, and hoarding while others go without is a choice. Axenvoy exists to build things that work and to direct the proceeds toward people and places that need them. The goal is not to become wealthy. The goal is to become useful.

**VIII. The cloud belongs to someone else.**

When your infrastructure runs on someone else's servers, your business runs at their discretion. We pursue physical ownership of our computing infrastructure, energy independence, and architectures that don't evaporate when a provider changes their terms. Renting convenience is fine. Renting your foundation is reckless.

**IX. Build for people who build for others.**

The people who teach, who care for the sick, who keep communities standing — they are consistently the most undervalued and overworked. We build tools for people who do real work, and we price them for people who live on real wages. If our software is only affordable to the people who least need help, we've failed.

**X. If it used to be good, someone made it worse on purpose.**

Products don't degrade by accident. Every ad injected into a paid experience, every feature stripped to create an upsell, every price increase with nothing behind it — those are decisions made in rooms by people who chose extraction over integrity. We will not make that choice. If something we build gets worse, we've broken this principle, and you should leave.

**XI. Hidden fees are a lie by omission.**

The price is the price. No service fees at checkout. No cleaning fees after booking. No add-ons required to make the product functional. If we can't justify a cost as part of the listed price, we don't get to charge it. Surprising people with costs they didn't agree to is not a revenue strategy — it's dishonesty with a receipt.

**XII. Consequences should not be optional.**

A company that knowingly harms people and pays a fine instead of facing accountability has not been punished — it has paid for a license. We will not operate as though consequences are a cost of doing business. When we are wrong, we will say so plainly, fix it publicly, and accept what follows. There is no version of Axenvoy that is too profitable to be held accountable.

### What We Build Toward

Axenvoy is not a charity. It is a company that makes products, charges for them, and intends to be profitable. But profit is the mechanism, not the mission.

The money this company generates will be directed — deliberately, systematically, and permanently — toward the people and institutions that hold communities together. Toward shelter for those who've lost their own. Toward the people who educate the next generation of doctors, engineers, and tradespeople. Toward the families choosing between groceries and rent. Toward libraries, clinics, and the quiet infrastructure that no one funds because it doesn't generate returns.

We will not publicize every dollar we give. We will not film it. We will not turn generosity into a marketing strategy. The work either matters enough to do quietly, or it doesn't matter at all.

This is not a pledge we'll fulfill when we're big enough. It is the reason we intend to get there.
