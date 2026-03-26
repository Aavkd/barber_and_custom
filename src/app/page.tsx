import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import GalerieSection from "@/components/sections/GalerieSection";
import AvisSection from "@/components/sections/AvisSection";
import InfosSection from "@/components/sections/InfosSection";
import ContactSection from "@/components/sections/ContactSection";
import FaqSection from "@/components/sections/FaqSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <ServicesSection />
        <GalerieSection />
        <AvisSection />
        <InfosSection />
        <ContactSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
