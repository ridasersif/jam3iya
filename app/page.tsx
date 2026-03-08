import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { Pillars } from "@/components/landing/pillars"
import { DonationProgress } from "@/components/landing/donation-progress"
import { ImpactStats } from "@/components/landing/impact-stats"
import { Testimonials } from "@/components/landing/testimonials"
import { Footer } from "@/components/landing/footer"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Pillars />
      <DonationProgress />
      <ImpactStats />
      <Testimonials />
      <Footer />
    </main>
  )
}
