import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { IdeaSection } from "@/components/idea-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { CitiesGridSection } from "@/components/cities-grid-section";
import { SuitcaseSection } from "@/components/suitcase-section";
import { ClosingSection } from "@/components/closing-section";
import { Footer } from "@/components/footer";
import { JourneyBackground } from "@/components/journey-background";

export default function Page() {
  return (
    // relative + min-h-screen so the absolute background covers the full page
    <div className="relative min-h-screen">
      <JourneyBackground />
      <Header />
      <main className="pt-16 relative z-10">
        <HeroSection />
        <section id="about">
          <AboutSection />
        </section>
        <IdeaSection />
        <HowItWorksSection />
        <section id="episodes">
          <CitiesGridSection />
        </section>
        <section id="collection">
          <SuitcaseSection />
        </section>
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
}
