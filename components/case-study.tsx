"use client"

import { motion } from "framer-motion"
import { ArrowDown, ArrowRight, Check, MapPin } from "lucide-react"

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

/** Final year at AT&T. Update once Colin confirms his end date (e.g. "Dec 2026"). */
const UFD_ROLE_END = "2026"

const sequence = ["Governance", "Experience", "Enablement", "Support"]

const stages = [
  {
    step: "01",
    title: "38 intakes",
    points: ["Separate forms", "Late security review", "9 months to ship"],
    gold: false,
  },
  {
    step: "02",
    title: "One front door",
    points: ["16,000 engineers", "~11,000 requests / PI", "50 → 12 fields"],
    gold: true,
  },
  {
    step: "03",
    title: "Governance table",
    points: ["Security upfront", "Data & compliance", "One enterprise review"],
    gold: false,
  },
  {
    step: "04",
    title: "UFDx",
    points: ["BRD agent", "AI test cases", "4.5 months"],
    gold: true,
  },
]

function StageArrow() {
  return (
    <div className="flex items-center justify-center text-primary/70 py-1 lg:py-0 lg:px-1" aria-hidden="true">
      <ArrowDown className="w-5 h-5 lg:hidden" />
      <svg className="hidden lg:block w-8 h-4" viewBox="0 0 32 16" fill="none">
        <path d="M0 8h26" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M24 3l6 5-6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function UfdDiagram() {
  return (
    <figure className="mb-12 md:mb-16" aria-labelledby="ufd-diagram-caption">
      <p className="text-xs md:text-sm text-primary uppercase tracking-[0.2em] font-semibold mb-4">How it evolved</p>
      <ol className="flex flex-col lg:flex-row lg:items-stretch">
        {stages.map((st, i) => (
          <li key={st.step} className="contents">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`flex-1 rounded-2xl p-5 md:p-6 bg-card border ${
                st.gold
                  ? "border-primary/60 shadow-[0_0_30px_rgba(179,163,105,0.15)]"
                  : "border-border"
              }`}
            >
              <p className={`text-xs font-semibold tracking-[0.2em] ${st.gold ? "text-primary" : "text-muted-foreground"}`}>
                STAGE {st.step}
              </p>
              <h3 className={`mt-2 text-xl font-bold ${st.gold ? "text-primary" : "text-foreground"}`}>{st.title}</h3>
              <ul className="mt-3 space-y-1.5">
                {st.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-sm text-foreground/80">
                    <span
                      className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${st.gold ? "bg-primary" : "bg-muted-foreground/60"}`}
                      aria-hidden="true"
                    />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
            {i < stages.length - 1 && <StageArrow />}
          </li>
        ))}
      </ol>
      <figcaption id="ufd-diagram-caption" className="mt-5 text-center text-sm text-muted-foreground tracking-wide">
        Governance first · Experience · Enablement · Support
      </figcaption>
    </figure>
  )
}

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
            Unified Front Door <span className="text-primary">→ UFDx</span>{" "}
            <span className="text-muted-foreground font-semibold">(AT&amp;T)</span>
          </h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl leading-relaxed">
            One intake and governance platform for engineering, product and architecture at AT&amp;T, now
            evolving into an agentic SDLC platform.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            Principal Product Manager, Developer Technology · AT&amp;T · Jun 2024–{UFD_ROLE_END}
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

        {/* Diagram */}
        <UfdDiagram />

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

        {/* Closing: why it transfers */}
        <motion.p
          {...fadeIn}
          className="mt-10 md:mt-12 max-w-3xl text-lg md:text-xl text-foreground/85 leading-relaxed"
        >
          <span className="text-primary font-semibold">The playbook transfers:</span> vendor roadmap decisions,
          pilot go/no-go gates, security/privacy/legal review, adoption and support — governance first, then
          experience, enablement, support.
        </motion.p>
      </div>
    </section>
  )
}
