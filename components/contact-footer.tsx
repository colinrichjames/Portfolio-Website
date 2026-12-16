"use client"

import { motion } from "framer-motion"
import { FileText, Mail, MapPin } from "lucide-react"
import { GitHubIcon, LinkedInIcon, LINKS } from "@/components/brand-icons"

const links = [
  { icon: FileText, label: "Download resume", href: LINKS.resume, download: true },
  { icon: Mail, label: LINKS.emailLabel, href: LINKS.email },
  { icon: LinkedInIcon, label: LINKS.linkedinLabel, href: LINKS.linkedin },
  { icon: GitHubIcon, label: LINKS.githubLabel, href: LINKS.github },
]

export function ContactFooter() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 px-6 bg-secondary/30 md:snap-start md:min-h-screen md:flex md:flex-col md:justify-center"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-sm md:text-base text-primary uppercase tracking-[0.2em] font-medium mb-3">
            Contact
          </p>
          <motion.h2
            id="contact-heading"
            initial={{ letterSpacing: "-0.1em" }}
            whileInView={{ letterSpacing: "-0.05em" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tighter"
          >
            Building AI platforms people trust.
          </motion.h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Principal Product Manager with 6 years of product management, an M.S. in Computer Science from
            Georgia Tech and a UW Foster degree in Management Information Systems. Seattle-based. Open to
            Senior/Staff PM roles in AI platforms, developer tools, and governance.
          </p>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-4 md:gap-6 mt-10"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              download={"download" in link ? "ColinJamesResume.pdf" : undefined}
              target={link.href.startsWith("mailto:") || "download" in link ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") || "download" in link ? undefined : "noopener noreferrer"}
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label={link.label}
            >
              <link.icon className="w-4 h-4" aria-hidden="true" />
              <span className="text-sm font-medium">{link.label}</span>
            </a>
          ))}
          <span className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span className="text-sm font-medium">Seattle, WA</span>
          </span>
        </motion.div>

      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-16 pt-8 border-t border-border text-center"
      >
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Colin James.
        </p>
      </motion.footer>
    </section>
  )
}
