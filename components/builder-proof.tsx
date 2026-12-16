"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const builds = [
  {
    name: "Swole",
    tagline: "Get Swole.",
    description:
      "Strength, HYROX/Ironman endurance, and nutrition app with adaptive coaching and season planning.",
    proves: "Systems thinking: one plan across strength, endurance, nutrition and the race season.",
    href: "https://getting-swole.vercel.app/login",
    linkLabel: "getting-swole.vercel.app",
    accent: "from-orange-500/25 via-emerald-500/10 to-indigo-500/20",
    tags: ["Adaptive coaching", "Season planning", "Nutrition"],
  },
  {
    name: "Hired",
    tagline: "Get Hired.",
    description:
      "Job-search tracker with a 0–100 Match Score for every role and Wingman, an interview-prep coach.",
    proves: "Ships with AI: scoring and coaching inside the job-search workflow.",
    href: "https://hire-me-dev.vercel.app/",
    linkLabel: "hire-me-dev.vercel.app",
    accent: "from-sky-500/25 via-primary/10 to-violet-500/20",
    tags: ["Match Score", "Interview prep", "AI coach"],
  },
]

const proofPoints = ["Ships with AI", "Product taste", "Systems thinking"]

export function BuilderProof() {
  return (
    <section
      id="built"
      className="relative py-20 md:py-28 bg-secondary/20 scroll-mt-4"
      aria-labelledby="built-heading"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 md:mb-14"
        >
          <p className="text-sm md:text-base text-primary uppercase tracking-[0.2em] font-medium mb-3">
            Builder proof
          </p>
          <h2
            id="built-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tighter"
          >
            Things I&apos;ve built
          </h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-2xl">
            Live apps I design, build and ship myself.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="What these prove">
            {proofPoints.map((p) => (
              <li
                key={p}
                className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/25"
              >
                {p}
              </li>
            ))}
          </ul>
        </motion.header>

        <div className="grid md:grid-cols-2 gap-6">
          {builds.map((b, i) => (
            <motion.a
              key={b.name}
              href={b.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-colors"
              aria-label={`Open ${b.name} (live app)`}
            >
              <div className={`relative h-32 md:h-40 bg-gradient-to-br ${b.accent} flex items-end p-6`}>
                <div>
                  <p className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">{b.name}</p>
                  <p className="text-sm text-foreground/70">{b.tagline}</p>
                </div>
                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/70 backdrop-blur text-xs font-medium text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Live
                </span>
              </div>
              <div className="flex flex-col flex-1 p-6">
                <p className="text-foreground/85 leading-relaxed">{b.description}</p>
                <p className="mt-4 text-sm text-primary/90 leading-relaxed">{b.proves}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {b.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-6 pt-4 border-t border-border/60 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  {b.linkLabel}
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
