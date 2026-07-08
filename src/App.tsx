import SiteHeader from "./components/SiteHeader";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import ServicesSection from "./components/ServicesSection";
import OfferSection from "./components/OfferSection";
import PricingSection from "./components/PricingSection";
import PortfolioSection from "./components/PortfolioSection";
import ProcessSection from "./components/ProcessSection";
import GuaranteesSection from "./components/GuaranteesSection";
import ClientChecklist from "./components/ClientChecklist";
import FaqSection from "./components/FaqSection";
import ContactSection from "./components/ContactSection";
import SiteFooter from "./components/SiteFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-kb-navy overflow-x-hidden">
      <SiteHeader />
      <main>
        <HeroSection />
        <ProblemSection />
        <ServicesSection />
        <OfferSection />
        <PricingSection />
        <PortfolioSection />
        <ProcessSection />
        <GuaranteesSection />
        <ClientChecklist />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
