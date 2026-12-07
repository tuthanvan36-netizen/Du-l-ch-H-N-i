import React, { useState } from 'react';
import { Clock, Ticket, MapPin, Gamepad2, X } from 'lucide-react';
import { LANDMARKS, LandmarkCategory, LandmarkItem } from '../data/hanoiData';
import { Language, UITranslations } from '../data/translations';
import { LandmarkMotifSvg } from './IllustratedMotifs';

interface LandmarksSectionProps {
  language: Language;
  t: UITranslations;
  onLocateOnMap: (landmarkId: string) => void;
  onVisitInGame: (landmarkId: string) => void;
}

export function LandmarksSection({
  language,
  t,
  onLocateOnMap,
  onVisitInGame,
}: LandmarksSectionProps) {
  const [filter, setFilter] = useState<'all' | LandmarkCategory>('all');
  const [selected, setSelected] = useState<LandmarkItem | null>(null);

  const visibleLandmarks =
    filter === 'all' ? LANDMARKS : LANDMARKS.filter((item) => item.category === filter);

  const filterTabs: { id: 'all' | LandmarkCategory; label: string }[] = [
    { id: 'all', label: t.filterAll },
    { id: 'heritage', label: t.filterHeritage },
    { id: 'spiritual', label: t.filterSpiritual },
    { id: 'oldQuarter', label: t.filterOldQuarter },
  ];

  return (
    <section id="landmarks" className="py-14 md:py-20 border-b border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2
              className="font-display text-2xl md:text-4xl font-bold text-[#261C1A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.landmarksTitle}
            </h2>
            <p className="mt-3 text-base text-[#564843] leading-relaxed">{t.landmarksSubtitle}</p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE7DB] rounded-lg self-start"
            role="group"
            aria-label="Landmark categories"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 min-h-[40px] text-xs md:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#261C1A] shadow-sm'
                      : 'text-[#5C4E49] hover:text-[#261C1A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric bento-style editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleLandmarks.map((item, idx) => {
            const isFeatured = idx === 0 && filter === 'all';
            return (
              <article
                key={item.id}
                className={`bg-white rounded-2xl border border-[#E5DDD0] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className={`relative overflow-hidden bg-[#EFE7DB] ${isFeatured ? 'h-64 md:h-72' : 'h-52'}`}>
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name[language]}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover scale-[1.06]"
                      />
                    ) : (
                      <LandmarkMotifSvg motif={item.svgMotif} className="w-full h-full object-cover" />
                    )}
                  </div>

                  <div className="p-6">
                    {/* Unboxed typographic metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5B55] mb-2">
                      <span>{item.district[language]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.hours[language]}</span>
                    </div>

                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#261C1A] leading-snug">
                      {item.name[language]}
                    </h3>

                    <p className="mt-2.5 text-sm md:text-base text-[#564843] leading-relaxed">
                      {item.summary[language]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#F0E9DE] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#1F6E58] tabular-nums">
                    {item.ticket[language]}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onLocateOnMap(item.id)}
                      className="px-3 py-2 min-h-[40px] text-xs font-medium text-[#564843] hover:text-[#261C1A] bg-[#F5EFE6] hover:bg-[#EAE1D3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.locateOnMap}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#261C1A] hover:bg-[#3F312E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.viewDetails}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Detail Dialog */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#261C1A]/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="landmark-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#FAF7F2] rounded-2xl border border-[#DFD4C5] max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-[#EFE7DB]">
              {selected.image ? (
                <img
                  src={selected.image}
                  alt={selected.name[language]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <LandmarkMotifSvg motif={selected.svgMotif} className="w-full h-full" />
              )}
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t.closeModal}
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-white/95 text-[#261C1A] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className="text-xs text-[#6B5B55] mb-1.5">{selected.district[language]}</div>
              <h3
                id="landmark-modal-title"
                className="font-display text-2xl md:text-3xl font-bold text-[#261C1A]"
              >
                {selected.name[language]}
              </h3>

              <p className="mt-4 text-sm md:text-base text-[#423531] leading-relaxed">
                {selected.history[language]}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#E5DDD0] text-sm">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#A82555] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#6B5B55]">{t.openHoursLabel}</div>
                    <div className="font-medium text-[#261C1A]">{selected.hours[language]}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Ticket className="w-4 h-4 text-[#1F6E58] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#6B5B55]">{t.ticketLabel}</div>
                    <div className="font-medium text-[#261C1A] tabular-nums">
                      {selected.ticket[language]}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-sm text-[#564843] leading-relaxed">
                <span className="font-semibold text-[#261C1A]">{t.navTransit}: </span>
                {selected.transitTip[language]}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = selected.id;
                    setSelected(null);
                    onLocateOnMap(id);
                  }}
                  className="px-4 py-2.5 min-h-[44px] bg-[#EFE7DB] hover:bg-[#E2D6C5] text-[#261C1A] text-sm font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{t.locateOnMap}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = selected.id;
                    setSelected(null);
                    onVisitInGame(id);
                  }}
                  className="px-4 py-2.5 min-h-[44px] bg-[#A82555] hover:bg-[#8E1E4A] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.visitInGame}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
