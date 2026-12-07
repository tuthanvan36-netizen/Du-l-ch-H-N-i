import React, { useMemo, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, MapPin, Utensils, Bus, Gamepad2, Navigation } from 'lucide-react';
import { ASSETS, CUISINES, LANDMARKS, MAP_HUBS } from '../data/hanoiData';
import { Language, UITranslations } from '../data/translations';
import { clampZoom, estimateTravelRoutes } from '../utils/mapMath';

export type MapPinCategory = 'all' | 'landmarks' | 'food' | 'transit';

export interface UnifiedMapPin {
  id: string;
  kind: 'landmarks' | 'food' | 'transit';
  name: string;
  subtitle: string;
  detail: string;
  meta: string;
  mapX: number;
  mapY: number;
  lat: number;
  lng: number;
  landmarkId?: string;
}

interface DigitalMapSectionProps {
  language: Language;
  t: UITranslations;
  selectedPinId: string;
  onSelectPin: (pinId: string) => void;
  onVisitInGame: (landmarkId: string) => void;
}

export function DigitalMapSection({
  language,
  t,
  selectedPinId,
  onSelectPin,
  onVisitInGame,
}: DigitalMapSectionProps) {
  const [filter, setFilter] = useState<MapPinCategory>('all');
  const [zoom, setZoom] = useState(1);

  const allPins = useMemo<UnifiedMapPin[]>(() => {
    const landmarkPins: UnifiedMapPin[] = LANDMARKS.map((l) => ({
      id: l.id,
      kind: 'landmarks',
      name: l.name[language],
      subtitle: l.district[language],
      detail: l.transitTip[language],
      meta: `${l.hours[language]} · ${l.ticket[language]}`,
      mapX: l.mapX,
      mapY: l.mapY,
      lat: l.lat,
      lng: l.lng,
      landmarkId: l.id,
    }));

    const foodPins: UnifiedMapPin[] = CUISINES.map((c) => ({
      id: c.id,
      kind: 'food',
      name: c.name[language],
      subtitle: c.spots[language],
      detail: c.description[language],
      meta: `${c.priceRange} · ${c.tasteNote[language]}`,
      mapX: c.mapX,
      mapY: c.mapY,
      lat: c.lat,
      lng: c.lng,
    }));

    const hubPins: UnifiedMapPin[] = MAP_HUBS.map((h) => ({
      id: h.id,
      kind: 'transit',
      name: h.name[language],
      subtitle: t.mapFilterTransit,
      detail: h.lines[language],
      meta: `${h.lat.toFixed(4)}°N, ${h.lng.toFixed(4)}°E`,
      mapX: h.mapX,
      mapY: h.mapY,
      lat: h.lat,
      lng: h.lng,
    }));

    return [...landmarkPins, ...foodPins, ...hubPins];
  }, [language, t.mapFilterTransit]);

  const visiblePins = useMemo(() => {
    if (filter === 'all') return allPins;
    return allPins.filter((p) => p.kind === filter);
  }, [allPins, filter]);

  const activePin = useMemo(
    () => allPins.find((p) => p.id === selectedPinId) ?? allPins[0],
    [allPins, selectedPinId]
  );

  const routeFromHoanKiem = useMemo(() => {
    const center = LANDMARKS[0];
    return estimateTravelRoutes(center, { lat: activePin.lat, lng: activePin.lng });
  }, [activePin]);

  const filterButtons: { id: MapPinCategory; label: string }[] = [
    { id: 'all', label: t.mapFilterAll },
    { id: 'landmarks', label: t.mapFilterLandmarks },
    { id: 'food', label: t.mapFilterFood },
    { id: 'transit', label: t.mapFilterTransit },
  ];

  const pinColor = (kind: UnifiedMapPin['kind'], isSelected: boolean) => {
    if (isSelected) return 'bg-[#261C1A] text-white ring-4 ring-[#A82555]/30 scale-110';
    if (kind === 'landmarks') return 'bg-[#A82555] text-white hover:bg-[#8E1E4A]';
    if (kind === 'food') return 'bg-[#C2591B] text-white hover:bg-[#9A4312]';
    return 'bg-[#1F6E58] text-white hover:bg-[#175443]';
  };

  return (
    <section id="map" className="py-14 md:py-20 bg-[#F3EDE3] border-b border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2
              className="font-display text-2xl md:text-4xl font-bold text-[#261C1A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.mapTitle}
            </h2>
            <p className="mt-3 text-base text-[#564843] leading-relaxed">{t.mapSubtitle}</p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E5DDD0] rounded-lg self-start"
            role="group"
            aria-label="Map layer filter"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  aria-pressed={active}
                  className={`px-3 py-2 min-h-[40px] text-xs md:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-white text-[#261C1A] shadow-sm' : 'text-[#564843] hover:text-[#261C1A]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-8 bg-[#FAF7F2] rounded-2xl border border-[#DED4C5] overflow-hidden relative">
            {/* Map Zoom Controls */}
            <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-white/95 border border-[#DED4C5] rounded-xl p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setZoom((z) => clampZoom(z + 0.25))}
                aria-label={t.mapZoomIn}
                className="w-10 h-10 rounded-lg hover:bg-[#EFE7DB] flex items-center justify-center text-[#261C1A] cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => clampZoom(z - 0.25))}
                aria-label={t.mapZoomOut}
                className="w-10 h-10 rounded-lg hover:bg-[#EFE7DB] flex items-center justify-center text-[#261C1A] cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label={t.mapResetView}
                className="w-10 h-10 rounded-lg hover:bg-[#EFE7DB] flex items-center justify-center text-[#261C1A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-auto max-h-[540px] relative">
              <div
                className="relative w-full aspect-16/9 min-w-[600px] transition-transform duration-200 origin-center"
                style={{ transform: `scale(${zoom})` }}
              >
                <img
                  src={ASSETS.mapCartography}
                  alt={t.mapTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none"
                />

                {/* Dashed Cultural Loop Route SVG Overlay (matching Reference Image 2 road guide) */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M 54 57 Q 53 49 52 41 Q 63 34 73 31 M 52 41 Q 41 31 34 25 Q 24 44 19 64 Q 28 76 38 82 Q 48 72 54 57"
                    fill="none"
                    stroke="#A82555"
                    strokeWidth="0.55"
                    strokeDasharray="1.4 1.2"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                </svg>

                {/* Interactive Map Pins */}
                {visiblePins.map((pin) => {
                  const isSelected = pin.id === activePin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => onSelectPin(pin.id)}
                      aria-label={pin.name}
                      aria-pressed={isSelected}
                      style={{ left: `${pin.mapX}%`, top: `${pin.mapY}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261C1A] ${pinColor(
                        pin.kind,
                        isSelected
                      )}`}
                    >
                      {pin.kind === 'landmarks' && <MapPin className="w-4 h-4" />}
                      {pin.kind === 'food' && <Utensils className="w-4 h-4" />}
                      {pin.kind === 'transit' && <Bus className="w-4 h-4" />}
                    </button>
                  );
                })}

                {/* Active Pin Label */}
                <div
                  style={{ left: `${activePin.mapX}%`, top: `${Math.max(10, activePin.mapY - 8)}%` }}
                  className="absolute -translate-x-1/2 -translate-y-full z-20 pointer-events-none px-2.5 py-1 rounded-md bg-[#261C1A] text-white text-xs font-semibold whitespace-nowrap shadow-md"
                >
                  {activePin.name}
                </div>
              </div>
            </div>

            {/* Map Legend Footer */}
            <div className="px-4 py-3 bg-[#FAF7F2] border-t border-[#E5DDD0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#564843]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#A82555]" />
                  <span>{t.mapFilterLandmarks}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-[#C2591B]" />
                  <span>{t.mapFilterFood}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Bus className="w-3.5 h-3.5 text-[#1F6E58]" />
                  <span>{t.mapFilterTransit}</span>
                </span>
              </div>
              <span className="font-mono tabular-nums text-[#6B5B55]">
                {Math.round(zoom * 100)}%
              </span>
            </div>
          </div>

          {/* Side Detail Panel */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#DED4C5] p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs text-[#6B5B55] mb-1.5 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#A82555]" aria-hidden="true" />
                <span>{activePin.subtitle}</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#261C1A] leading-snug">
                {activePin.name}
              </h3>

              <div className="mt-2 text-xs font-medium text-[#1F6E58] tabular-nums">
                {activePin.meta}
              </div>

              <p className="mt-4 text-sm md:text-base text-[#564843] leading-relaxed">
                {activePin.detail}
              </p>

              {/* Route estimate from Hoan Kiem center */}
              <div className="mt-6 pt-5 border-t border-[#EFE7DB]">
                <div className="text-xs font-medium text-[#6B5B55] mb-3">
                  {t.fromLabel}: {LANDMARKS[0].name[language]}
                </div>
                <div className="grid grid-cols-3 gap-3 text-center bg-[#FAF7F2] rounded-xl p-3 border border-[#EAE2D6]">
                  <div>
                    <div className="text-[11px] text-[#6B5B55]">{t.distanceLabel}</div>
                    <div className="font-mono text-sm font-semibold text-[#261C1A] tabular-nums">
                      {routeFromHoanKiem.distanceKm} km
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#6B5B55]">{t.evTimeLabel}</div>
                    <div className="font-mono text-sm font-semibold text-[#1F6E58] tabular-nums">
                      {routeFromHoanKiem.evMinutes}m
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#6B5B55]">{t.walkTimeLabel}</div>
                    <div className="font-mono text-sm font-semibold text-[#A82555] tabular-nums">
                      {routeFromHoanKiem.walkMinutes}m
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#EFE7DB] space-y-2.5">
              {activePin.landmarkId && (
                <button
                  type="button"
                  onClick={() => onVisitInGame(activePin.landmarkId!)}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#A82555] hover:bg-[#8E1E4A] text-white text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.visitInGame}</span>
                </button>
              )}

              {/* Quick pin selector pills-free list for mobile ease */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {LANDMARKS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onSelectPin(l.id)}
                    className={`px-2.5 py-1.5 min-h-[36px] text-xs rounded-md transition-colors cursor-pointer ${
                      l.id === activePin.id
                        ? 'bg-[#261C1A] text-white font-semibold'
                        : 'bg-[#F3EDE3] text-[#564843] hover:bg-[#E5DDD0]'
                    }`}
                  >
                    {l.name[language].split('&')[0].split('–')[0].trim()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
