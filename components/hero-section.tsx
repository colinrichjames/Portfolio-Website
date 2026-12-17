"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import { ChevronDown, FileText, Mail, MapPin } from "lucide-react"
import Image from "next/image"
import { GitHubIcon, LinkedInIcon, LINKS } from "@/components/brand-icons"

const heroMetrics = [
  { value: "38 → 1", label: "intake processes consolidated" },
  { value: "16,000", label: "engineers served" },
  { value: "9 → 4.5", label: "months, idea to implementation" },
]

const ctaGhost =
  "inline-flex items-center gap-1.5 px-4 md:px-5 py-2 rounded-full border border-primary/60 text-primary text-sm font-medium hover:bg-primary/10 transition-colors"
const ctaIcon =
  "inline-flex items-center justify-center w-9 h-9 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"

const SESSION_KEY = "hero-animated"

// ── Timeline delays (seconds) — mirrors gsap.timeline() sequencing ──
const T_IRIS      = 0       // background zoom-out starts immediately
const T_HEADSHOT  = 0.25    // headshot enters while iris is still going
const T_TEXT      = 0.60    // text cascade begins after headshot lands

// ── Stagger container ──
const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: T_TEXT,
    },
  },
}

const liftItem = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0  },
}

// Bouncier spring for magnetic typography (vs the gentler original)
const springBounce = {
  type:      "spring" as const,
  stiffness: 280,
  damping:   17,
}

const fadeUp = {
  duration: 0.5,
  ease:     "easeOut" as const,
}

