import React, { useState } from 'react';
import { Phone, MapPin, ShoppingBag, Menu, X, Sparkles, Sprout, Award, Users, Home, Info, HelpCircle } from 'lucide-react';
import { FARM_INFO, REZK_FARM_LOGO_IMG, REKZ_FARM_CIRCULAR_LOGO_IMG } from '../data/livestockData';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  onOpenLogoModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onNavigate,
  activeSection,
  onOpenLogoModal,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Reordered navigation to match requested layout
  const navItems = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'sheep', label: 'Sheep & Goats', icon: Sprout },
    { id: 'cows', label: 'Cattle & Cows', icon: Award },
    { id: 'services', label: 'Services & Fattening', icon: Info },
    { id: 'team', label: 'Farm Leadership', icon: Users },
    { id: 'ai-advisor', label: 'AI Farm Advisor', icon: Sparkles },
    { id: 'cart', label: 'Inquiry / Quote', icon: ShoppingBag },
  ];

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (id === 'cart') {
      onOpenCart();
    } else {
      onNavigate(id);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#04281b]/95 backdrop-blur-md text-stone-100 border-b border-amber-500/30 shadow-2xl relative">
      {/* Top Emergency & Announcement Bar (condensed; motto will appear once in brand) */}
      <div className="bg-[#021810] px-4 py-1.5 text-xs text-sky-200 border-b border-sky-500/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1.5 bg-sky-900/50 text-sky-200 px-3 py-0.5 rounded-full text-[11px] border border-sky-500/20 shadow-sm font-bold">
              <Sprout className="w-3.5 h-3.5 text-sky-300" /> REKZ FARM • 150+ Acres (Shai Osudoku District)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={FARM_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3 py-0.5 rounded-full font-bold text-[11px] transition-all shadow"
            >
              <span>💬 Inquire via WhatsApp</span>
            </a>
            <a
              href={`tel:${FARM_INFO.phoneNumbers[0]}`}
              className="flex items-center gap-1.5 hover:text-sky-200 transition-colors font-bold text-sky-200 text-[11px]"
            >
              <Phone className="w-3.5 h-3.5 text-sky-300" />
              <span>{FARM_INFO.phoneNumbers[0]}</span>
            </a>
            <span className="text-blue-500/30">|</span>
            <a
              href={FARM_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-sky-200 transition-colors text-sky-200 text-[11px]"
            >
              <MapPin className="w-3.5 h-3.5 text-sky-300" />
              <span className="hidden sm:inline">Visit REKZ Farm Location in Shai Osudoku District</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Name */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400 shadow-xl group-hover:scale-105 transition-transform bg-[#011a11] shrink-0">
              <img
                src={REKZ_FARM_CIRCULAR_LOGO_IMG}
                alt="REKZ FARM Logo"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="space-y-1">
                <span className="font-serif text-2xl font-black tracking-tight text-sky-300 group-hover:text-sky-200 transition-colors whitespace-nowrap">
                  REKZ FARM
                </span>
                <span className="text-[11px] text-sky-200 font-bold tracking-wider block">
                  ALLAH IS THE GREATEST
                </span>
              </div>
            </div>
          </button>

          {/* Right Action Bar with Inquiry Button and SINGLE Animated Hamburger Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-stone-950 font-extrabold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg shadow-slate-950/30 transition-all active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline whitespace-nowrap">Inquiry Quote</span>
              {cartCount > 0 && (
                <span className="bg-stone-950 text-blue-400 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border border-blue-400 shadow">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Animated Single Hamburger Menu Icon Button (Active on All Screens) */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="group relative flex items-center gap-2 bg-slate-950 hover:bg-slate-900 border-2 border-sky-500/30 hover:border-sky-400 text-sky-300 font-bold px-3.5 py-2.5 rounded-xl transition-all shadow-xl active:scale-95"
              aria-label="Toggle Navigation Menu"
            >
              <div className="relative w-6 h-6 flex flex-col justify-center items-center gap-1.5">
                <span
                  className={`w-6 h-0.5 bg-blue-400 rounded-full transition-all duration-300 origin-center ${
                    menuOpen ? 'rotate-45 translate-y-2 bg-blue-300' : ''
                  }`}
                />
                <span
                  className={`w-4 h-0.5 bg-blue-300 rounded-full transition-all duration-200 group-hover:w-6 ${
                    menuOpen ? 'opacity-0 scale-0' : ''
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-blue-400 rounded-full transition-all duration-300 origin-center ${
                    menuOpen ? '-rotate-45 -translate-y-2 bg-blue-300' : ''
                  }`}
                />
              </div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-300 hidden md:inline">
                {menuOpen ? 'Close' : 'Menu'}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Expanded Animated Menu Drawer Panel (Attached directly below header) */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 w-full bg-[#021810]/98 backdrop-blur-2xl border-b-2 border-blue-500/40 shadow-2xl max-h-[calc(100vh-90px)] overflow-y-auto z-50 p-4 sm:p-6 lg:p-8 animate-fadeIn">
          <div className="max-w-4xl mx-auto w-full space-y-6">
            <div className="flex items-center justify-between border-b border-blue-500/30 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-blue-400 bg-stone-900 shrink-0">
                  <img src={REKZ_FARM_CIRCULAR_LOGO_IMG} alt="REKZ FARM" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-black text-blue-400">
                    REKZ FARM Navigation
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 px-3 py-1.5 rounded-xl border border-blue-500/40 transition-all flex items-center gap-1.5 text-xs font-bold"
              >
                <span>Close Menu</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Nav Item Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                const isAi = item.id === 'ai-advisor';
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left p-4 rounded-2xl border transition-all flex items-center justify-between group ${
                      isActive
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-xl'
                        : isAi
                        ? 'bg-indigo-950/60 border-indigo-500/40 text-indigo-200 hover:bg-indigo-900/80 hover:border-indigo-400'
                        : 'bg-stone-900/80 border-stone-800 text-stone-200 hover:bg-emerald-950/80 hover:border-emerald-600/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${
                        isAi
                          ? 'bg-[#818cf8]/20 text-[#a5b4fc] border border-[#9bb2fd]/40'
                          : 'bg-emerald-900/50 text-emerald-300'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-serif font-bold text-base text-stone-100 group-hover:text-amber-300 transition-colors flex items-center gap-2">
                          <span>{item.label}</span>
                          {isAi && (
                            <span className="bg-[#7b92e5]/25 text-[#9bb2fd] text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-[#9bb2fd]/40">
                              New Accent
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-stone-400">
                          {item.id === 'hero' && 'Landing page & quick overview'}
                          {item.id === 'cows' && 'White Fulani, Gudali & WASH Cattle'}
                          {item.id === 'sheep' && 'Sahelian, Djallonke & West African Rams'}
                          {item.id === 'services' && 'Fattening pens & veterinary care'}
                          {item.id === 'team' && 'Leadership & farm managers'}
                          {item.id === 'ai-advisor' && 'Instant smart livestock advice'}
                          {item.id === 'cart' && 'View selected livestock & price quotes'}
                        </div>
                      </div>
                    </div>
                    <span className={isAi ? "text-[#9bb2fd] font-bold group-hover:translate-x-1 transition-transform" : "text-amber-400 font-bold group-hover:translate-x-1 transition-transform"}>→</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Contact & Info Bar in Drawer */}
            <div className="bg-[#01140d] border border-amber-600/30 p-4 rounded-2xl space-y-2 text-xs text-stone-300">
                <div className="font-serif font-bold text-blue-300 text-sm flex items-center justify-between">
                  <span>REKZ FARM • Shai Osudoku District</span>
                  <span className="text-blue-300 font-serif font-bold">Contact & Location</span>
                </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-300 pt-1">
                <a
                  href={`tel:${FARM_INFO.phoneNumbers[0]}`}
                  className="flex items-center gap-2 hover:text-amber-300"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call: {FARM_INFO.phoneNumbers[0]} / {FARM_INFO.phoneNumbers[1]}</span>
                </a>
                <a
                  href={FARM_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-emerald-300"
                >
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Google Map: Mangochonya Agomeda</span>
                </a>
              </div>
            </div>

            <div className="text-center text-xs text-stone-500 pt-2">
              © REKZ FARM GHANA • Classic Livestock & Agriculture
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

