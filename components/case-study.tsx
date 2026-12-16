"use client"

import { motion } from "framer-motion"
import { ArrowRight, Check, MapPin } from "lucide-react"

const problems = [
  "38 fragmented intake processes.",
  "Security and governance brought in late.",
  "Slow idea-to-implementation: about 9 months.",
]

const led = [
  {
    title: "One front door",
    body: "A single intake for engineering, product and architecture, replacing 38 separate processes.",
  },
  {
    title: "One enterprise review table",
    body: "Security, data, governance and compliance at the table upfront, not at the end.",
  },
  {
    title: "Agentic intake",
    body: "An intake agent that cut the request form from 50 fields to 12.",
  },
  {
    title: "BRD agent",
    body: "BRD creation cut from ~3 hours to ~30 minutes.",
  },
  {
    title: "AI test-case generation",
    body: "85% of AI-generated test cases usable without edits; ~20 hours back per PI.",
  },
]

const results = [
  { value: "38 → 1", label: "intake processes consolidated" },
  { value: "16,000", label: "engineers in scope" },
  { value: "~11,000", label: "requests per PI / quarter" },
  { value: "9 → 4.5 mo", label: "idea to implementation" },
  { value: "~3 hr → ~30 min", label: "BRD creation" },
  { value: "85%", label: "AI test cases usable without edits" },
  { value: "~20 hr", label: "back per PI" },
  { value: "~$375", label: "estimated value per request" },
]

const sequence = ["Governance", "Experience", "Enablement", "Support"]

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
}

function BlockLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs md:text-sm text-primary uppercase tracking-[0.2em] font-semibold mb-4">{children}</p>
  )
}

export function CaseStudy() {
  return (
    <section
      id="case-study"
      className="relative py-20 md:py-28 bg-background scroll-mt-4"
      aria-labelledby="case-study-heading"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Header */}
        <motion.header {...fadeIn} className="mb-12 md:mb-16">
          <p className="text-sm md:text-base text-primary uppercase tracking-[0.2em] font-medium mb-3">
            Flagship case study
          </p>
          <h2
            id="case-study-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tighter"
          >
            Unified Front Door <span className="text-primary">→ UFDx</span>
          </h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl leading-relaxed">
            One intake and governance platform for engineering, product and architecture at AT&amp;T, now
            evolving into an agentic SDLC platform.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            Principal Product Manager, Developer Platforms · AT&amp;T · Jun 2024–Present
          </p>
        </motion.header>

        {/* Problem + What I led */}
        <div className="grid md:grid-cols-5 gap-6 md:gap-8 mb-12 md:mb-16">
          <motion.div {...fadeIn} className="md:col-span-2 p-6 md:p-8 rounded-2xl bg-card border border-border">
            <BlockLabel>The problem</BlockLabel>
            <ul className="space-y-4">
              {problems.map((p) => (
                <li key={p} className="flex gap-3 text-foreground/85 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...fadeIn}
            transition={{ ...fadeIn.transition, delay: 0.1 }}
            className="md:col-span-3 p-6 md:p-8 rounded-2xl bg-card border border-border"
          >
            <BlockLabel>What I led</BlockLabel>
            <ul className="space-y-4">
              {led.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed text-foreground/85">
                    <span className="font-semibold text-foreground">{item.title}.</span> {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Results */}
        <motion.div {...fadeIn} className="mb-12 md:mb-16">
          <BlockLabel>Results</BlockLabel>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {results.map((r) => (
              <li
                key={r.label}
                className="p-4 md:p-6 rounded-xl bg-card border border-primary/20 shadow-[0_0_25px_rgba(179,163,105,0.06)]"
              >
                <p className="text-xl md:text-3xl font-bold text-primary leading-tight">{r.value}</p>
                <p className="mt-2 text-xs md:text-sm text-muted-foreground leading-snug">{r.label}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Decision story */}
        <motion.div {...fadeIn} className="p-6 md:p-10 rounded-2xl border border-primary/30 bg-primary/[0.04]">
          <BlockLabel>The decisions that mattered</BlockLabel>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-foreground">
                One agent done well before five mediocre agents.
              </h3>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
                Governance first, then experience, enablement and support.
              </h3>
              <ol className="flex flex-wrap items-center gap-2 mt-4" aria-label="Rollout sequence">
                {sequence.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-card border border-primary/30 text-primary">
                      {i + 1}. {step}
                    </span>
                    {i < sequence.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-primary/60" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
