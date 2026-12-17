"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { essays } from "@/lib/writing"

export function ThinkingSection() {
  return (
    <section
      id="thinking"
      className="relative py-20 md:py-28 bg-background scroll-mt-4"
      aria-labelledby="thinking-heading"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10"
        >
          <p className="text-sm md:text-base text-primary uppercase tracking-[0.2em] font-medium mb-3">Writing</p>
          <h2
            id="thinking-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tighter"
          >
            How I think
          </h2>
        </motion.header>

        <div className="grid md:grid-cols-2 gap-6">
          {essays.map((e, i) => (
            <motion.div
              key={e.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
            >
              <Link
                href={`/writing/${e.slug}`}
                className="group flex flex-col h-full p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {e.title}
                </h3>
                <p className="mt-3 text-foreground/75 leading-relaxed flex-1">{e.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read the full piece
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
