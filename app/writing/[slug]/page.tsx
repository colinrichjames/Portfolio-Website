import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { essays, getEssay } from "@/lib/writing"

export function generateStaticParams() {
  return essays.map((e) => ({ slug: e.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const essay = getEssay(slug)
  if (!essay) return {}
  const url = `https://www.colinrjames.com/writing/${essay.slug}`
  return {
    title: `${essay.title} | Colin James`,
    description: essay.summary,
    alternates: { canonical: url },
    openGraph: {
      title: essay.title,
      description: essay.summary,
      url,
      type: "article",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: essay.title,
      description: essay.summary,
      images: ["/twitter-image"],
    },
  }
}

export default async function EssayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const essay = getEssay(slug)
  if (!essay) notFound()
  const other = essays.find((e) => e.slug !== essay.slug)

  return (
    <main className="min-h-screen bg-background px-5 py-16 md:py-24">
      <article className="max-w-2xl mx-auto">
        <Link
          href="/#thinking"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Colin James
        </Link>

        <p className="mt-10 text-sm text-primary uppercase tracking-[0.2em] font-medium">How I think</p>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
          {essay.title}
        </h1>

        <div className="mt-10 space-y-6 text-lg leading-relaxed text-foreground/85">
          {essay.body.map((para, i) =>
            para.startsWith("> ") ? (
              <p
                key={i}
                className="py-4 px-5 rounded-xl border border-primary/30 bg-primary/[0.05] text-primary font-semibold text-center"
              >
                {para.slice(2)}
              </p>
            ) : (
              <p key={i}>{para}</p>
            ),
          )}
        </div>

        <p className="mt-12 pt-6 border-t border-border text-sm text-muted-foreground">
          Colin James · Principal Product Manager · Seattle
        </p>

        {other && (
          <Link
            href={`/writing/${other.slug}`}
            className="group mt-8 flex items-center justify-between gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
          >
            <span>
              <span className="block text-xs text-muted-foreground uppercase tracking-[0.18em]">Next</span>
              <span className="block mt-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {other.title}
              </span>
            </span>
            <ArrowRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          </Link>
        )}
      </article>
    </main>
  )
}
