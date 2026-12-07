import React from 'react';
import { MapPin } from 'lucide-react';
import { ASSETS, CUISINES } from '../data/hanoiData';
import { Language, UITranslations } from '../data/translations';
import { CuisinePlateSvg } from './IllustratedMotifs';

interface CuisineSectionProps {
  language: Language;
  t: UITranslations;
  onLocateFood: (foodId: string) => void;
}

export function CuisineSection({ language, t, onLocateFood }: CuisineSectionProps) {
  return (
    <section id="cuisine" className="py-14 md:py-20 bg-[#F3EDE3] border-b border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Top Editorial Spread matching Reference Image 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2
              className="font-display text-2xl md:text-4xl font-bold text-[#261C1A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.cuisineTitle}
            </h2>
            <p className="mt-4 text-base text-[#564843] leading-relaxed">{t.cuisineSubtitle}</p>
            <div className="mt-6 pt-5 border-t border-[#DED4C5] text-sm text-[#6B5B55]">
              {t.cuisineSpreadCaption}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-64 sm:h-80 lg:h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#DED4C5] bg-[#FAF7F2]">
              <img
                src={ASSETS.cuisineSpread}
                alt={t.cuisineSpreadCaption}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Circular Dish Vignettes Grid (styled like "Món ngon nên thử" in Reference Image 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CUISINES.map((dish) => (
            <article
              key={dish.id}
              className="bg-[#FAF7F2] rounded-2xl border border-[#E2D8C8] p-5 flex flex-col justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <CuisinePlateSvg motif={dish.svgMotif} className="w-20 h-20 sm:w-22 sm:h-22" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-[#6B5B55] mb-1">
                    <span>{dish.tasteNote[language]}</span>
                  </div>
                  <h3 className="font-display text-lg md:text-xl font-bold text-[#261C1A] leading-snug">
                    {dish.name[language]}
                  </h3>
                  <div className="mt-1 font-mono text-xs font-semibold text-[#1F6E58] tabular-nums">
                    {dish.priceRange}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#564843] leading-relaxed">
                {dish.description[language]}
              </p>

              <div className="mt-4 pt-3 border-t border-[#EAE2D6] flex items-center justify-between gap-3">
                <div className="text-xs text-[#6B5B55] truncate" title={dish.spots[language]}>
                  <span className="font-semibold text-[#3F322F]">{t.cuisineMustTry}: </span>
                  {dish.spots[language]}
                </div>
                <button
                  type="button"
                  onClick={() => onLocateFood(dish.id)}
                  aria-label={`${t.locateOnMap}: ${dish.name[language]}`}
                  className="min-h-[40px] min-w-[40px] px-2.5 rounded-lg bg-[#EFE7DB] hover:bg-[#E2D6C5] text-[#261C1A] inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-[#A82555]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
