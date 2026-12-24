import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { FeaturedProductsSection } from "@/components/sections/featured-products-section";
import { getCatalogServer } from "@/services/catalog.service";

export default async function HomePage() {
  const featured = await getCatalogServer(new URLSearchParams({ page: "1", sort: "newest" }));
  return (
    <main id="main-content" className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <FeaturedProductsSection products={featured?.items.slice(0, 3) ?? []} failed={!featured} />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
