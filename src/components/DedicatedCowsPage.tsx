import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, Phone, MapPin, Scale, Eye, X, ArrowLeft, Search, Filter, ShoppingBag, Sparkles, Sprout } from 'lucide-react';
import { LivestockItem, InquiryItem } from '../types';
import { CATTLE_BREED_INVENTORY, BreedCountInfo, FARM_INFO, REKZ_FARM_CIRCULAR_LOGO_IMG } from '../data/livestockData';

interface DedicatedCowsPageProps {
  cowsList: LivestockItem[];
  onBackToMenu: () => void;
  onAddToCart: (item: LivestockItem) => void;
  onSelectCow: (cow: LivestockItem) => void;
}

export const DedicatedCowsPage: React.FC<DedicatedCowsPageProps> = ({
  cowsList,
  onBackToMenu,
  onAddToCart,
  onSelectCow,
}) => {
  const [selectedBreedFilter, setSelectedBreedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalCow, setActiveModalCow] = useState<LivestockItem | null>(null);

  const totalCattleCount = CATTLE_BREED_INVENTORY.reduce((acc, curr) => acc + curr.availableStock, 0);

  // Filter cattle by selected breed and search query
  const filteredCows = cowsList.filter(cow => {
    const matchesSearch = cow.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cow.localBreedName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cow.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedBreedFilter === 'all') return matchesSearch;

    if (selectedBreedFilter === 'dudoji') return matchesSearch && (cow.localBreedName.toLowerCase().includes('dudoji') || cow.localBreedName.toLowerCase().includes('djelli'));
    if (selectedBreedFilter === 'berber') return matchesSearch && (cow.localBreedName.toLowerCase().includes('berber') || cow.localBreedName.toLowerCase().includes('sahelian bull'));
    if (selectedBreedFilter === 'gudali') return matchesSearch && (cow.localBreedName.toLowerCase().includes('gudali') || cow.localBreedName.toLowerCase().includes('jabajaba'));
    if (selectedBreedFilter === 'white-fulani') return matchesSearch && (cow.localBreedName.toLowerCase().includes('fulani') || cow.localBreedName.toLowerCase().includes('bunaji'));
    if (selectedBreedFilter === 'red-bororo') return matchesSearch && (cow.localBreedName.toLowerCase().includes('bororo') || cow.localBreedName.toLowerCase().includes('rahaji'));
    if (selectedBreedFilter === 'ndama') return matchesSearch && (cow.localBreedName.toLowerCase().includes("n'dama") || cow.name.toLowerCase().includes("n'dama"));
    if (selectedBreedFilter === 'wash-muturu') return matchesSearch && (cow.localBreedName.toLowerCase().includes("muturu") || cow.localBreedName.toLowerCase().includes("short-horn"));
    if (selectedBreedFilter === 'kuri') return matchesSearch && (cow.localBreedName.toLowerCase().includes("kuri") || cow.name.toLowerCase().includes("kuri"));
    if (selectedBreedFilter === 'azawak') return matchesSearch && (cow.localBreedName.toLowerCase().includes("azawak") || cow.name.toLowerCase().includes("azawak"));
    if (selectedBreedFilter === 'sanga') return matchesSearch && (cow.localBreedName.toLowerCase().includes("sanga") || cow.name.toLowerCase().includes("sanga"));
    if (selectedBreedFilter === 'boran') return matchesSearch && (cow.localBreedName.toLowerCase().includes("boran") || cow.name.toLowerCase().includes("boran"));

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
              REKZ CATTLE DIVISION
            </span>
            <span className="text-amber-400 font-serif font-bold">
              {totalCattleCount} Total Cattle Available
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

        {/* Main Cattle Section Hero Banner */}
        <div className="relative bg-gradient-to-b from-[#04281b]/90 via-[#021810]/80 to-[#01140d]/90 py-10 px-4 sm:px-6 lg:px-8 border-b border-amber-500/20 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto space-y-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 bg-amber-950/80 text-amber-300 border border-amber-500/40 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    <Sprout className="w-3.5 h-3.5 text-amber-400" />
                    <span>REKZ FARM • CATTLE & COWS EXCLUSIVE DIVISION</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-indigo-950/80 text-periwinkle border border-periwinkle px-3 py-1.5 rounded-full text-xs font-bold tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-periwinkle-light" />
                    <span>Periwinkle Quality Verified</span>
                  </div>
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-amber-400 tracking-tight leading-tight">
                  Cattle & Cows Breed Inventory
                </h1>

                <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                  Browse our complete herd of <strong className="text-amber-300 font-bold">{totalCattleCount} head of cattle</strong> across <strong className="text-emerald-300 font-bold">11 distinct West African breeds</strong> on 150+ acres pasture in Shai Osudoku District, Ghana. Vet-checked, dewormed, organic grass-fed, and market-ready.
                </p>
              </div>

              {/* Total Cattle Badge Card */}
              <div className="bg-[#011a11]/90 border-2 border-amber-500/40 rounded-3xl p-5 text-center shadow-2xl shrink-0 w-full sm:w-64 space-y-2 backdrop-blur-md">
                <div className="w-14 h-14 mx-auto rounded-full overflow-hidden border border-amber-400">
                  <img src={REKZ_FARM_CIRCULAR_LOGO_IMG} alt="REKZ FARM" className="w-full h-full object-cover" />
                </div>
                <div className="text-3xl font-serif font-black text-amber-400">{totalCattleCount}</div>
                <div className="text-xs font-bold text-emerald-300 uppercase tracking-widest">Total Cattle in Stock</div>
                <div className="text-[10px] text-stone-400">11 Verified Breeds • Live Delivery & Dressing</div>
              </div>
            </div>
          </div>
        </div>

        {/* Breed Breakdown & Availability Counters Grid (11 Breeds) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-800/80 pb-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-amber-400 flex items-center gap-2">
                <span>Cattle Breed Availability Breakdown</span>
              </h2>
              <p className="text-xs text-stone-300 mt-1">
                Select a breed card below to filter the catalog instantly or see individual available stock numbers.
              </p>
            </div>

            <button
              onClick={() => setSelectedBreedFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedBreedFilter === 'all'
                  ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-lg'
                  : 'bg-stone-900/80 text-stone-300 border-stone-700 hover:border-amber-500'
              }`}
            >
              Show All {totalCattleCount} Cattle
            </button>
          </div>

          {/* 11 Breed Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
            {CATTLE_BREED_INVENTORY.map((breed) => {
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
                    <span className="text-amber-400 font-bold">{breed.availableStock} Cattle</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-stone-900/80 backdrop-blur-md border border-stone-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search White Fulani, Dudoji, Gudali, Berber..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-950/80 border border-stone-700 rounded-xl pl-10 pr-4 py-2 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-stone-300 w-full sm:w-auto justify-end">
              <span className="text-stone-400">Showing:</span>
              <span className="font-bold text-amber-400 bg-stone-950/80 px-3 py-1 rounded-lg border border-stone-800">
                {filteredCows.length} Items Listed
              </span>
            </div>
          </div>
        </div>

        {/* Cattle Catalog Cards Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {filteredCows.length === 0 ? (
            <div className="text-center py-16 bg-stone-900/60 backdrop-blur-md rounded-3xl border border-stone-800 p-8 space-y-3">
              <Search className="w-10 h-10 text-stone-600 mx-auto" />
              <h3 className="text-lg font-bold text-stone-300">No Cattle Matched Your Search</h3>
              <p className="text-xs text-stone-500">Try clearing your search keyword or selected breed filter.</p>
              <button
                onClick={() => { setSelectedBreedFilter('all'); setSearchQuery(''); }}
                className="bg-amber-500 text-stone-950 px-4 py-2 rounded-xl text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCows.map((cow) => (
                <div
                  key={cow.id}
                  className="bg-stone-900/80 backdrop-blur-md border border-stone-800 hover:border-amber-500/50 rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Card Image */}
                    <div className="relative h-60 overflow-hidden bg-stone-950">
                      <img
                        src={cow.image}
                        alt={cow.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 bg-amber-500 text-stone-950 font-black text-xs px-3 py-1 rounded-full shadow-lg">
                        {cow.inStockQuantity} Cattle Available
                      </div>

                      <div className="absolute top-3 right-3 bg-stone-950/80 backdrop-blur text-emerald-300 font-bold text-[11px] px-2.5 py-1 rounded-full border border-emerald-500/40 shadow">
                        {cow.weightKg} kg Live
                      </div>

                      <div className="absolute bottom-3 left-3 bg-stone-950/80 backdrop-blur text-stone-200 text-xs px-3 py-1 rounded-xl border border-stone-700">
                        {cow.localBreedName}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 space-y-4">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-amber-400 group-hover:text-amber-300 transition-colors">
                          {cow.name}
                        </h3>
                        <p className="text-xs text-stone-300 mt-1 line-clamp-2 leading-relaxed">
                          {cow.description}
                        </p>
                      </div>

                      {/* Specs Grid */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-stone-950/70 p-2.5 rounded-xl border border-stone-800">
                          <span className="text-[10px] text-stone-400 block">Live Weight</span>
                          <span className="font-bold text-stone-200">{cow.weightKg} kg</span>
                        </div>
                        <div className="bg-indigo-950/70 p-2.5 rounded-xl border border-periwinkle">
                          <span className="text-[10px] text-periwinkle-light block font-semibold">Health Clearance</span>
                          <span className="font-bold text-periwinkle text-[11px]">Vaccinated & PPR Dewormed</span>
                        </div>
                      </div>

                      <div className="bg-emerald-950/50 p-2.5 rounded-xl border border-emerald-500/30 text-xs text-stone-300 flex items-center justify-between">
                        <span>Price in Ghana Cedi (GHS):</span>
                        <span className="font-serif text-lg font-black text-amber-400">
                          GHS {cow.priceGHS.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="p-5 pt-0 grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => setActiveModalCow(cow)}
                      className="bg-stone-800/80 hover:bg-stone-700 text-amber-300 border border-stone-700 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-4 h-4 text-amber-400" />
                      <span>View Specs</span>
                    </button>

                    <button
                      onClick={() => onAddToCart(cow)}
                      className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg transition-all"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Quote</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Bottom Fixed Back to Home Action Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-lg w-full px-4">
        <div className="bg-[#04281b]/95 backdrop-blur-xl border-2 border-amber-500/60 rounded-2xl p-3 shadow-2xl flex items-center justify-between gap-3">
          <div className="text-xs text-stone-200">
            <span className="font-bold text-amber-400 block">REKZ FARM Ghana</span>
            <span className="text-[10px] text-stone-400">Shai Osudoku Cattle Pastures</span>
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

      {/* Detailed Cow Modal View */}
      {activeModalCow && (
        <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-[#021810] border-2 border-amber-500/50 rounded-3xl max-w-2xl w-full p-6 space-y-6 relative max-h-[90vh] overflow-y-auto text-stone-100 shadow-2xl">
            <button
              onClick={() => setActiveModalCow(null)}
              className="absolute top-4 right-4 bg-stone-900 text-stone-300 hover:text-white p-2 rounded-full border border-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border border-amber-400 bg-stone-900 shrink-0">
                <img src={activeModalCow.image} alt={activeModalCow.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                  {activeModalCow.localBreedName}
                </span>
                <h3 className="font-serif text-2xl font-black text-amber-400">
                  {activeModalCow.name}
                </h3>
              </div>
            </div>

            <div className="relative h-64 rounded-2xl overflow-hidden border border-stone-800">
              <img src={activeModalCow.image} alt={activeModalCow.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-amber-500 text-stone-950 font-black text-xs px-3 py-1 rounded-full">
                {activeModalCow.inStockQuantity} Available on Farm
              </div>
            </div>

            <p className="text-sm text-stone-300 leading-relaxed">
              {activeModalCow.description}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-stone-900 p-3 rounded-xl border border-stone-800">
                <div className="text-stone-400 text-[10px]">Live Body Weight</div>
                <div className="font-bold text-amber-400 text-sm">{activeModalCow.weightKg} kg</div>
              </div>
              <div className="bg-stone-900 p-3 rounded-xl border border-stone-800">
                <div className="text-stone-400 text-[10px]">Price (GHS)</div>
                <div className="font-bold text-emerald-400 text-sm">GHS {activeModalCow.priceGHS.toLocaleString()}</div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-bold text-amber-300">Key Features & Characteristics:</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-300">
                {activeModalCow.keyFeatures.map((feat, i) => (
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
                  onAddToCart(activeModalCow);
                  setActiveModalCow(null);
                }}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-extrabold py-3 rounded-xl text-sm shadow-xl flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add This Cattle to Inquiry Quote</span>
              </button>

              <a
                href={`https://wa.me/233544667933?text=Hello%20REKZ%20Farm,%20I%20am%20interested%20in%20purchasing%20${encodeURIComponent(activeModalCow.name)}%20(GHS%20${activeModalCow.priceGHS}).`}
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
