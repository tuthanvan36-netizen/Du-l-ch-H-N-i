import React, { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LandmarksSection } from './components/LandmarksSection';
import { CuisineSection } from './components/CuisineSection';
import { TransitSection } from './components/TransitSection';
import { DigitalMapSection } from './components/DigitalMapSection';
import { MiniGameSection } from './components/MiniGameSection';
import { LANDMARKS } from './data/hanoiData';
import { Language, TRANSLATIONS } from './data/translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('vi');
  const [selectedMapPinId, setSelectedMapPinId] = useState<string>(LANDMARKS[0].id);
  const [requestedGameLandmark, setRequestedGameLandmark] = useState<string | null>(null);
  const [isGameFullscreen, setIsGameFullscreen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('autostart') === '1';
    }
    return false;
  });

  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const scrollToSection = useCallback((sectionId: string) => {
    setIsGameFullscreen(false);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'auto' });
    }, 20);
  }, []);

  const handleLocateOnMap = useCallback(
    (pinId: string) => {
      setSelectedMapPinId(pinId);
      scrollToSection('map');
    },
    [scrollToSection]
  );

  const handleVisitInGame = useCallback(
    (landmarkId: string) => {
      setRequestedGameLandmark(landmarkId);
      scrollToSection('game');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#261C1A] pb-16 md:pb-0">
      <Header
        t={t}
        onJumpToSection={scrollToSection}
        onOpenGame={() => scrollToSection('game')}
        hidden={isGameFullscreen}
      />

      <main>
        <HeroSection
          language={language}
          onChangeLanguage={setLanguage}
          t={t}
          onExploreMap={() => scrollToSection('map')}
          onStartGame={() => scrollToSection('game')}
        />

        <LandmarksSection
          language={language}
          t={t}
          onLocateOnMap={handleLocateOnMap}
          onVisitInGame={handleVisitInGame}
        />

        <CuisineSection
          language={language}
          t={t}
          onLocateFood={handleLocateOnMap}
        />

        <TransitSection
          language={language}
          t={t}
          onSelectLandmarkOnMap={handleLocateOnMap}
        />

        <DigitalMapSection
          language={language}
          t={t}
          selectedPinId={selectedMapPinId}
          onSelectPin={setSelectedMapPinId}
          onVisitInGame={handleVisitInGame}
        />

        <MiniGameSection
          language={language}
          t={t}
          requestedLandmarkId={requestedGameLandmark}
          onConsumeRequestedLandmark={() => setRequestedGameLandmark(null)}
          isFullscreen={isGameFullscreen}
          onToggleFullscreen={setIsGameFullscreen}
          autostart={autostart}
        />
      </main>

      {!isGameFullscreen && (
        <footer className="bg-[#EFE7DB] border-t border-[#DFD4C5] py-8">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-[#564843]">
            <span className="font-display font-bold text-base text-[#261C1A]">{t.brandName}</span>
            <span>{t.footerNote}</span>
          </div>
        </footer>
      )}
    </div>
  );
}
