import Navbar from "@/components/Navbar";
import HeroUpgraded from "@/components/HeroUpgraded";
import AboutUpgraded from "@/components/AboutUpgraded";
import SkillsUpgraded from "@/components/SkillsUpgraded";
import PortfolioUpgraded from "@/components/PortfolioUpgraded";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CinematicPreloader from "@/components/CinematicPreloader";

export default function Home() {
  return (
    <main className="min-h-screen bg-primary">
      <CinematicPreloader />
      <Navbar />
      <HeroUpgraded />
      <AboutUpgraded />
      <SkillsUpgraded />
      <PortfolioUpgraded />
      <Contact />
      <Footer />
    </main>
  );
}
