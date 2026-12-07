import React from 'react';
import { Map, Compass, Utensils, Gamepad2, Navigation } from 'lucide-react';
import { UITranslations } from '../data/translations';

interface HeaderProps {
  t: UITranslations;
  onJumpToSection: (sectionId: string) => void;
  onOpenGame: () => void;
  hidden?: boolean;
}

export function Header({ t, onJumpToSection, onOpenGame, hidden = false }: HeaderProps) {
  if (hidden) return null;

  return (
    <>
      <header className="sticky top-0 z-40 h-12 md:h-16 bg-[#FAF7F2]/95 border-b border-[#E5DDD0] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="font-display text-lg md:text-xl font-bold tracking-tight text-[#261C1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82555]"
          >
            {t.brandName}
          </a>

          {/* Zone 2: 4 single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#564843]" aria-label="Primary">
            <a
              href="#landmarks"
              className="hover:text-[#A82555] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navLandmarks}
            </a>
            <a
              href="#cuisine"
              className="hover:text-[#A82555] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navCuisine}
            </a>
            <a
              href="#transit"
              className="hover:text-[#A82555] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navTransit}
            </a>
            <a
              href="#map"
              className="hover:text-[#A82555] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navMap}
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenGame}
              className="px-4 py-2 text-xs md:text-sm font-semibold text-white bg-[#A82555] hover:bg-[#8E1E4A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82555]"
            >
              {t.navPlayGame}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom thumb-zone navigation bar (total sticky height h-12 + h-14 = 104px < 15% of 844px) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#FAF7F2]/95 border-t border-[#E5DDD0] backdrop-blur-sm grid grid-cols-5 items-center"
        aria-label="Mobile Navigation"
      >
        <button
          type="button"
          onClick={() => onJumpToSection('landmarks')}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#564843] hover:text-[#A82555]"
        >
          <Compass className="w-4 h-4" />
          <span className="text-[10px] font-medium mt-0.5 truncate max-w-[64px]">{t.navLandmarks}</span>
        </button>
        <button
          type="button"
          onClick={() => onJumpToSection('cuisine')}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#564843] hover:text-[#A82555]"
        >
          <Utensils className="w-4 h-4" />
          <span className="text-[10px] font-medium mt-0.5 truncate max-w-[64px]">{t.navCuisine}</span>
        </button>
        <button
          type="button"
          onClick={() => onJumpToSection('transit')}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#564843] hover:text-[#A82555]"
        >
          <Navigation className="w-4 h-4" />
          <span className="text-[10px] font-medium mt-0.5 truncate max-w-[64px]">{t.navTransit}</span>
        </button>
        <button
          type="button"
          onClick={() => onJumpToSection('map')}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#564843] hover:text-[#A82555]"
        >
          <Map className="w-4 h-4" />
          <span className="text-[10px] font-medium mt-0.5 truncate max-w-[64px]">{t.navMap}</span>
        </button>
        <button
          type="button"
          onClick={onOpenGame}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#A82555] font-semibold"
        >
          <Gamepad2 className="w-4 h-4" />
          <span className="text-[10px] font-semibold mt-0.5 truncate max-w-[64px]">{t.navPlayGame}</span>
        </button>
      </nav>
    </>
  );
}
