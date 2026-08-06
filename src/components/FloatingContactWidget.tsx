import React from 'react';
import { Phone, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { FARM_INFO, REZK_FARM_LOGO_IMG } from '../data/livestockData';

export const FloatingContactWidget: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col sm:flex-row items-end sm:items-center gap-2.5 max-w-[95vw]">
      {/* Quick Direct Call Button */}
      <a
        href={`tel:${FARM_INFO.phoneNumbers[0]}`}
        className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold px-4 py-3 rounded-full shadow-2xl hover:scale-105 transition-all active:scale-95 border-2 border-amber-300 text-xs sm:text-sm"
        title="Call REKZ Farm Directly"
      >
        <Phone className="w-4 h-4 text-stone-950 animate-bounce" />
        <span className="font-sans">Call Us Directly: <strong className="underline">{FARM_INFO.phoneNumbers[0]}</strong></span>
      </a>

      {/* WhatsApp Inquiry Button */}
      <a
        href={FARM_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-emerald-400 text-white font-extrabold px-4 py-3 rounded-full shadow-2xl hover:scale-105 transition-all active:scale-95 border-2 border-emerald-300 text-xs sm:text-sm"
        title="Inquire via WhatsApp"
      >
        <div className="w-5 h-5 rounded-full bg-white text-emerald-600 flex items-center justify-center font-bold text-xs">
          💬
        </div>
        <span>Inquire via WhatsApp</span>
        <span className="bg-emerald-800 text-emerald-200 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
          REKZ FARM
        </span>
      </a>
    </div>
  );
};
