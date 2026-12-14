import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { CombosSection } from "@/components/sections/CombosSection";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionWave } from "@/components/ui/SectionWave";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <BenefitsSection />
      <SectionWave className="bg-white text-slate-50" />
      <CatalogSection />
      <CombosSection />
      <ServiceAreaSection />
      <ContactSection />
      <FinalCta />
    </>
  );
}
