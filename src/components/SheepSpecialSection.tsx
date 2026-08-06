import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RAM_PORTRAIT_IMG, SHEEP_HERD_IMG } from '../data/livestockData';
import { LivestockItem } from '../types';
import { CheckCircle2, Info, Award, Sparkles } from 'lucide-react';

interface SheepSpecialSectionProps {
  sheepList: LivestockItem[];
  onSelectSheep: (sheep: LivestockItem) => void;
  onAddToCart: (sheep: LivestockItem) => void;
}

export const SheepSpecialSection: React.FC<SheepSpecialSectionProps> = ({
  sheepList,
  onSelectSheep,
  onAddToCart,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const breedTabs = [
    { id: 'all', label: `All Small Ruminants (${sheepList.length})` },
    { id: 'wad_goat', label: 'WAD Goat (Aponkye)' },
    { id: 'djallonke_sheep', label: 'Djallonke Sheep' },
    { id: 'sahelian_ram', label: 'Sahelian Ram' },
    { id: 'balami_ram', label: 'Balami Ram' },
    { id: 'uda_ram', label: 'Uda Ram' },
    { id: 'red_sokoto', label: 'Red Sokoto Goat' },
    { id: 'boer_cross', label: 'Boer Cross Buck' },
  ];

  const filteredSheep = sheepList.filter((item) => {
    if (activeTab === 'wad_goat') return item.id === 'goat-01';
    if (activeTab === 'djallonke_sheep') return item.id === 'sheep-01';
    if (activeTab === 'sahelian_ram') return item.id === 'sheep-02';
    if (activeTab === 'balami_ram') return item.id === 'sheep-03';
    if (activeTab === 'uda_ram') return item.id === 'sheep-04';
    if (activeTab === 'red_sokoto') return item.id === 'goat-02';
    if (activeTab === 'boer_cross') return item.id === 'goat-03';
    return true;
  });

  return (
    <section id="sheep" className="py-16 bg-emerald-950/5 text-stone-900 border-b border-emerald-900/10 backdrop-blur-md relative">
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
            <span>🐑 West African Sheep & Goat Breeds</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#043323] tracking-tight">
            Sheep & Goats: 8 West African Breeds
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-medium">
            Explore West African small ruminants at REKZ Farm. From indigenous <strong>West African Dwarf Goats (Aponkye)</strong> and <strong>Djallonke Sheep</strong> to giant <strong>Sahelian</strong>, <strong>Balami</strong>, and <strong>Uda Rams</strong>.
          </p>
        </motion.div>

        {/* Feature Banner Grid showcasing Local Sheep Images */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#032419]/90 rounded-2xl p-6 sm:p-8 border border-emerald-600/40 shadow-2xl"
        >
          
          {/* Image Showcase Left */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <div className="relative group rounded-xl overflow-hidden border border-stone-800 shadow-md aspect-[4/3]">
              <img
                src={RAM_PORTRAIT_IMG}
                alt="West African Sahelian Ram Ghana"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-3">
                <span className="text-xs font-bold text-stone-100">Sahelian Ram with Curled Horns</span>
              </div>
            </div>

            <div className="relative group rounded-xl overflow-hidden border border-stone-800 shadow-md aspect-[4/3]">
              <img
                src={SHEEP_HERD_IMG}
                alt="Djallonke Sheep Flock Ghana"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-3">
                <span className="text-xs font-bold text-stone-100">Djallonke Flock Pasture</span>
              </div>
            </div>

            <div className="col-span-2 bg-emerald-950/40 border border-emerald-700/30 p-4 rounded-xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-amber-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-amber-300">Ram & Goat Fattening Program</div>
                  <div className="text-xs text-stone-300">Weight gain tracked up to 80kg+ for Eid & Festivals.</div>
                </div>
              </div>
              <span className="text-xs font-serif font-bold text-emerald-300 bg-emerald-900/60 px-3 py-1.5 rounded-lg border border-emerald-600/40 shrink-0">
                Shai Osudoku
              </span>
            </div>
          </div>

          {/* Details & Specs Right */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="font-serif text-2xl font-bold text-emerald-400 flex items-center gap-2">
              <span>Rams, Ewes, Bucks & Chevon Goats</span>
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              REKZ Farm manages 150+ acres of dedicated small ruminant pens. We specialize in organic pasture management, breeding stock upgrades, and pre-festival fattening for Rams and Goats.
            </p>

            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Organic Grass Diet:</strong> Elephant grass, Rhodes grass, legume browse, and mineral licks.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>PPR Vaccinated & Dewormed:</strong> Every animal comes with a clean veterinary status.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Breeding Herds & Rams:</strong> Available as single studs, breeding pairs, or fattened slaughter batches.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Halal Slaughter & Dressing:</strong> On-farm hygienic butchering and refrigerated transport to Accra.</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="bg-amber-950/60 text-amber-300 border border-amber-800/50 px-3 py-1.5 rounded-lg">
                🐏 Festival Ram Fattening
              </span>
              <span className="bg-emerald-950/60 text-emerald-300 border border-emerald-800/50 px-3 py-1.5 rounded-lg">
                🐐 West African Dwarf Goats
              </span>
            </div>
          </div>

        </motion.div>

        {/* Dedicated Local Sheep & Goat Breed Gallery */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-stone-300 pb-3">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#043323]">
                West African Sheep & Goat Breeds Gallery
              </h3>
              <p className="text-xs text-stone-600">Generated local images of all small ruminant breeds at REKZ Farm</p>
            </div>
            <span className="text-xs bg-emerald-800 text-white px-3 py-1 rounded-full font-bold">
              8 Breeds
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {sheepList.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onSelectSheep(item);
                }}
                className="group text-left bg-white rounded-xl border border-stone-200 overflow-hidden shadow hover:border-amber-500 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-stone-950/80 backdrop-blur px-2 py-1 rounded text-[11px] text-amber-300 font-bold truncate">
                    {item.localBreedName}
                  </div>
                </div>
                <div className="p-2.5 space-y-1">
                  <h4 className="font-serif text-xs font-bold text-stone-900 group-hover:text-emerald-700 truncate">
                    {item.name}
                  </h4>
                  <div className="flex items-center justify-between text-[10px] text-stone-500 font-medium">
                    <span>{item.weightKg} kg</span>
                    <span className="text-amber-700 font-bold">GH₵ {item.priceGHS.toLocaleString()}</span>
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
              Filter Catalog by Small Ruminant Breed
            </h3>
            <p className="text-xs text-stone-600">Select a breed to inspect available stock</p>
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            {breedTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white shadow-md ring-2 ring-emerald-400'
                    : 'bg-stone-800 text-stone-200 hover:bg-stone-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Small Ruminants Catalog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSheep.map((sheep, index) => (
            <motion.div
              key={sheep.id}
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
                    src={sheep.image}
                    alt={sheep.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#022116]/90 backdrop-blur text-emerald-300 text-[11px] font-bold px-2.5 py-1 rounded-md border border-emerald-500/40">
                    {sheep.typeLabel}
                  </div>
                  {sheep.featured && (
                    <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] uppercase font-extrabold px-2 py-0.5 rounded shadow">
                      Popular Choice
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div>
                    <h4 className="font-serif font-extrabold text-lg text-stone-900 group-hover:text-emerald-700 transition-colors">
                      {sheep.name}
                    </h4>
                    <p className="text-xs text-amber-700 font-bold">{sheep.localBreedName}</p>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {sheep.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[11px] bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                    <div className="text-stone-700">
                      Weight: <strong className="text-emerald-700 font-bold">{sheep.weightKg} kg</strong>
                    </div>
                    <div className="text-stone-700">
                      Age: <strong className="text-stone-900">{sheep.ageMonths} mo</strong>
                    </div>
                    <div className="text-stone-700 col-span-2 truncate">
                      Health: <span className="text-emerald-700 font-medium">{sheep.healthStatus}</span>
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
                      GH₵ {sheep.priceGHS.toLocaleString()}
                    </span>
                  </div>
                  <span className="text-[11px] text-stone-600">
                    In Stock: <strong className="text-emerald-700">{sheep.inStockQuantity}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectSheep(sheep)}
                    className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1 border border-stone-300"
                  >
                    <Info className="w-3.5 h-3.5" /> Details
                  </button>

                  <a
                    href={`https://wa.me/233544667933?text=Hello%20REKZ%20Farm,%20I%20am%20interested%20in%20inquiring%20about%20${encodeURIComponent(sheep.name)}%20(Price:%20GH₵${sheep.priceGHS.toLocaleString()}).`}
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
