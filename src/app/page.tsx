import { HeroSection } from "@/components/sections/hero-section";
import { MainNav } from "@/components/layout/main-nav";
import { QuickLinksSection } from "@/components/sections/quick-links-section";
import { AboutSection } from "@/components/sections/about-section";
import { NewsSection } from "@/components/sections/news-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { YouTubeGallerySection } from "@/components/sections/youtube-gallery-section";
import { FeaturedServicesSection } from "@/components/sections/featured-services-section";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Top Bar removed as per request */}
      <MainNav />
      <HeroSection />

      <AboutSection />

      {/* "Layanan Medis Terpadu" - Slider Style */}
      <FeaturedServicesSection />

      <QuickLinksSection />

      {/* Removed MainServicesSection & DevelopmentServicesSection as requested ("section satunya hapus") */}

      <NewsSection />
      <TestimonialsSection />
      <YouTubeGallerySection />
      <Footer />
    </main>
  );
}
