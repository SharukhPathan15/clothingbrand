import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import MarqueeSection from "@/components/sections/MarqueeSection";
import AboutSection from "@/components/sections/AboutSection";
import CollectionSection from "@/components/sections/CollectionSection";
import StatsSection from "@/components/sections/StatsSection";
import LookbookSection from "@/components/sections/LookbookSection";
import ComingSoonSection from "@/components/sections/ComingSoonSection";
import NewsletterSection from "@/components/sections/NewsletterSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <CollectionSection />
      <StatsSection />
      <LookbookSection />
      <ComingSoonSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
