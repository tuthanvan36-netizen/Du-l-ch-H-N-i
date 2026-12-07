import React, { useMemo, useState } from 'react';
import { Bus, Car, Footprints, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ITINERARY_STEPS, LANDMARKS, TRANSIT_MODES, TRAVEL_TIPS } from '../data/hanoiData';
import { Language, UITranslations } from '../data/translations';
import { estimateTravelRoutes } from '../utils/mapMath';

interface TransitSectionProps {
  language: Language;
  t: UITranslations;
  onSelectLandmarkOnMap: (landmarkId: string) => void;
}

export function TransitSection({ language, t, onSelectLandmarkOnMap }: TransitSectionProps) {
  const [activeModeId, setActiveModeId] = useState(TRANSIT_MODES[0].id);
  const [fromId, setFromId] = useState(LANDMARKS[0].id);
  const [toId, setToId] = useState(LANDMARKS[1].id);

  const activeMode = TRANSIT_MODES.find((m) => m.id === activeModeId) ?? TRANSIT_MODES[0];

  const routeEstimate = useMemo(() => {
    const fromPt = LANDMARKS.find((l) => l.id === fromId) ?? LANDMARKS[0];
    const toPt = LANDMARKS.find((l) => l.id === toId) ?? LANDMARKS[1];
    return estimateTravelRoutes(fromPt, toPt);
  }, [fromId, toId]);

  const modeIcon = (id: string) => {
    if (id === 'metro-bus') return <Bus className="w-4 h-4 shrink-0" />;
    if (id === 'ev-ride') return <Car className="w-4 h-4 shrink-0" />;
    if (id === 'city-bus') return <Compass className="w-4 h-4 shrink-0" />;
    return <Footprints className="w-4 h-4 shrink-0" />;
  };

  return (
    <section id="transit" className="py-14 md:py-20 border-b border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-10">
          <h2
            className="font-display text-2xl md:text-4xl font-bold text-[#261C1A] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {t.transitTitle}
          </h2>
          <p className="mt-3 text-base text-[#564843] leading-relaxed">{t.transitSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Interactive Transit Modes + Live Route Estimator */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E5DDD0] p-5 md:p-6">
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#EFE7DB] rounded-xl mb-6"
                role="tablist"
                aria-label="Transit modes"
              >
                {TRANSIT_MODES.map((mode) => {
                  const active = mode.id === activeModeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveModeId(mode.id)}
                      className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#261C1A] shadow-sm'
                          : 'text-[#5C4E49] hover:text-[#261C1A]'
                      }`}
                    >
                      {modeIcon(mode.id)}
                      <span className="truncate">{mode.title[language].split('(')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>

              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-[#261C1A]">
                  {activeMode.title[language]}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs md:text-sm text-[#1F6E58] font-medium tabular-nums">
                  <span>{activeMode.fare[language]}</span>
                  <span aria-hidden="true" className="text-[#B8ADA0]">
                    ·
                  </span>
                  <span className="text-[#564843]">{activeMode.schedule[language]}</span>
                </div>
                <p className="mt-3 text-sm md:text-base text-[#564843] leading-relaxed">
                  {activeMode.description[language]}
                </p>
                <div className="mt-4 pt-4 border-t border-[#EFE7DB] text-xs md:text-sm text-[#3F322F]">
                  {activeMode.routeExamples[language]}
                </div>
              </div>
            </div>

            {/* Live Distance & Time Estimator */}
            <div className="bg-white rounded-2xl border border-[#E5DDD0] p-5 md:p-6">
              <h3 className="font-display text-lg md:text-xl font-bold text-[#261C1A] mb-4">
                {t.routeCalcTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="transit-from"
                    className="block text-xs font-medium text-[#6B5B55] mb-1.5"
                  >
                    {t.fromLabel}
                  </label>
                  <select
                    id="transit-from"
                    value={fromId}
                    onChange={(e) => setFromId(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#D9CEBF] bg-[#FAF7F2] text-sm text-[#261C1A]"
                  >
                    {LANDMARKS.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name[language]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="transit-to"
                    className="block text-xs font-medium text-[#6B5B55] mb-1.5"
                  >
                    {t.toLabel}
                  </label>
                  <select
                    id="transit-to"
                    value={toId}
                    onChange={(e) => setToId(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#D9CEBF] bg-[#FAF7F2] text-sm text-[#261C1A]"
                  >
                    {LANDMARKS.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name[language]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[#EFE7DB] grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <div className="text-xs text-[#6B5B55]">{t.distanceLabel}</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-[#261C1A] tabular-nums">
                    {routeEstimate.distanceKm} km
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#6B5B55]">{t.evTimeLabel}</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-[#1F6E58] tabular-nums">
                    {routeEstimate.evMinutes} min
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#6B5B55]">{t.busTimeLabel}</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-[#261C1A] tabular-nums">
                    {routeEstimate.busMinutes} min
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#6B5B55]">{t.walkTimeLabel}</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-[#A82555] tabular-nums">
                    {routeEstimate.walkMinutes} min
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Day Itinerary Timeline + Practical Tips (inspired by Reference Image 2) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E5DDD0] p-5 md:p-6">
              <h3 className="font-display text-lg md:text-xl font-bold text-[#261C1A] mb-5">
                {t.itineraryTitle}
              </h3>

              <ol className="space-y-4">
                {ITINERARY_STEPS.map((step, index) => (
                  <li
                    key={step.time}
                    className={`flex gap-3.5 ${
                      index !== ITINERARY_STEPS.length - 1 ? 'pb-4 border-b border-[#F2ECE2]' : ''
                    }`}
                  >
                    <div className="font-mono text-xs font-semibold text-[#A82555] pt-0.5 w-11 shrink-0 tabular-nums">
                      {step.time}
                    </div>
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onSelectLandmarkOnMap(step.landmarkId)}
                        className="text-left text-sm font-semibold text-[#261C1A] hover:text-[#A82555] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>{step.title[language]}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      </button>
                      <p className="mt-1 text-xs md:text-sm text-[#564843] leading-relaxed">
                        {step.detail[language]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-[#F3EDE3] rounded-2xl border border-[#E2D8C8] p-5 md:p-6">
              <h3 className="font-display text-lg font-bold text-[#261C1A] mb-3.5">
                {t.tipsTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#423531]">
                {TRAVEL_TIPS[language].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1F6E58] mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="leading-snug">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
