import { useCallback, useState } from 'react';
import { AmenitiesSection } from './components/AmenitiesSection';
import { ConfigurationsSection } from './components/ConfigurationsSection';
import { ConnectivityContactSection } from './components/ConnectivityContactSection';
import { CursorFollower } from './components/CursorFollower';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OverviewSection } from './components/OverviewSection';
import { StatsBar } from './components/StatsBar';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [selectedConfig, setSelectedConfig] = useState<string>('');

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleScheduleVisit = useCallback(() => {
    scrollToSection('contact');
  }, [scrollToSection]);

  const handleExploreProject = useCallback(() => {
    scrollToSection('overview');
  }, [scrollToSection]);

  const handleEnquireConfig = useCallback(
    (configName: string) => {
      setSelectedConfig(configName);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#142133]">
      <CursorFollower />
      <Header onScheduleVisit={handleScheduleVisit} />

      <main>
        <HeroSection
          onScheduleVisit={handleScheduleVisit}
          onExploreProject={handleExploreProject}
        />
        <StatsBar />
        <OverviewSection onRequestPriceSheet={handleEnquireConfig} />
        <ConfigurationsSection onEnquireConfig={handleEnquireConfig} />
        <AmenitiesSection />
        <GallerySection />
        <FaqSection onScheduleVisit={handleScheduleVisit} />
        <ConnectivityContactSection selectedConfig={selectedConfig} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