export function HeroSection() {
  const [shouldAnimate, setShouldAnimate] = useState(false)

  // ── Cursor parallax motion values ──
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Background drifts with cursor (same direction — distant layer)
  const bgX = useSpring(useTransform(mouseX, [-1, 1], [-12, 12]), { stiffness: 55, damping: 28 })
  const bgY = useSpring(useTransform(mouseY, [-1, 1], [-8, 8]),   { stiffness: 55, damping: 28 })

  // Headshot drifts against cursor (opposite — foreground layer)
  const headX = useSpring(useTransform(mouseX, [-1, 1], [10, -10]), { stiffness: 55, damping: 28 })
  const headY = useSpring(useTransform(mouseY, [-1, 1], [6, -6]),   { stiffness: 55, damping: 28 })

  useEffect(() => {
    const alreadyPlayed = sessionStorage.getItem(SESSION_KEY)
    if (!alreadyPlayed) {
      setShouldAnimate(true)
      sessionStorage.setItem(SESSION_KEY, "1")
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - r.left) / r.width  * 2 - 1)
    mouseY.set((e.clientY - r.top)  / r.height * 2 - 1)
  }
  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const initial = shouldAnimate ? "hidden" : "show"


  return (
    <section
      id="hero"
      className="min-h-[100svh] flex flex-col relative md:snap-start"
      aria-labelledby="hero-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Background — Iris zoom-out entrance (short on mobile so metrics stay above the fold) ── */}
      <div className="relative h-[30svh] md:h-[58vh] w-full overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={shouldAnimate ? { scale: 1.15, opacity: 0 } : false}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 1.4,
            delay: shouldAnimate ? T_IRIS : 0,
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          <motion.div className="absolute" style={{ inset: "-20px", x: bgX, y: bgY }}>
            <Image
              src="/images/colin-graduation.jpeg"
              alt=""
              fill
              className="object-cover object-[55%_18%] md:object-[55%_8%]"
              sizes="100vw"
              priority
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
        {/* Light overall dim for contrast; heavy fade only at the bottom seam so the face stays visible */}
        <div className="absolute inset-0 bg-background/25" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 md:h-1/5 bg-gradient-to-b from-transparent to-background" />
      </div>

      {/* ── Content ── */}
      <div className="relative flex-1 flex flex-col items-center justify-start px-5 pb-8 md:pb-16">
        {/* Headshot */}
        <motion.div className="-mt-10 md:-mt-14 mb-2 md:mb-4" style={{ x: headX, y: headY }}>
          <motion.div
            className="relative"
            initial={shouldAnimate ? { opacity: 0, scale: 0.85, y: 14 } : false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: shouldAnimate ? T_HEADSHOT : 0,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-full blur-xl"
              animate={{
                scale: [1.1, 1.38, 1.1],
                opacity: [0.38, 0.62, 0.38],
                backgroundColor: [
                  "rgba(179, 163, 105, 0.65)",
                  "rgba(212, 192, 120, 0.75)",
                  "rgba(179, 163, 105, 0.65)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <div
              className="relative w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-background overflow-hidden"
              style={{
                boxShadow: "0 0 20px rgba(179, 163, 105, 0.4), 0 0 40px rgba(179, 163, 105, 0.2)",
              }}
            >
              <Image
                src="/images/colin-headshot.jpeg"
                alt="Colin James"
                fill
                className="object-cover scale-150 object-top"
                priority
              />
            </div>
          </motion.div>
        </motion.div>

        {/* ── Staggered text cascade ── */}
        <motion.div
          variants={staggerContainer}
          initial={initial}
          animate="show"
          className="text-center max-w-3xl mx-auto"
        >
          {/* Name */}
          <motion.p
            variants={liftItem}
            transition={fadeUp}
            className="text-sm md:text-base font-medium text-primary tracking-[0.18em] uppercase mb-2 md:mb-3"
          >
            Colin James
          </motion.p>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            variants={liftItem}
            transition={springBounce}
            className="text-[1.6rem] leading-[1.15] md:text-5xl md:leading-[1.1] font-bold text-foreground tracking-tight text-balance mb-3 md:mb-5"
          >
            Product leader building <span className="text-primary">enterprise AI platforms</span> people trust.
          </motion.h1>

          {/* Subhead */}
          <motion.p
            variants={liftItem}
            transition={fadeUp}
            className="text-sm md:text-lg text-foreground/80 leading-snug md:leading-relaxed text-pretty max-w-2xl mx-auto mb-4 md:mb-8"
          >
            I build the governance, adoption, and agentic workflows that get AI capabilities into employees&apos;
            hands quickly and safely. Most recently, I led Unified Front Door at AT&amp;T — one intake and
            governance platform for 16,000 engineers.
          </motion.p>

          {/* Metric caption — AT&T case-study proof */}
          <motion.p
            variants={liftItem}
            transition={fadeUp}
            className="text-[11px] md:text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2"
          >
            Unified Front Door, AT&amp;T
          </motion.p>

          {/* Metric cards */}
          <motion.ul
            variants={liftItem}
            transition={fadeUp}
            className="grid grid-cols-3 gap-2 md:gap-4 max-w-2xl mx-auto mb-4 md:mb-8"
            aria-label="Unified Front Door results"
          >
            {heroMetrics.map((m) => (
              <li
                key={m.label}
                className="rounded-xl border border-primary/25 bg-card/60 backdrop-blur px-2 py-2.5 md:px-4 md:py-5"
              >
                <p className="text-lg md:text-3xl font-bold text-primary leading-none whitespace-nowrap">
                  {m.value}
                </p>
                <p className="mt-1.5 text-[11px] md:text-sm text-muted-foreground leading-tight">{m.label}</p>
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div
            variants={liftItem}
            transition={fadeUp}
            className="flex flex-wrap items-center justify-center gap-2 md:gap-3"
          >
            <a
              href="#case-study"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("case-study")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="inline-flex items-center gap-1.5 px-4 md:px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              View case study
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" className={ctaGhost}>
              <FileText className="w-4 h-4" aria-hidden="true" />
              Resume
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={ctaIcon} aria-label="LinkedIn">
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={ctaIcon} aria-label="GitHub">
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a href={LINKS.email} className={ctaIcon} aria-label="Email colinrichjames@gmail.com">
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Location line */}
          <motion.p
            variants={liftItem}
            transition={fadeUp}
            className="mt-4 md:mt-6 flex items-start md:items-center justify-center gap-1.5 text-xs md:text-sm text-muted-foreground text-pretty"
          >
            <MapPin className="w-3.5 h-3.5 mt-0.5 md:mt-0 shrink-0" aria-hidden="true" />
            <span>Seattle-based · Enterprise AI platforms · Developer tools · AI governance</span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
