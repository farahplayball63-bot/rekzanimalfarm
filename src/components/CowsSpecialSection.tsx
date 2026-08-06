import React, { useState } from 'react';
import { motion } from 'motion/react';
import { COW_PORTRAIT_IMG, COWS_HERD_IMG, FARM_BANNER_IMG } from '../data/livestockData';
import { LivestockItem } from '../types';
import { CheckCircle2, Info, Sparkles, ArrowRight } from 'lucide-react';

interface CowsSpecialSectionProps {
  cowsList: LivestockItem[];
  onSelectCow: (cow: LivestockItem) => void;
  onAddToCart: (cow: LivestockItem) => void;
}

export const CowsSpecialSection: React.FC<CowsSpecialSectionProps> = ({
  cowsList,
  onSelectCow,
  onAddToCart,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const breedTabs = [
    { id: 'all', label: `All Cattle Breeds (${cowsList.length})` },
    { id: 'fulani', label: 'White Fulani (Bunaji)' },
    { id: 'gudali', label: 'Gudali (Jabajaba)' },
    { id: 'ndama', label: "N'Dama Cattle" },
    { id: 'bororo', label: 'Red Bororo (Rahaji)' },
    { id: 'shorthorn', label: 'West African Short-Horn' },
    { id: 'kuri', label: 'Kuri Cattle' },
    { id: 'azawak', label: 'Azawak Zebu' },
    { id: 'sanga', label: 'Sanga Crossbred' },
  ];

  const filteredCows = cowsList.filter((cow) => {
    if (activeTab === 'fulani') return cow.id === 'cow-01';
    if (activeTab === 'gudali') return cow.id === 'cow-02';
    if (activeTab === 'ndama') return cow.id === 'cow-03';
    if (activeTab === 'bororo') return cow.id === 'cow-04';
    if (activeTab === 'shorthorn') return cow.id === 'cow-05';
    if (activeTab === 'kuri') return cow.id === 'cow-06';
    if (activeTab === 'azawak') return cow.id === 'cow-07';
    if (activeTab === 'sanga') return cow.id === 'cow-08';
    return true;
  });

  return (
    <section id="cows" className="py-16 bg-white/60 backdrop-blur-md border-t border-b border-emerald-900/10 text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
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
            <span>🐂 West African Cattle Breeds Showcase</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#043323] tracking-tight">
            Cattle & Cows: 8 Local Fulani & West African Breeds
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-medium">
            Explore 8 indigenous and acclimatized West African cattle breeds raised at REKZ Farm in Shai Osudoku District. Click any breed below to view local generated photos, weight specs, and order options.
          </p>
        </motion.div>

        {/* Feature Banner Grid showcasing Local Cow Images */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#021810]/95 rounded-2xl p-6 sm:p-8 border border-amber-600/40 shadow-2xl"
        >
          
          <div className="lg:col-span-6 space-y-5">
            <h3 className="font-serif text-2xl font-bold text-amber-400 flex items-center gap-2">
              <span>White Fulani, Gudali & N'Dama Cattle Specialty</span>
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              Our 150-acre pastures house famous Fulani breeds including <strong>White Fulani (Bunaji)</strong>, <strong>Gudali (Jabajaba)</strong>, <strong>Red Bororo (Rahaji)</strong>, <strong>N'Dama</strong>, and <strong>West African Short-Horn (WASH)</strong>. Fattened with 100% organic forage and overseen by licensed veterinarians.
            </p>

            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>High Carcass Yield:</strong> Average 350kg - 490kg live weight with up to 55% dressing percentage.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Organic Grazing:</strong> 100% pasture-raised on Rhodes grass & legume forage at Mangochonya Agomeda.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Trypano-Tolerant Genetics:</strong> Indigenous immunity to local tick & tsetse diseases.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Delivery Services:</strong> Live farm pickup, delivery across Greater Accra, or custom halal butchering.</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold text-amber-300">
              <span className="bg-amber-950/60 border border-amber-800/50 px-3 py-1.5 rounded-lg">
                🏆 Ideal for Weddings, Eid & Catering
              </span>
              <span className="bg-emerald-950/60 border border-emerald-800/50 px-3 py-1.5 rounded-lg text-emerald-300">
                🌿 Organic Pasture Fattening
              </span>
            </div>
          </div>

          {/* Interactive Image Gallery Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <div className="relative group rounded-xl overflow-hidden border border-stone-800 shadow-md aspect-[4/3]">
              <img
                src={COW_PORTRAIT_IMG}
                alt="White Fulani Bull Ghana"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-3">
                <span className="text-xs font-bold text-stone-100">White Fulani Bull (Bunaji)</span>
              </div>
            </div>

            <div className="relative group rounded-xl overflow-hidden border border-stone-800 shadow-md aspect-[4/3]">
              <img
                src={COWS_HERD_IMG}
                alt="Ghana Cattle Pasture Herd"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-3">
                <span className="text-xs font-bold text-stone-100">Pasture Grazing Herd</span>
              </div>
            </div>

            <div className="col-span-2 relative group rounded-xl overflow-hidden border border-stone-800 shadow-md aspect-[16/7]">
              <img
                src={FARM_BANNER_IMG}
                alt="REKZ Farm Cattle Farm Facilities"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-3 justify-between">
                <span className="text-xs font-bold text-stone-100">REKZ Farm Shai Osudoku Pastures</span>
                <span className="text-[11px] bg-amber-500 text-stone-950 px-2 py-0.5 rounded font-bold">150+ Acres</span>
              </div>
            </div>
          </div>

        </motion.div>

        {/* Dedicated Local Breed Visual Showcase Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-stone-300 pb-3">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#043323]">
                West African Cattle Breeds Gallery
              </h3>
              <p className="text-xs text-stone-600">Generated local images of all 8 cattle breeds available at REKZ Farm</p>
            </div>
            <span className="text-xs bg-emerald-800 text-white px-3 py-1 rounded-full font-bold">
              8 Breeds
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {cowsList.map((cow) => (
              <button
                key={cow.id}
                onClick={() => {
                  setActiveTab(cow.id.replace('cow-0', 'breed-'));
                  onSelectCow(cow);
                }}
                className="group text-left bg-white rounded-xl border border-stone-200 overflow-hidden shadow hover:border-amber-500 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={cow.image}
                    alt={cow.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-stone-950/80 backdrop-blur px-2 py-1 rounded text-[11px] text-amber-300 font-bold truncate">
                    {cow.localBreedName}
                  </div>
                </div>
                <div className="p-2.5 space-y-1">
                  <h4 className="font-serif text-xs font-bold text-stone-900 group-hover:text-emerald-700 truncate">
                    {cow.name}
                  </h4>
                  <div className="flex items-center justify-between text-[10px] text-stone-500 font-medium">
                    <span>{cow.weightKg} kg</span>
                    <span className="text-amber-700 font-bold">GH₵ {cow.priceGHS.toLocaleString()}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Breed Selector Filter Tabs */}
        <div className="space-y-4 pt-4">
          <div className="text-center space-y-2">
            <h3 className="font-serif text-xl font-bold text-stone-900">
              Filter Catalog by Specific Breed
            </h3>
            <p className="text-xs text-stone-600">Select a breed tab to view inventory and pricing</p>
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            {breedTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-stone-950 shadow-md ring-2 ring-amber-400'
                    : 'bg-stone-800 text-stone-200 hover:bg-stone-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cattle Catalog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCows.map((cow, index) => (
            <motion.div
              key={cow.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
              className="bg-white rounded-2xl border-2 border-emerald-900/20 overflow-hidden shadow-xl hover:border-amber-500 transition-all group flex flex-col justify-between"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={cow.image}
                    alt={cow.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#022116]/90 backdrop-blur text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-md border border-amber-500/40">
                    {cow.typeLabel}
                  </div>
                  {cow.featured && (
                    <div className="absolute top-3 right-3 bg-amber-500 text-stone-950 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded shadow">
                      Top Choice
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 space-y-3">
                  <div>
                    <h4 className="font-serif font-extrabold text-lg text-stone-900 group-hover:text-emerald-700 transition-colors">
                      {cow.name}
                    </h4>
                    <p className="text-xs text-emerald-700 font-bold">{cow.localBreedName}</p>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {cow.description}
                  </p>

                  {/* Specs Pill List */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                    <div className="text-stone-700">
                      Weight: <strong className="text-amber-700 font-bold">{cow.weightKg} kg</strong>
                    </div>
                    <div className="text-stone-700">
                      Age: <strong className="text-stone-900">{cow.ageMonths} mo</strong>
                    </div>
                    <div className="text-stone-700 col-span-2 truncate">
                      Diet: <span className="text-emerald-700 font-medium">{cow.diet}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price & Actions */}
              <div className="p-5 pt-0 space-y-3">
                <div className="flex items-baseline justify-between border-t border-stone-200 pt-3">
                  <div>
                    <span className="text-[11px] text-stone-500 uppercase font-bold block">Price Estimate</span>
                    <span className="font-serif text-xl font-black text-amber-700">
                      GH₵ {cow.priceGHS.toLocaleString()}
                    </span>
                  </div>
                  <span className="text-[11px] text-stone-600">
                    In Stock: <strong className="text-emerald-700">{cow.inStockQuantity}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectCow(cow)}
                    className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1 border border-stone-300"
                  >
                    <Info className="w-3.5 h-3.5" /> Details
                  </button>

                  <a
                    href={`https://wa.me/233544667933?text=Hello%20REKZ%20Farm,%20I%20am%20interested%20in%20purchasing%20or%20inquiring%20about%20${encodeURIComponent(cow.name)}%20(Price:%20GH₵${cow.priceGHS.toLocaleString()}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
