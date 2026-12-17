"use client"

import { motion } from "framer-motion"
import { ClipboardCheck, Layers, ShieldCheck, Users } from "lucide-react"

const proofCards = [
  {
    title: "AI governance",
    icon: ShieldCheck,
    points: ["Preset go/no-go criteria", "Risk-tiered fast track", "Legal, Cyber and Privacy at one table"],
  },
  {
    title: "Enterprise AI platforms",
    icon: Layers,
    points: ["Vendor feature roadmaps", "Pilot entry criteria", "Production rollout", "Adoption measurement"],
  },
  {
    title: "Agentic evaluation",
    icon: ClipboardCheck,
    points: ["BRD agent", "AI test cases: 85% usable without edits", "Human-in-the-loop validation"],
  },
  {
    title: "Developer platforms & adoption",
    icon: Users,
    points: [
      "16,000 engineers on Unified Front Door",
      "Intake cut from 50 to 12 fields",
      "Release guidance employees actually use",
    ],
  },
]

export function AcademicCore() {
  return (
    <section
      id="core"
      className="py-20 md:py-28 bg-background scroll-mt-4"
      aria-labelledby="proof-heading"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-10"
        >
          <p className="text-sm md:text-base text-primary uppercase tracking-[0.2em] font-medium mb-3">
            What I bring
          </p>
          <h2
            id="proof-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tighter"
          >
            Skills, with proof
          </h2>
        </motion.div>

        <ul className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {proofCards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.li
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="p-6 md:p-7 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 border border-primary/25">
                    <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-semibold text-foreground">{card.title}</h3>
                </div>
                <ul className="space-y-2">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-foreground/80 leading-relaxed">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.li>
            )
          })}
        </ul>

        <p className="mt-8 text-sm text-muted-foreground text-center">
          M.S. Computer Science, Georgia Tech (HCI + ML) · 6 years of product management
        </p>
      </div>
    </section>
  )
}
