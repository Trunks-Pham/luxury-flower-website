import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturedProducts } from "@/components/home/featured-products"
import { WhyLunea } from "@/components/home/why-lunea"
import { OccasionsSection } from "@/components/home/occasions-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-lunea-bg">
      <Header />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <OccasionsSection />
        <WhyLunea />
      </main>
      <Footer />
    </div>
  )
}
