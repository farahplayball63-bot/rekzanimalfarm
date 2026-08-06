import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FARM_SERVICES } from '../data/livestockData';
import { FarmService } from '../types';
import { TrendingUp, Dna, ShieldCheck, BookOpen, Trees, Check, ArrowRight, Calendar, Phone } from 'lucide-react';

interface FarmServicesProps {
  onBookConsultation: (service: FarmService) => void;
}

export const FarmServices: React.FC<FarmServicesProps> = ({ onBookConsultation }) => {
  const [selectedService, setSelectedService] = useState<FarmService | null>(null);

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-amber-400" />;
      case 'Dna': return <Dna className="w-6 h-6 text-emerald-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-amber-400" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-emerald-400" />;
      case 'Trees': return <Trees className="w-6 h-6 text-emerald-400" />;
      default: return <TrendingUp className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="services" className="py-16 bg-white/60 text-stone-900 border-b border-emerald-900/10 backdrop-blur-md relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-900/10 text-emerald-800 border border-emerald-800/30 px-4 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
            <span className="font-bold text-amber-700">REKZ FARM</span>
            <span className="text-amber-500/50">•</span>
            <span>🌾 Farm Management & Services</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#043323] tracking-tight">
            Comprehensive Agriculture & Fattening Solutions
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-medium">
            Beyond livestock sales, Rekz Farm provides professional animal fattening boarding, breeding genetics, halal slaughtering, and agroforestry consulting across Ghana.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FARM_SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
              className="bg-white rounded-2xl border-2 border-emerald-900/15 p-6 flex flex-col justify-between shadow-xl hover:border-amber-500 transition-all group"
            >
              <div className="space-y-4">
                {/* Icon Header */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-emerald-900/10 border border-emerald-900/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {renderIcon(service.iconName)}
                  </div>
                  <span className="text-xs text-stone-600 font-bold bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-200">
                    Shai Osudoku Unit
                  </span>
                </div>

                <h3 className="font-serif text-xl font-extrabold text-stone-900 group-hover:text-emerald-700 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium">
                  {service.shortDesc}
                </p>

                {/* Benefits List */}
                <div className="space-y-2 pt-2 border-t border-stone-200">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-stone-700">
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <button
                  onClick={() => {
                    setSelectedService(service);
                    onBookConsultation(service);
                  }}
                  className="w-full bg-[#022116] hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow"
                >
                  <span>Request Service Info</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Fattening Center Highlight Box */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mt-16 bg-gradient-to-r from-emerald-950 via-stone-900 to-amber-950 rounded-2xl p-6 sm:p-8 border border-amber-600/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <span className="bg-amber-500 text-stone-950 text-xs font-bold px-3 py-1 rounded-full uppercase">
              Specialized Service
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-100">
              Have Lean Sheep or Cattle? Board Them at Our Fattening Unit!
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Bring your animals to REKZ Farm in Mangochonya Agomeda. Our veterinary team will handle vaccination, parasite treatment, and feed them organic high-protein forage for 60 to 90 days before festive seasons or slaughter.
            </p>
          </div>

          <button
            onClick={() => onBookConsultation(FARM_SERVICES[0])}
            className="shrink-0 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Fattening Space</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
};
