import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, Phone, Sparkles, MapPin, Award, Scale, Eye, X, ArrowUpRight } from 'lucide-react';
import { FARM_BANNER_IMG, FARM_INFO, REZK_FARM_LOGO_IMG, REKZ_FARM_CIRCULAR_LOGO_IMG } from '../data/livestockData';

interface HeroProps {
  onExploreClick: () => void;
  onServicesClick: () => void;
  onAiClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onServicesClick,
  onAiClick,
}) => {
  const [showLogoModal, setShowLogoModal] = useState(false);

  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center bg-[#021810]/95 backdrop-blur-sm overflow-hidden py-12 lg:py-20 border-b border-amber-500/20">
      
      {/* Background Banner with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={FARM_BANNER_IMG}
          alt="REKZ FARM Pasture"
          className="w-full h-full object-cover opacity-15 scale-105 transform filter contrast-120 brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#021810] via-[#021810]/80 to-[#021810]/60" />
      </div>

      {/* Prominent Centered Logo Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-20">
        <div className="w-[320px] sm:w-[520px] lg:w-[680px] h-[320px] sm:h-[520px] lg:h-[680px] rounded-full overflow-hidden filter drop-shadow-[0_0_120px_rgba(245,158,11,0.4)]">
          <img
            src={REKZ_FARM_CIRCULAR_LOGO_IMG}
            alt="REKZ FARM Background Emblem"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Hero Copy - Uncrowded, Floating & Modern (slightly wider to balance compact right panel) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Location & Certification Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide backdrop-blur-md shadow-xl">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>REKZ FARM • 150+ Acres in Shai Osudoku District, Ghana</span>
              </div>

              <div className="inline-flex items-center gap-2 bg-indigo-950/70 text-periwinkle border border-periwinkle px-3 py-1.5 rounded-full text-xs font-bold tracking-wide backdrop-blur-md shadow-xl">
                <ShieldCheck className="w-3.5 h-3.5 text-periwinkle-light" />
                <span>Vet Verified & PPR Dewormed</span>
              </div>
            </div>

            {/* Headline with REKZ FARM at top, and Motto "ALLAH IS THE GREATEST" only once right after */}
            <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                      <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-black text-sky-300 tracking-tight leading-none whitespace-nowrap">
                        REKZ FARM
                      </h1>
                    </div>

              <div className="text-stone-200 text-xl sm:text-3xl font-sans font-medium">
                Classic Livestock & Agriculture
              </div>
            </div>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-stone-300 max-w-2xl font-light leading-relaxed">
              Operating over <strong className="text-amber-400 font-semibold">150+ acres</strong> in Shai Osudoku District. Specializing in breeding & fattening high-yield local <strong className="text-emerald-300 font-semibold">White Fulani & Gudali Cattle</strong>, premium <strong className="text-emerald-300 font-semibold">Sahelian & Djallonke Rams</strong>, goats, and organic forage crops.
            </p>

            {/* Key Value Props Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-stone-900/80 backdrop-blur border border-stone-800 p-3.5 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-stone-400">Pasture-Fed</div>
                  <div className="text-xs font-bold text-stone-100">100% Organic Diet</div>
                </div>
              </div>

              <div className="bg-stone-900/80 backdrop-blur border border-stone-800 p-3.5 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-stone-400">Vet Inspected</div>
                  <div className="text-xs font-bold text-stone-100">Clean & PPR Dewormed</div>
                </div>
              </div>

              <div className="bg-stone-900/80 backdrop-blur border border-stone-800 p-3.5 rounded-2xl flex items-center gap-3 col-span-2 sm:col-span-1">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-stone-400">Fattening Pen</div>
                  <div className="text-xs font-bold text-stone-100">Eid & Festival Stock</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={onExploreClick}
                className="bg-gradient-to-r from-sky-500 via-sky-400 to-sky-500 hover:brightness-110 text-stone-950 font-extrabold px-5 py-3 rounded-2xl shadow-lg shadow-slate-950/20 transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-95 text-base border border-sky-300"
              >
                <span>Explore Livestock Catalog</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={onAiClick}
                className="bg-indigo-950/80 hover:bg-indigo-900 text-periwinkle border border-periwinkle px-5 py-3.5 rounded-2xl font-bold transition-all flex items-center gap-2 text-sm shadow-xl hover:scale-[1.02] active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-periwinkle-light" />
                <span>AI Farm Advisor</span>
              </button>

              <a
                href={FARM_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 font-bold px-5 py-3.5 rounded-2xl shadow-xl transition-all flex items-center gap-2 border border-emerald-500/40 text-sm"
              >
                <span>💬 WhatsApp Inquiry</span>
              </a>

              <button
                onClick={() => setShowLogoModal(true)}
                className="bg-stone-900/80 hover:bg-stone-800 text-stone-300 border border-stone-700 px-4 py-3.5 rounded-2xl font-bold transition-all flex items-center gap-2 text-xs sm:text-sm"
              >
                <Eye className="w-4 h-4 text-amber-400" />
                <span>View Logo Picture</span>
              </button>
            </div>

            {/* Contact Quick Strip */}
            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-stone-300">
              <a
                href={`tel:${FARM_INFO.phoneNumbers[0]}`}
                className="flex items-center gap-1.5 text-amber-300 font-bold bg-amber-950/60 px-3.5 py-2 rounded-xl border border-amber-500/30 hover:border-amber-400"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" /> Direct Line: {FARM_INFO.phoneNumbers[0]}
              </a>
              <a
                href={FARM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-semibold bg-emerald-950/60 px-3.5 py-2 rounded-xl border border-emerald-500/30"
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Mangochonya Agomeda, Shai Osudoku
              </a>
            </div>

          </div>

          {/* Floating Logo Badge & Compact Quick Specs Card */}
          <div className="lg:col-span-4">
<div className="bg-gradient-to-b from-[#032419]/90 to-[#021810]/95 border border-sky-500/20 rounded-3xl p-4 shadow-lg backdrop-blur-lg space-y-4 relative overflow-hidden">
              
              {/* Card Header Emblem */}
              <div className="text-center space-y-3 pb-2 border-b border-stone-800">
                <div className="relative w-20 h-20 mx-auto rounded-full p-1 bg-gradient-to-tr from-blue-500 to-blue-400 shadow-lg">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#01140d]">
                    <img
                      src={REKZ_FARM_CIRCULAR_LOGO_IMG}
                      alt="REKZ FARM Logo Emblem"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-extrabold text-sky-300 whitespace-nowrap">
                    REKZ FARM
                  </h3>
                  <div className="text-xs text-stone-400 mt-1">
                    150+ Acres Pasture & Livestock Facility • Shai Osudoku, Ghana
                  </div>
                </div>
              </div>

              {/* Quick Farm Highlights (compact) */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-stone-950/80 p-2.5 rounded-2xl border border-stone-800 text-center space-y-0.5">
                  <div className="text-[11px] text-stone-400">Cattle Output</div>
                  <div className="text-blue-300 font-serif text-base font-bold">380 - 460 kg</div>
                  <div className="text-[10px] text-stone-400 font-medium">White Fulani & Gudali</div>
                </div>

                <div className="bg-stone-950/80 p-2.5 rounded-2xl border border-stone-800 text-center space-y-0.5">
                  <div className="text-[11px] text-stone-400">Rams & Goats</div>
                  <div className="text-blue-300 font-serif text-base font-bold">45 - 75 kg</div>
                  <div className="text-[10px] text-stone-400 font-medium">Sahelian & Djallonke</div>
                </div>
              </div>

              <div className="bg-stone-900/30 border border-sky-600/20 p-3 rounded-2xl space-y-2 text-xs">
                <div className="font-bold text-sky-300 flex items-center justify-between">
                  <span>Farm Services Overview</span>
                  <span className="text-sky-200 bg-slate-950/30 px-2 py-0.5 rounded text-[10px]">Active</span>
                </div>
                <p className="text-stone-300 leading-relaxed text-[11px]">
                  Fattening pens, veterinary inspection, Halal butchering, live farm pickups & door-step refrigerated transport across Greater Accra.
                </p>
              </div>

              <button
                onClick={onServicesClick}
                className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-stone-950 font-bold py-2.5 rounded-2xl border border-sky-400 transition-colors flex items-center justify-center gap-2 text-xs"
              >
                <span>View All Farm Services</span>
                <ArrowUpRight className="w-4 h-4 text-blue-200" />
              </button>

            </div>
          </div>

        </div>
      </div>

      {/* Official REKZ FARM Logo Picture Modal */}
      {showLogoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#021810] border-2 border-amber-500/60 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 relative text-center">
            <button
              onClick={() => setShowLogoModal(false)}
              className="absolute top-4 right-4 bg-stone-900/80 text-stone-300 hover:text-white p-2 rounded-full border border-stone-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 pt-2">
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/30 inline-block">
                ★ Official REKZ FARM Emblem ★
              </span>
              <h3 className="font-serif text-2xl font-extrabold text-blue-400 whitespace-nowrap">
                REKZ FARM
              </h3>
              <p className="text-xs text-stone-400 font-bold">
                150+ Acres Pasture • Mangochonya Agomeda
              </p>
            </div>

            <div className="relative aspect-square w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-amber-400 shadow-2xl bg-[#01140d]">
              <img
                src={REKZ_FARM_CIRCULAR_LOGO_IMG}
                alt="REKZ FARM Logo"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-xs font-serif font-bold text-blue-300 bg-blue-950/20 p-2.5 rounded-xl border border-blue-800/20 whitespace-nowrap">
              REKZ FARM • Shai Osudoku
            </div>

            <div className="flex gap-2 pt-1">
              <a
                href={REKZ_FARM_CIRCULAR_LOGO_IMG}
                download="REKZ_FARM_Logo.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-stone-950 font-extrabold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-xs"
              >
                📥 Download High-Res Logo
              </a>
              <button
                onClick={() => setShowLogoModal(false)}
                className="bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold px-4 py-3 rounded-xl transition-all border border-stone-700 text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
