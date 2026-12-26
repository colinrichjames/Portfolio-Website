import { HeroSection } from "@/components/hero-section"
import { CaseStudy } from "@/components/case-study"
import { BuilderProof } from "@/components/builder-proof"
import { ThinkingSection } from "@/components/thinking-section"
import { RoadJourney } from "@/components/road-journey"
import { AcademicCore } from "@/components/academic-core"
import { ProjectPortfolio } from "@/components/project-portfolio"
import { ContactFooter } from "@/components/contact-footer"
import { SectionDots } from "@/components/section-dots"
import { PageLoader } from "@/components/page-loader"

export default function Home() {
  return (
    <PageLoader>
      <main className="min-h-screen bg-background" role="main">
        <SectionDots />
        <HeroSection />
        <CaseStudy />
        <BuilderProof />
        <ThinkingSection />
        <ProjectPortfolio />
        <RoadJourney />
        <AcademicCore />
        <ContactFooter />
      </main>
    </PageLoader>
  )
}
