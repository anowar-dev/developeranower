
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import About from './components/About';
import PortfolioSection from "./components/PortfolioSection";
import ExperienceSection from "./components/ExperienceSection";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import SkillsSection from "./components/SkillsSection";

export default function Home() {
  return (
    <main className="font-sans min-h-screen">
      <Header />
      <div>
        <HeroSection />
      </div>
      <div className="bg-gray-900 py-6 md:py-12 xl:py-16">
        <div className="container">
          <About />
        </div>
      </div>
      <div className="bg-[#050816] py-6 md:py-12 xl:py-16">
        <div className="container">
          <SkillsSection />
        </div>
      </div>
      <div className="bg-gray-900 py-6 md:py-12 xl:py-16">
        <div className="container">
          <PortfolioSection />
        </div>
      </div>
      <div className="bg-[#050816] py-6 md:py-12 xl:py-16">
        <div className="container">
          <ExperienceSection />
        </div>
      </div>
      <div className="bg-gray-900 py-6 md:py-12 xl:py-16">
        <div className="container">
          <ServicesSection />
        </div>
      </div>
      <div className="bg-[#050816] py-6 md:py-12 xl:py-16">
        <div className="container">
          <ContactSection />
        </div>
      </div>
      <div className="bg-[#000032] border-t border-blue-950">
        <div className="container">
          <Footer />
        </div>
      </div>
    </main>
  );
}
