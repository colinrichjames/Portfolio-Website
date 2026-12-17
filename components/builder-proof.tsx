"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

type Build = {
  name: string
  tagline: string
  description: string
  proves: string
  href: string
  linkLabel: string
  tags: string[]
  /** Screen tint for the placeholder frame */
  glow: string
  /**
   * Dark-mode mobile screenshot, e.g. "/images/builds/hired.png".
   * Leave undefined to show the placeholder. The frame is a fixed 9:19.5
   * aspect ratio, so adding a screenshot causes no layout shift.
   */
  screenshot?: string
}

const builds: Build[] = [
  {
    name: "Swole",
    tagline: "Get Swole.",
    description:
      "Strength, HYROX/Ironman endurance, and nutrition app with adaptive coaching and season planning.",
    proves: "Systems thinking: one plan across strength, endurance, nutrition and the race season.",
    href: "https://getting-swole.vercel.app/login",
    linkLabel: "getting-swole.vercel.app",
    tags: ["Adaptive coaching", "Season planning", "Nutrition"],
    glow: "from-orange-500/30 via-emerald-500/10 to-indigo-500/25",
  },
  {
    name: "Hired",
    tagline: "Get Hired.",
    description:
      "Job-search tracker with a 0–100 Match Score for every role and Wingman, an interview-prep coach.",
    proves: "Ships with AI: scoring and coaching inside the job-search workflow.",
    href: "https://hire-me-dev.vercel.app/",
    linkLabel: "hire-me-dev.vercel.app",
    tags: ["Match Score", "Interview prep", "AI coach"],
    glow: "from-sky-500/30 via-primary/10 to-violet-500/25",
  },
  {
    name: "Portfolio",
    tagline: "colinrjames.com",
    description: "This site. Designed, written and built with Next.js, Tailwind CSS and Framer Motion on Vercel.",
    proves: "Product taste: copy, design and code shipped end to end.",
    href: "https://www.colinrjames.com/",
    linkLabel: "colinrjames.com",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    glow: "from-primary/35 via-primary/5 to-[#003057]/60",
  },
]

const proofPoints = ["Ships with AI", "Product taste", "Systems thinking"]

function PhoneFrame({ build }: { build: Build }) {
  return (
    <div className="relative w-[168px] md:w-[184px] aspect-[9/19.5] rounded-[2rem] border-[5px] border-zinc-800 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-4 rounded-full bg-zinc-900 z-20" aria-hidden="true" />
      <div className="absolute inset-0 overflow-hidden rounded-[1.6rem]">
        {build.screenshot ? (
          <Image
            src={build.screenshot}
            alt={`${build.name} app screen`}
            fill
            sizes="184px"
            className="object-cover object-top"
          />
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-b ${build.glow} flex flex-col items-center justify-center px-4 text-center`}
            role="img"
            aria-label={`${build.name}: ${build.tagline}`}
          >
            <p className="text-2xl font-bold text-white tracking-tight">{build.name}</p>
            <p className="mt-1 text-xs text-white/70">{build.tagline}</p>
            <div className="mt-6 w-full space-y-2" aria-hidden="true">
              <div className="h-10 rounded-xl bg-white/[0.07] border border-white/10" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-14 rounded-xl bg-white/[0.07] border border-white/10" />
                <div className="h-14 rounded-xl bg-white/[0.07] border border-white/10" />
              </div>
              <div className="h-20 rounded-xl bg-white/[0.07] border border-white/10" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              aria-label={`Open ${b.name} (live)`}
            >
              <div className="relative flex justify-center pt-8 pb-6 bg-gradient-to-b from-zinc-950 via-zinc-900/60 to-card">
                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/70 backdrop-blur text-xs font-medium text-foreground z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Live
                </span>
                <PhoneFrame build={b} />
              </div>
              <div className="flex flex-col flex-1 p-6 pt-4">
                <p className="text-2xl font-bold text-foreground tracking-tight">
                  {b.name} <span className="text-base font-normal text-muted-foreground">· {b.tagline}</span>
                </p>
                <p className="mt-3 text-foreground/85 leading-relaxed">{b.description}</p>
                <p className="mt-3 text-sm text-primary/90 leading-relaxed">{b.proves}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {b.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-auto pt-6">
                  <span className="flex items-center gap-1.5 pt-4 border-t border-border/60 text-sm font-medium text-primary">
                    {b.linkLabel}
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
