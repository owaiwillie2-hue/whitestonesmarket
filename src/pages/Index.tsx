import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { InvestmentOptionsSection } from "@/components/sections/InvestmentOptionsSection";
import { InvestmentPlansSection } from "@/components/sections/InvestmentPlansSection";
import { HowToJoinSection } from "@/components/sections/HowToJoinSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PartnerLogos } from "@/components/PartnerLogos";
import { AnimatedStatistics } from "@/components/AnimatedStatistics";
import { CryptoMarketTicker } from "@/components/CryptoMarketTicker";
import { FloatingNotifications } from "@/components/FloatingNotifications";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FloatingNotifications />
        <AboutSection />
        <AnimatedStatistics />
        <PartnerLogos />
        <CryptoMarketTicker />
        <InvestmentOptionsSection />
        <InvestmentPlansSection />
        <HowToJoinSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
