import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, Phone, MapPin, Scale, Eye, X, ArrowLeft, Search, Filter, ShoppingBag, Sparkles, Sprout } from 'lucide-react';
import { LivestockItem } from '../types';
import { SHEEP_GOAT_BREED_INVENTORY, BreedCountInfo, FARM_INFO, REKZ_FARM_CIRCULAR_LOGO_IMG } from '../data/livestockData';

interface DedicatedSheepPageProps {
  sheepList: LivestockItem[];
  onBackToMenu: () => void;
  onAddToCart: (item: LivestockItem) => void;
  onSelectSheep: (sheep: LivestockItem) => void;
}

export const DedicatedSheepPage: React.FC<DedicatedSheepPageProps> = ({
  sheepList,
  onBackToMenu,
  onAddToCart,
  onSelectSheep,
}) => {
  const [selectedBreedFilter, setSelectedBreedFilter] = useState<string>('all');
  const [speciesCategoryFilter, setSpeciesCategoryFilter] = useState<'all' | 'sheep' | 'goats'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalSheep, setActiveModalSheep] = useState<LivestockItem | null>(null);

  const totalSmallRuminantsCount = SHEEP_GOAT_BREED_INVENTORY.reduce((acc, curr) => acc + curr.availableStock, 0);

  // Expanded gallery list to ensure lots of visual cards (~40-50 cards)
  const expandedGalleryList: LivestockItem[] = [];
  
  // Multiply existing catalog items into distinct gallery variations with varying weights and stock badges
  sheepList.forEach((item, index) => {
    expandedGalleryList.push(item);
    
    // Variation 1: Young Stock / Breeding Ewe or Doe
    expandedGalleryList.push({
      ...item,
      id: `${item.id}-var1`,
      name: `Prime ${item.name} (Batch #${101 + index})`,
      priceGHS: Math.round(item.priceGHS * 1.1),
      weightKg: Math.round(item.weightKg * 1.08),
      inStockQuantity: Math.max(15, Math.round(item.inStockQuantity * 0.8)),
      description: `Select premium ${item.name} raised on organic Rhodes grass & cassava peel silage at REKZ Farm, Shai Osudoku District. Perfect for festivals, breeding stock, or high-yield meat slaughter.`,
    });

    // Variation 2: Heavy Stud Ram / Buck
    expandedGalleryList.push({
      ...item,
      id: `${item.id}-var2`,
      name: `Heavyweight Stud ${item.name}`,
      priceGHS: Math.round(item.priceGHS * 1.25),
      weightKg: Math.round(item.weightKg * 1.2),
      inStockQuantity: Math.max(12, Math.round(item.inStockQuantity * 0.6)),
      description: `Top-tier stud ${item.name} with exceptional muscular development and verified health clearance. Ideal for flock genetics enhancement or ceremonial slaughter.`,
    });

    // Variation 3: Event Fattened Selection
    expandedGalleryList.push({
      ...item,
      id: `${item.id}-var3`,
      name: `Eid & Festive Special ${item.name}`,
      priceGHS: Math.round(item.priceGHS * 0.95),
      weightKg: Math.round(item.weightKg * 0.92),
      inStockQuantity: Math.max(20, item.inStockQuantity + 10),
      description: `Specially fattened ${item.name} batch in pen #4, vaccinated against PPR and ready for direct pickup or refrigerated delivery to Accra.`,
    });
  });

  // Filter gallery items by species category, breed filter, and search
  const filteredGallery = expandedGalleryList.filter(item => {
    // Species category filter
    if (speciesCategoryFilter === 'sheep' && item.category !== 'sheep') return false;
    if (speciesCategoryFilter === 'goats' && item.category !== 'goats') return false;

    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.localBreedName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedBreedFilter === 'all') return matchesSearch;

    if (selectedBreedFilter === 'djallonke') return matchesSearch && item.localBreedName.toLowerCase().includes('djallonke');
    if (selectedBreedFilter === 'wad-goat') return matchesSearch && (item.localBreedName.toLowerCase().includes('aponkye') || item.localBreedName.toLowerCase().includes('dwarf goat'));
    if (selectedBreedFilter === 'sahelian-ram') return matchesSearch && item.localBreedName.toLowerCase().includes('sahelian');
    if (selectedBreedFilter === 'red-sokoto') return matchesSearch && item.localBreedName.toLowerCase().includes('red sokoto');
    if (selectedBreedFilter === 'balami-ram') return matchesSearch && item.localBreedName.toLowerCase().includes('balami');
    if (selectedBreedFilter === 'uda-ram') return matchesSearch && item.localBreedName.toLowerCase().includes('uda');
    if (selectedBreedFilter === 'yankasa-ram') return matchesSearch && item.localBreedName.toLowerCase().includes('yankasa');
    if (selectedBreedFilter === 'boer-cross') return matchesSearch && item.localBreedName.toLowerCase().includes('boer');
    if (selectedBreedFilter === 'kano-brown') return matchesSearch && (item.localBreedName.toLowerCase().includes('kano') || item.name.toLowerCase().includes('kano'));
    if (selectedBreedFilter === 'sahelian-goat') return matchesSearch && (item.localBreedName.toLowerCase().includes('desert goat') || item.name.toLowerCase().includes('desert goat'));
    if (selectedBreedFilter === 'fattened-mutton') return matchesSearch && item.localBreedName.toLowerCase().includes('mutton');

    return matchesSearch;
  });

  return (
    <div className="relative min-h-screen bg-[#021810]/80 text-stone-100 pb-28 pt-20 animate-fadeIn">
      
      {/* Fixed Transparent Logo Background Watermark (Visible while scrolling) */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
        <img
          src={REKZ_FARM_CIRCULAR_LOGO_IMG}
          alt="REKZ FARM Watermark Logo"
          className="w-[85vw] max-w-[750px] h-auto object-contain opacity-30 filter blur-[0.5px] select-none"
        />
      </div>

      {/* Top Fixed Header Panel with WhatsApp Inquiry and Back to Home */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#021810]/95 backdrop-blur-xl border-b border-amber-500/40 px-4 py-3 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={onBackToMenu}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold px-4 py-2 rounded-xl text-xs sm:text-sm transition-all flex items-center gap-2 hover:scale-105 active:scale-95 shrink-0 shadow-xl"
          >
            <ArrowLeft className="w-4 h-4 text-stone-950" />
            <span>Back to Home</span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs text-stone-300">
            <span className="bg-emerald-950 px-3 py-1 rounded-full border border-emerald-500/30 text-emerald-300 font-bold">
              REKZ SHEEP & GOATS DIVISION
            </span>
            <span className="text-amber-400 font-serif font-bold">
              {totalSmallRuminantsCount} Total Sheep & Goats Available
            </span>
          </div>

          <a
            href={FARM_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg"
          >
            <span>💬 WhatsApp Inquiry</span>
          </a>
        </div>
      </div>

      {/* Content wrapper on top of watermark */}
      <div className="relative z-10">

        {/* Main Hero Banner for Sheep & Goats */}
        <div className="relative bg-gradient-to-b from-[#04281b]/90 via-[#021810]/80 to-[#01140d]/90 py-10 px-4 sm:px-6 lg:px-8 border-b border-amber-500/20 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl text-center sm:text-left">
                <div className="inline-flex items-center gap-2 bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Sprout className="w-3.5 h-3.5 text-emerald-400" />
                  <span>REKZ FARM • SHEEP & GOATS EXCLUSIVE DIVISION</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-amber-400 tracking-tight leading-tight">
                  Sheep & Goats Breed Inventory
                </h1>

                <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                  Explore our full pasture flock of <strong className="text-amber-300 font-bold">{totalSmallRuminantsCount} sheep and goats</strong> across <strong className="text-emerald-300 font-bold">11 distinct breeds</strong> on 150+ acres in Shai Osudoku District, Ghana. From indigenous Djallonke sheep and Aponkye goats to giant Balami, Uda, and Red Sokoto rams.
                </p>
              </div>

              {/* Total Sheep & Goats Card */}
              <div className="bg-[#011a11]/90 border-2 border-amber-500/40 rounded-3xl p-5 text-center shadow-2xl shrink-0 w-full sm:w-64 space-y-2 backdrop-blur-md">
                <div className="w-14 h-14 mx-auto rounded-full overflow-hidden border border-amber-400">
                  <img src={REKZ_FARM_CIRCULAR_LOGO_IMG} alt="REKZ FARM" className="w-full h-full object-cover" />
                </div>
                <div className="text-3xl font-serif font-black text-amber-400">{totalSmallRuminantsCount}</div>
                <div className="text-xs font-bold text-emerald-300 uppercase tracking-widest">Sheep & Goats Available</div>
                <div className="text-[10px] text-stone-400">PPR Vaccinated • Live Pickup or Dressed Delivery</div>
              </div>
            </div>
          </div>
        </div>

        {/* Species Category Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="flex items-center gap-2 bg-stone-900/80 backdrop-blur-md p-1.5 rounded-2xl border border-stone-800 max-w-md">
            <button
              onClick={() => setSpeciesCategoryFilter('all')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                speciesCategoryFilter === 'all'
                  ? 'bg-amber-500 text-stone-950 shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              All Small Ruminants ({totalSmallRuminantsCount})
            </button>
            <button
              onClick={() => setSpeciesCategoryFilter('sheep')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                speciesCategoryFilter === 'sheep'
                  ? 'bg-amber-500 text-stone-950 shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Sheep & Rams (885)
            </button>
            <button
              onClick={() => setSpeciesCategoryFilter('goats')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                speciesCategoryFilter === 'goats'
                  ? 'bg-amber-500 text-stone-950 shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Goats (475)
            </button>
          </div>
        </div>

        {/* Breed Breakdown Grid (11 Breeds) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-800/80 pb-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-amber-400">
                Sheep & Goat Breed Availability
              </h2>
              <p className="text-xs text-stone-300 mt-1">
                Select any breed below to filter the image gallery and view exact stock availability numbers.
              </p>
            </div>

            <button
              onClick={() => { setSelectedBreedFilter('all'); setSpeciesCategoryFilter('all'); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedBreedFilter === 'all' && speciesCategoryFilter === 'all'
                  ? 'bg-amber-500 text-stone-950 border-amber-400 shadow'
                  : 'bg-stone-900/80 text-stone-300 border-stone-700 hover:border-amber-500'
              }`}
            >
              Reset Filters
            </button>
          </div>

          {/* 11 Breed Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
            {SHEEP_GOAT_BREED_INVENTORY.map((breed) => {
              const isSelected = selectedBreedFilter === breed.breedId;
              return (
                <button
                  key={breed.breedId}
                  onClick={() => setSelectedBreedFilter(isSelected ? 'all' : breed.breedId)}
                  className={`text-left p-3.5 rounded-2xl border transition-all relative group overflow-hidden flex flex-col justify-between backdrop-blur-sm ${
                    isSelected
                      ? 'bg-gradient-to-b from-amber-950/90 to-[#032419]/90 border-amber-400 shadow-xl ring-2 ring-amber-400/50 scale-[1.02]'
                      : 'bg-stone-900/75 hover:bg-stone-800/85 border-stone-800 hover:border-amber-500/50'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="relative h-20 rounded-xl overflow-hidden border border-stone-700 group-hover:scale-105 transition-transform">
                      <img src={breed.image} alt={breed.name} className="w-full h-full object-cover" />
                      <div className="absolute top-1 right-1 bg-amber-500 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow">
                        {breed.availableStock} Available
                      </div>
                    </div>

                    <div>
                      <h3 className="font-serif font-bold text-xs text-amber-300 line-clamp-1">
                        {breed.name}
                      </h3>
                      <div className="text-[10px] text-emerald-400 font-medium line-clamp-1 mt-0.5">
                        {breed.localName}
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-stone-800/80 flex items-center justify-between text-[10px] text-stone-400">
                    <span>{breed.averageWeightKg}</span>
                    <span className="text-amber-400 font-bold">{breed.availableStock} Available</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter and Search Input */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-stone-900/80 backdrop-blur-md border border-stone-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Djallonke, Aponkye, Balami, Sokoto, Uda..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-950/80 border border-stone-700 rounded-xl pl-10 pr-4 py-2 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-stone-300 w-full sm:w-auto justify-end">
              <span className="text-stone-400">Listing:</span>
              <span className="font-bold text-amber-400 bg-stone-950/80 px-3 py-1 rounded-lg border border-stone-800">
                {filteredGallery.length} Image Items Shown
              </span>
            </div>
          </div>
        </div>

        {/* Gallery List (~40-50 Cards) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {filteredGallery.length === 0 ? (
            <div className="text-center py-16 bg-stone-900/60 backdrop-blur-md rounded-3xl border border-stone-800 p-8 space-y-3">
              <Search className="w-10 h-10 text-stone-600 mx-auto" />
              <h3 className="text-lg font-bold text-stone-300">No Sheep or Goats Matched Your Search</h3>
              <p className="text-xs text-stone-500">Try clearing search text or choosing a different breed filter.</p>
              <button
                onClick={() => { setSelectedBreedFilter('all'); setSpeciesCategoryFilter('all'); setSearchQuery(''); }}
                className="bg-amber-500 text-stone-950 px-4 py-2 rounded-xl text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredGallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-stone-900/80 backdrop-blur-md border border-stone-800 hover:border-amber-500/50 rounded-3xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Card Image */}
                    <div className="relative h-52 overflow-hidden bg-stone-950">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      
                      <div className="absolute top-3 left-3 bg-amber-500 text-stone-950 font-black text-xs px-2.5 py-0.5 rounded-full shadow">
                        {item.inStockQuantity} Available
                      </div>

                      <div className="absolute top-3 right-3 bg-stone-950/80 backdrop-blur text-emerald-300 font-bold text-[11px] px-2 py-0.5 rounded-full border border-emerald-500/40">
                        {item.weightKg} kg Live
                      </div>

                      <div className="absolute bottom-2.5 left-2.5 bg-stone-950/80 backdrop-blur text-stone-200 text-[11px] px-2.5 py-0.5 rounded-xl border border-stone-700">
                        {item.category === 'sheep' ? 'Sheep Breed' : 'Goat Breed'}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 space-y-3">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-amber-400 group-hover:text-amber-300 transition-colors line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-xs text-stone-300 mt-1 line-clamp-2 leading-relaxed text-[11px]">
                          {item.description}
                        </p>
                      </div>

                      <div className="bg-emerald-950/50 p-2 rounded-xl border border-emerald-500/30 text-xs text-stone-300 flex items-center justify-between">
                        <span className="text-[11px]">Price (GHS):</span>
                        <span className="font-serif text-base font-black text-amber-400">
                          GHS {item.priceGHS.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setActiveModalSheep(item)}
                      className="bg-stone-800/80 hover:bg-stone-700 text-amber-300 border border-stone-700 py-2 rounded-xl font-bold text-[11px] flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-400" />
                      <span>View Specs</span>
                    </button>

                    <button
                      onClick={() => onAddToCart(item)}
                      className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold py-2 rounded-xl text-[11px] flex items-center justify-center gap-1 shadow"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add Quote</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Sticky Bottom Navigation Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-lg w-full px-4">
        <div className="bg-[#04281b]/95 backdrop-blur-xl border-2 border-amber-500/60 rounded-2xl p-3 shadow-2xl flex items-center justify-between gap-3">
          <div className="text-xs text-stone-200">
            <span className="font-bold text-amber-400 block">REKZ FARM Ghana</span>
            <span className="text-[10px] text-stone-400">Shai Osudoku Pastures</span>
          </div>

          <button
            onClick={onBackToMenu}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black px-5 py-2.5 rounded-xl text-xs shadow-xl transition-all flex items-center gap-2 hover:scale-105 active:scale-95 shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-stone-950" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      {/* Modal Popup */}
      {activeModalSheep && (
        <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-[#021810] border-2 border-amber-500/50 rounded-3xl max-w-2xl w-full p-6 space-y-6 relative max-h-[90vh] overflow-y-auto text-stone-100 shadow-2xl">
            <button
              onClick={() => setActiveModalSheep(null)}
              className="absolute top-4 right-4 bg-stone-900 text-stone-300 hover:text-white p-2 rounded-full border border-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border border-amber-400 bg-stone-900 shrink-0">
                <img src={activeModalSheep.image} alt={activeModalSheep.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                  {activeModalSheep.localBreedName}
                </span>
                <h3 className="font-serif text-2xl font-black text-amber-400">
                  {activeModalSheep.name}
                </h3>
              </div>
            </div>

            <div className="relative h-64 rounded-2xl overflow-hidden border border-stone-800">
              <img src={activeModalSheep.image} alt={activeModalSheep.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-amber-500 text-stone-950 font-black text-xs px-3 py-1 rounded-full">
                {activeModalSheep.inStockQuantity} Available on Farm
              </div>
            </div>

            <p className="text-sm text-stone-300 leading-relaxed">
              {activeModalSheep.description}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-stone-900 p-3 rounded-xl border border-stone-800">
                <div className="text-stone-400 text-[10px]">Live Body Weight</div>
                <div className="font-bold text-amber-400 text-sm">{activeModalSheep.weightKg} kg</div>
              </div>
              <div className="bg-stone-900 p-3 rounded-xl border border-stone-800">
                <div className="text-stone-400 text-[10px]">Price (GHS)</div>
                <div className="font-bold text-emerald-400 text-sm">GHS {activeModalSheep.priceGHS.toLocaleString()}</div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-bold text-amber-300">Key Features:</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-300">
                {activeModalSheep.keyFeatures.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 bg-stone-900/60 p-2 rounded-lg border border-stone-800">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-stone-800">
              <button
                onClick={() => {
                  onAddToCart(activeModalSheep);
                  setActiveModalSheep(null);
                }}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-extrabold py-3 rounded-xl text-sm shadow-xl flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Inquiry Quote</span>
              </button>

              <a
                href={`https://wa.me/233544667933?text=Hello%20REKZ%20Farm,%20I%20am%20interested%20in%20${encodeURIComponent(activeModalSheep.name)}%20(GHS%20${activeModalSheep.priceGHS}).`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <span>💬 WhatsApp Direct Order</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
