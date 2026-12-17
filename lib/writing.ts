// "How I think" essays. Each must stay under 300 words and use only facts that are on the site.

export type Essay = {
  slug: string
  title: string
  summary: string
  /** Paragraphs. A paragraph starting with "> " renders as a pull line. */
  body: string[]
}

export const essays: Essay[] = [
  {
    slug: "governance-first",
    title: "Governance first, then experience",
    summary:
      "Governance prevents stalls. Experience drives adoption. Enablement proves the time saved. Support keeps the engine running, but it shouldn't lead.",
    body: [
      "When we rebuilt intake at AT&T, the obvious move was to start with the experience: a cleaner form, fewer fields, a faster path. We did that eventually. The intake went from 50 fields to 12. But we didn't start there.",
      "We started with governance. Before Unified Front Door, security and governance came in late. When security shows up at the end, work stalls at the end. A better form doesn't fix that. It just gets you to the stall faster.",
      "So the first thing we built was one enterprise review table, with security, data, governance and compliance at the table upfront. Governance prevents stalls. It has to come first because everything downstream depends on it.",
      "Then experience. A good experience drives adoption. If the front door is painful, people route around it, and you're back to 38 side doors.",
      "Then enablement. Enablement is how teams see the time they get back. Adoption that people can't feel doesn't last.",
      "Then support. Support keeps the engine running, and it matters. But it shouldn't lead. When support drives the roadmap, you spend your time patching the last version instead of building the next one.",
      "> Governance · Experience · Enablement · Support",
      "The order is the strategy. Today, idea-to-implementation is 4.5 months, down from 9.",
    ],
  },
  {
    slug: "one-agent-done-well",
    title: "One agent done well",
    summary:
      "Five mediocre agents burn trust. We built the BRD agent first because every later agent needs good requirements, then sequenced the rest by reach × frequency × value × confidence ÷ effort.",
    body: [
      "The pressure with agentic AI is to ship a lot of agents. Five agents looks like more progress than one. It isn't.",
      "Five mediocre agents burn trust. Every unusable answer teaches an engineer to stop asking. Trust is the scarce resource on an AI platform, and it's much easier to lose than to earn back.",
      "So on UFDx we built one agent first and made it good: the BRD agent. We picked it because every later agent depends on good requirements. Solution architecture, design, test cases: if the requirements going in are weak, everything downstream is weak too. Fix the input, and every agent after it starts from a better place.",
      "BRD creation went from about 3 hours to about 30 minutes. When we added AI test-case generation, 85% of the generated cases were usable without edits.",
      "For what comes next, I sequence agents with a simple score:",
      "> reach × frequency × value × confidence ÷ effort",
      "Reach is how many people it touches. Frequency is how often they hit it. Value is what it saves or unlocks each time. Confidence is how sure we are that it will work well. Effort is what it costs to build it right.",
      "Confidence is the easiest term to skip, and it's the one that protects trust. A high-value agent you can't make reliable yet should wait.",
      "One agent done well beats five done badly. Then do the next one well.",
    ],
  },
]

export function getEssay(slug: string) {
  return essays.find((e) => e.slug === slug)
}
