import React from 'react';
import { Globe, MapPin, Gamepad2 } from 'lucide-react';
import { ASSETS } from '../data/hanoiData';
import { LANGUAGE_OPTIONS, Language, UITranslations } from '../data/translations';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  t: UITranslations;
  onExploreMap: () => void;
  onStartGame: () => void;
}

export function HeroSection({
  language,
  onChangeLanguage,
  t,
  onExploreMap,
  onStartGame,
}: HeroSectionProps) {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-10 md:pt-10 md:pb-14">
        {/* Multilingual Bar above the fold */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#EAE2D6]">
          <div className="text-xs md:text-sm text-[#6B5B55] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#A82555]" aria-hidden="true" />
            <span>21.0285° N, 105.8542° E</span>
            <span aria-hidden="true">·</span>
            <span>Thăng Long – Hà Nội</span>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#EFE7DB] rounded-lg"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="w-3.5 h-3.5 text-[#6B5B55] ml-2 mr-1 shrink-0" aria-hidden="true" />
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = opt.code === language;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLanguage(opt.code)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#261C1A] shadow-sm'
                      : 'text-[#5C4E49] hover:text-[#261C1A]'
                  }`}
                >
                  <span className="hidden sm:inline">{opt.label}</span>
                  <span className="sm:hidden">{opt.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2-Column Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <h1
                className="font-display font-bold text-[#261C1A] tracking-tight leading-[1.12]"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)', textWrap: 'balance' }}
              >
                {t.heroTitle}
              </h1>
              <p className="mt-5 text-base md:text-lg text-[#564843] leading-relaxed max-w-xl">
                {t.heroSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExploreMap}
                  className="px-5 py-3 min-h-[44px] bg-[#A82555] hover:bg-[#8E1E4A] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82555]"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{t.heroPrimaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={onStartGame}
                  className="px-5 py-3 min-h-[44px] bg-[#EFE7DB] hover:bg-[#E4D9C8] text-[#261C1A] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261C1A]"
                >
                  <Gamepad2 className="w-4 h-4 text-[#A82555]" aria-hidden="true" />
                  <span>{t.heroSecondaryCta}</span>
                </button>
              </div>
            </div>

            {/* Mascot preview strip inspired by reference character sheet */}
            <div className="mt-8 pt-5 border-t border-[#EAE2D6] flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FFF3F7] border border-[#E5D3D9] shrink-0">
                <img
                  src={ASSETS.mascotGuide}
                  alt="Hà My"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="text-sm text-[#564843] italic leading-snug">{t.gameGuideQuote}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#DFD4C5] bg-[#EFE7DB]">
              <img
                src={ASSETS.heroPanorama}
                alt={t.heroTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#261C1A]/55 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white text-xs md:text-sm">
                <span className="font-medium">Hồ Hoàn Kiếm · Cầu Thê Húc · Phố Cổ 36 Phố Phường</span>
                <span className="font-mono tabular-nums opacity-90">1010 – 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Highlights Strip below the hero split */}
        <div className="mt-8 pt-6 border-t border-[#EAE2D6] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="font-mono text-2xl md:text-3xl font-semibold text-[#261C1A] tabular-nums">
              06
            </div>
            <div className="mt-1 text-sm text-[#5C4E49]">{t.statHeritageLabel}</div>
          </div>
          <div>
            <div className="font-mono text-2xl md:text-3xl font-semibold text-[#261C1A] tabular-nums">
              06
            </div>
            <div className="mt-1 text-sm text-[#5C4E49]">{t.statCuisineLabel}</div>
          </div>
          <div>
            <div className="font-mono text-2xl md:text-3xl font-semibold text-[#261C1A] tabular-nums">
              04
            </div>
            <div className="mt-1 text-sm text-[#5C4E49]">{t.statTransitLabel}</div>
          </div>
          <div>
            <div className="font-mono text-2xl md:text-3xl font-semibold text-[#A82555] tabular-nums">
              6/6
            </div>
            <div className="mt-1 text-sm text-[#5C4E49]">{t.statGameLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
