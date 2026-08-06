import React, { useState } from 'react';
import { FARM_INFO, REZK_FARM_LOGO_IMG } from '../data/livestockData';
import { Phone, Mail, MapPin, Award, Sprout, Send, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [emailSubbed, setEmailSubbed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setEmailSubbed(true);
    setTimeout(() => {
      setEmailSubbed(false);
      setEmailInput('');
    }, 5000);
  };

  return (
    <footer className="bg-[#021810] text-stone-300 border-t border-amber-600/40 pt-16 pb-12 relative overflow-hidden">
      {/* Subtle Logo background watermark in footer */}
      <div className="absolute right-[-2%] bottom-[-8%] opacity-20 pointer-events-none w-96 h-96">
        <img
          src={REZK_FARM_LOGO_IMG}
          alt="REKZ Farm Logo Background"
          className="w-full h-full object-contain filter drop-shadow-[0_0_30px_rgba(245,158,11,0.2)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                {/* Circular SVG text gently wrapped around the logo emblem */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                  <path
                    id="footerLogoCircle"
                    d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                    fill="none"
                  />
                  <text className="text-[7.5px] font-extrabold uppercase fill-amber-300 tracking-[0.22em]">
                    <textPath href="#footerLogoCircle" startOffset="25%" textAnchor="middle">
                      ★ REKZ FARM ★
                    </textPath>
                  </text>
                </svg>

                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-amber-400 shadow-lg bg-[#01140d]">
                  <img
                    src={REZK_FARM_LOGO_IMG}
                    alt="REKZ FARM Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <div className="font-serif text-2xl font-black text-amber-100 tracking-tight flex items-center gap-2">
                  <span>REKZ <span className="text-amber-400">FARM</span></span>
                  <span className="text-xs font-bold text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/40 uppercase whitespace-nowrap">
                    SHAI OSUDOKU
                  </span>
                </div>
                <div className="text-xs text-sky-200 font-bold tracking-wider mt-1 flex items-center gap-1.5 whitespace-nowrap">
                  <span className="text-sky-200">Shai Osudoku District</span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 max-w-sm leading-relaxed font-light">
              Spanning 150+ acres in Mangochonya Agomeda, Shai Osudoku District, Greater Accra Region, Ghana. Dedicated to sustainable small ruminant breeding, local cattle fattening, climate-smart crop cultivation, and agricultural development.
            </p>

            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Shai Osudoku District • Registered Sustainable Farm</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-stone-100 uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('cows')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <span>🐂 Cattle & White Fulani Cows</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('sheep')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <span>🐑 Sahelian & Djallonke Sheep</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <span>🌾 Fattening & Farm Services</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('location')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <span>📍 REKZ Farm Location & Map</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ai-advisor')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <span>🤖 AI Farm Advisor</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold text-stone-100 uppercase tracking-wider">
              Contact & Direct Inquiries
            </h4>
            
            <div className="space-y-2.5 text-xs text-stone-300">
              <a
                href={FARM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-amber-300 transition-colors"
              >
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="underline font-medium">Visit REKZ Farm Location in Shai Osudoku District (Mangochonya Agomeda, Greater Accra Region)</span>
              </a>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={FARM_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg font-bold text-xs inline-flex items-center gap-1.5 shadow"
                >
                  <span>💬 Inquire via WhatsApp</span>
                </a>

                <a
                  href={`tel:${FARM_INFO.phoneNumbers[0]}`}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 px-3 py-1.5 rounded-lg font-extrabold text-xs inline-flex items-center gap-1.5 shadow"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call: {FARM_INFO.phoneNumbers[0]}</span>
                </a>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{FARM_INFO.emails.general}</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-stone-200 mb-1.5">
                Stay Updated on Rezk Farm Fattening Batches & Livestock Prices
              </div>
              {emailSubbed ? (
                <div className="text-xs text-emerald-400 flex items-center gap-1 bg-emerald-950/60 p-2 rounded-lg border border-emerald-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed to Rezk Farm updates!
                </div>
              ) : (
                <form onSubmit={handleSub} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500 w-full"
                  />
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-3 py-2 rounded-xl text-xs transition-all shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

        {/* ALLAH NE BABA Centered Requirement */}
        <div className="border-t border-amber-500/30 pt-6 pb-2 text-center">
          <div className="font-serif text-xl sm:text-2xl font-black text-amber-400 tracking-[0.2em] uppercase inline-block bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 px-8 py-2 rounded-full border border-amber-500/40 shadow-lg">
            ALLAH NE BABA
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-stone-800/80 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
          <div>
            © {new Date().getFullYear()} REKZ FARM. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Shai Osudoku District, Ghana</span>
            <span>•</span>
            <span>Sustainable Agriculture</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
