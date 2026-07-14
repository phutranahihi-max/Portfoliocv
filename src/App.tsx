import { useActiveSection } from './hooks/useActiveSection';
import { PastelLavaBackground } from './components/PastelLavaBackground';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SummarySection } from './sections/SummarySection';

export default function App() {
  const { activeSection, scrollToSection } = useActiveSection();

  return (
    <>
      {/* Animated background */}
      <PastelLavaBackground />

      <div className="site-content">
        {/* Skip link */}
        <a href="#gioi-thieu" className="skip-link">
          Chuyển đến nội dung chính
        </a>

        {/* Navigation */}
        <Header
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        {/* Main content */}
        <main id="main-content">
          <HeroSection onNavigate={scrollToSection} />
          <ProjectsSection onNavigate={scrollToSection} />
          <SummarySection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
