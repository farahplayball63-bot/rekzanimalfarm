import React from 'react';
import { motion } from 'motion/react';
import { REKZ_FARM_TEAM_FULL_IMG, REKZ_FARM_FIELD_MANAGER_IMG, FARM_INFO } from '../data/livestockData';
import { ShieldCheck, Phone, Users, MapPin, Award, CheckCircle2, HeartHandshake, Eye } from 'lucide-react';

const ALJ_IMAGE = new URL('../../image/ALJ.jpg', import.meta.url).href;
const AMADU_IMAGE = new URL('../../image/amadu.jpg', import.meta.url).href;
const JK_IMAGE = new URL('../../image/jk.jpg', import.meta.url).href;
const SUP_IMAGE = new URL('../../image/sup.jpg', import.meta.url).href;
const COW_IMAGE = new URL('../../image/cow.jpg', import.meta.url).href;

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-16 bg-gradient-to-b from-[#021810] via-[#032419] to-[#021810] text-stone-100 border-t border-b border-amber-600/30 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/10 rounded-full filter blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-sky-500/8 text-sky-200 border border-sky-500/20 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            <Users className="w-3.5 h-3.5 text-sky-300" />
            <span>REKZ FARM LEADERSHIP & FIELD TEAM</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-100 tracking-tight">
            Meet the Team In Charge of <span className="text-amber-400">REKZ Farm</span>
          </h2>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
            Under the active direction of the <strong className="text-amber-300 font-semibold">REKZ Farm Leadership Team</strong>, our managers oversee 150+ acres of pasture, animal breeding, fattening, and customer service in Shai Osudoku District.
          </p>
        </motion.div>

        {/* Dual Image Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Full Leadership Team */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="bg-[#01140d]/90 rounded-3xl p-5 sm:p-6 border border-amber-600/40 shadow-2xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500/50 shadow-xl group">
                <img
                  src={ALJ_IMAGE}
                  alt="ALJ Senior Farm Director"
                  className="w-full h-[280px] sm:h-[340px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent flex flex-col justify-end p-4 sm:p-5">
                  <div className="inline-flex items-center gap-1.5 bg-amber-500 text-stone-950 text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider self-start mb-2 shadow-md">
                    <Award className="w-3.5 h-3.5" />
                    <span>Team In Charge of the Farm</span>
                  </div>
                  <h3 className="text-xl font-serif font-extrabold text-amber-100">
                    Executive Leadership Team
                  </h3>
                  <p className="text-xs text-emerald-300 font-medium mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Farm Estate Headquarters, Shai Osudoku District</span>
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-stone-300">
                <p className="leading-relaxed">
                  Our core leadership team coordinates client visits, livestock orders, pricing, and overall farm strategy to ensure high customer satisfaction and top-tier livestock standard.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[110px_minmax(0,1fr)] gap-4 items-center">
                <div className="rounded-3xl overflow-hidden border border-blue-500/20 shadow-lg">
                  <img
                    src={REKZ_FARM_TEAM_FULL_IMG}
                    alt="REKZ Farm Leadership Team In Charge"
                    className="w-full h-28 object-cover"
                  />
                </div>
                <div className="space-y-2 text-stone-300 text-sm leading-relaxed">
                  <p className="font-bold text-blue-200">ALJ — Senior Farm Director</p>
                  <p>
                    ALJ helps coordinate livestock supply, buyer relations, and pasture-to-market operations across REKZ Farm with trusted field crews.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between text-xs text-amber-300 font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Executive & Customer Support
              </span>
              <span className="text-stone-400">Shai Osudoku, Ghana</span>
            </div>
          </motion.div>

          {/* Card 2: Field Inspection & Pasture Supervision */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            className="bg-[#01140d]/90 rounded-3xl p-5 sm:p-6 border border-emerald-600/40 shadow-2xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/50 shadow-xl group">
                <img
                  src={REKZ_FARM_FIELD_MANAGER_IMG}
                  alt="REKZ Farm Field Inspection & Livestock Operations"
                  className="w-full h-[280px] sm:h-[340px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent flex flex-col justify-end p-4 sm:p-5">
                  <div className="inline-flex items-center gap-1.5 bg-emerald-500 text-stone-950 text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider self-start mb-2 shadow-md">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Pasture & Field Operations</span>
                  </div>
                  <h3 className="text-xl font-serif font-extrabold text-amber-100">
                    Field Inspection & Pasture Management
                  </h3>
                  <p className="text-xs text-emerald-300 font-medium mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Mangochonya Agomeda 150-Acre Pastures</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-3xl overflow-hidden border border-blue-500/20 shadow-lg">
                  <img
                    src={AMADU_IMAGE}
                    alt="Amadu overseeing pasture operations"
                    className="w-full h-28 object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden border border-blue-500/20 shadow-lg">
                  <img
                    src={JK_IMAGE}
                    alt="JK assisting pasture monitoring"
                    className="w-full h-28 object-cover"
                  />
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-stone-300">
                <p className="leading-relaxed">
                  Direct hands-on supervision in the field ensures our cattle, sheep, and rams feed on rich leguminous forage, maintain excellent body weight, and receive daily veterinary checks.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between text-xs text-emerald-300 font-semibold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" /> 100% Organic Pasture Supervision
              </span>
              <span className="text-stone-400">150+ Acre Grazing Grounds</span>
            </div>
          </motion.div>

        </div>

        {/* Slaughter House Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-10 bg-[#01140d]/90 border border-blue-500/20 rounded-3xl p-6 shadow-2xl"
        >
          <div className="flex flex-col xl:flex-row gap-6 items-start">
            <div className="space-y-4 flex-1">
              <div className="inline-flex items-center gap-2 bg-sky-500/10 text-sky-200 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                <span>Slaughter House</span>
              </div>
              <h3 className="font-serif text-2xl font-extrabold text-sky-200">
                Halal Butchering & Fast Delivery
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed max-w-2xl">
                Our slaughter house supports hygienic processing for festival stock, live deliveries, and local orders while keeping production neat and efficient.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:w-[360px] w-full">
              <div className="rounded-3xl overflow-hidden border border-blue-500/20 shadow-lg bg-[#021810]">
                <img src={SUP_IMAGE} alt="Slaughter house facility" className="w-full h-40 object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden border border-blue-500/20 shadow-lg bg-[#021810]">
                <img src={COW_IMAGE} alt="Cattle ready for processing" className="w-full h-40 object-cover" />
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-300">
            <div className="rounded-2xl border border-blue-500/20 bg-[#021810]/80 p-3">
              <p className="text-blue-200 font-semibold">Hygienic Handling</p>
              <p>Carefully managed slaughter procedures preserve meat quality and safety.</p>
            </div>
            <div className="rounded-2xl border border-blue-500/20 bg-[#021810]/80 p-3">
              <p className="text-blue-200 font-semibold">Fast Order Turnaround</p>
              <p>Orders are prepared quickly for pickup or delivery with refrigerated transport options.</p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-10 bg-gradient-to-r from-blue-950/60 via-[#021a33] to-blue-900/60 p-6 rounded-2xl border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg font-bold text-amber-300">
              Would you like to schedule a personal visit with the REKZ Farm Team?
            </h4>
            <p className="text-xs text-stone-300">
              We welcome prospective buyers, wholesalers, and animal fattening clients to inspect our farm in Shai Osudoku District.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={FARM_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              <span>💬 Message Team on WhatsApp</span>
            </a>
            <a
              href={`tel:${FARM_INFO.phoneNumbers[0]}`}
              className="flex-1 sm:flex-none bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-2.5 px-4 rounded-xl text-xs shadow flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Team</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
