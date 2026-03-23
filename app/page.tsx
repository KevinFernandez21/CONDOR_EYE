import { LandingHero } from "@/components/landing/landing-hero"
import { MissionsSection } from "@/components/landing/missions-section"
import { TechSection } from "@/components/landing/tech-section"
import { CapabilitiesSection } from "@/components/landing/capabilities-section"
import { LandingCTA } from "@/components/landing/landing-cta"
import { LandingNavbar } from "@/components/landing/landing-navbar"
import { Footer } from "@/components/footer"

export default function LandingPage() {
  return (
    <main className="bg-background">
      <LandingNavbar />
      <LandingHero />
      <MissionsSection />
      <TechSection />
      <CapabilitiesSection />
      <LandingCTA />
      <Footer />
    </main>
  )
}
