import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CowsSpecialSection } from './components/CowsSpecialSection';
import { SheepSpecialSection } from './components/SheepSpecialSection';
import { DedicatedCowsPage } from './components/DedicatedCowsPage';
import { DedicatedSheepPage } from './components/DedicatedSheepPage';
import { FarmServices } from './components/FarmServices';
import { TeamSection } from './components/TeamSection';
import { InteractiveMap } from './components/InteractiveMap';
import { AiLivestockAdvisor } from './components/AiLivestockAdvisor';
import { InquiryDrawer } from './components/InquiryDrawer';
import { AnimalDetailModal } from './components/AnimalDetailModal';
import { FloatingContactWidget } from './components/FloatingContactWidget';
import { Footer } from './components/Footer';
import { LIVESTOCK_CATALOG, TESTIMONIALS, REZK_FARM_LOGO_IMG, REKZ_FARM_CIRCULAR_LOGO_IMG } from './data/livestockData';
import { LivestockItem, InquiryItem, FarmService } from './types';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [currentView, setCurrentView] = useState<'home' | 'leadership' | 'cows-page' | 'sheep-page'>('home');
  const [cartItems, setCartItems] = useState<InquiryItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState<LivestockItem | null>(null);
  const [serviceModal, setServiceModal] = useState<FarmService | null>(null);
  const [serviceBooked, setServiceBooked] = useState(false);
  const [serviceForm, setServiceForm] = useState({ name: '', phone: '', notes: '' });

  // Filter cattle and small ruminants (sheep & goats) items
  const cowsList = LIVESTOCK_CATALOG.filter((item) => item.category === 'cows');
  const sheepList = LIVESTOCK_CATALOG.filter((item) => item.category === 'sheep' || item.category === 'goats');

  const handleAddToCart = (animal: LivestockItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.livestock.id === animal.id);
      if (existing) {
        return prev.map((i) =>
          i.livestock.id === animal.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          livestock: animal,
          quantity: 1,
          selectedPurpose: 'live_delivery',
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.livestock.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as InquiryItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.livestock.id !== id));
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'team') {
      setCurrentView('leadership');
      setActiveSection('team');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === 'cows') {
      setCurrentView('cows-page');
      setActiveSection('cows');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === 'sheep') {
      setCurrentView('sheep-page');
      setActiveSection('sheep');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentView('home');
    setActiveSection(sectionId);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleBookServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setServiceBooked(true);
    setTimeout(() => {
      setServiceBooked(false);
      setServiceModal(null);
      setServiceForm({ name: '', phone: '', notes: '' });
    }, 5000);
  };

  return (
    <div className="relative min-h-screen bg-[#f4f7f4] text-stone-900 font-sans antialiased selection:bg-amber-500 selection:text-stone-950">
      
      {/* Fixed Full-Page Arabic REZK FARM Logo Watermark Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-25 bg-center bg-no-repeat bg-contain filter drop-shadow-[0_0_100px_rgba(4,120,87,0.35)]"
        style={{
          backgroundImage: `url(${REZK_FARM_LOGO_IMG})`,
          backgroundAttachment: 'fixed',
          backgroundSize: 'min(90vw, 850px)'
        }}
      />

      <div className="relative z-10">
        {/* Top Header */}
        <Header
          cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
          onOpenCart={() => setIsCartOpen(true)}
          onNavigate={handleNavigate}
          activeSection={activeSection}
        />

        {currentView === 'cows-page' ? (
          /* Separate Dedicated Page for Cattle & Cows */
          <DedicatedCowsPage
            cowsList={cowsList}
            onBackToMenu={() => handleNavigate('hero')}
            onAddToCart={handleAddToCart}
            onSelectCow={(cow) => setSelectedAnimal(cow)}
          />
        ) : currentView === 'sheep-page' ? (
          /* Separate Dedicated Page for Sheep & Goats */
          <DedicatedSheepPage
            sheepList={sheepList}
            onBackToMenu={() => handleNavigate('hero')}
            onAddToCart={handleAddToCart}
            onSelectSheep={(sheep) => setSelectedAnimal(sheep)}
          />
        ) : currentView === 'leadership' ? (
          /* Separate Page for Farm Leadership */
          <div className="relative min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
            {/* Fixed Watermark Logo Background */}
            <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
              <img
                src={REKZ_FARM_CIRCULAR_LOGO_IMG}
                alt="REKZ FARM Watermark Logo"
                className="w-[85vw] max-w-[750px] h-auto object-contain opacity-30 filter blur-[0.5px] select-none"
              />
            </div>

            <div className="relative z-10 bg-[#021810]/85 backdrop-blur-xl border-2 border-amber-500/40 rounded-3xl p-6 sm:p-10 text-stone-100 shadow-2xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-amber-500/30 pb-6 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-blue-950/60 text-blue-200 border border-blue-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                    <span>REKZ FARM</span>
                    <span className="text-blue-300">•</span>
                    <span className="text-blue-200">Shai Osudoku</span>
                  </div>
                  <h1 className="font-serif text-3xl sm:text-5xl font-black text-amber-400 tracking-tight">
                    Farm Leadership & Management
                  </h1>
                  <p className="text-stone-300 text-sm sm:text-base mt-2 max-w-2xl font-light">
                    Meet the management team overseeing REKZ FARM's 150+ acres pasture, livestock breeding, and fattening facilities in Shai Osudoku District, Ghana.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setCurrentView('home');
                    setActiveSection('hero');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold px-5 py-3 rounded-2xl text-xs sm:text-sm shadow-xl transition-all flex items-center gap-2 shrink-0 hover:scale-105 active:scale-95"
                >
                  <span>← Back to Home</span>
                </button>
              </div>

              <TeamSection />
            </div>
          </div>
        ) : (
          /* Homepage View */
          <>
            {/* Hero Section */}
            <Hero
              onExploreClick={() => handleNavigate('cows')}
              onServicesClick={() => handleNavigate('services')}
              onAiClick={() => handleNavigate('ai-advisor')}
            />

            {/* Main Content Area */}
            <main className="space-y-0">
              
              {/* Cows & Cattle Special Section */}
              <CowsSpecialSection
                cowsList={cowsList}
                onSelectCow={(cow) => setSelectedAnimal(cow)}
                onAddToCart={handleAddToCart}
              />

              {/* Sheep & Rams Special Section */}
              <SheepSpecialSection
                sheepList={sheepList}
                onSelectSheep={(sheep) => setSelectedAnimal(sheep)}
                onAddToCart={handleAddToCart}
              />

              {/* Farm Services & Fattening */}
              <FarmServices
                onBookConsultation={(service) => setServiceModal(service)}
              />

              {/* Client Testimonials Section */}
              <section className="py-16 bg-white/60 text-stone-900 border-b border-emerald-900/10 backdrop-blur-md relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
                  <div className="text-center max-w-2xl mx-auto space-y-3">
                    <div className="inline-flex items-center gap-1.5 bg-blue-900/8 text-blue-800 border border-blue-800/20 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                      <span className="font-bold text-blue-700">REKZ FARM</span>
                      <span className="text-blue-500/50">•</span>
                      <span className="text-blue-800 font-bold">Shai Osudoku</span>
                    </div>
                    <h2 className="font-serif text-3xl font-extrabold text-[#043323]">
                      Trusted by Farmers & Festive Buyers across Ghana
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((t, index) => (
                      <div
                        key={index}
                        className="bg-white p-6 rounded-2xl border-2 border-emerald-900/15 space-y-4 shadow-xl relative"
                      >
                        <Quote className="w-8 h-8 text-amber-500/30 absolute top-4 right-4" />
                        
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>

                        <p className="text-xs sm:text-sm text-stone-700 italic leading-relaxed font-medium">
                          "{t.quote}"
                        </p>

                        <div className="border-t border-stone-200 pt-3 flex items-center justify-between text-xs">
                          <span className="font-extrabold text-stone-900">{t.author}</span>
                          <span className="text-emerald-700 text-[11px] font-bold">{t.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Interactive Map & Shai Osudoku Location */}
              <InteractiveMap />

              {/* AI Livestock & Agriculture Advisor */}
              <AiLivestockAdvisor />

            </main>
          </>
        )}

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />

        {/* Floating WhatsApp & Call Direct Buttons */}
        <FloatingContactWidget />
      </div>

      {/* Cart & Quote Inquiry Drawer */}
      <InquiryDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Animal Detail Modal */}
      <AnimalDetailModal
        animal={selectedAnimal}
        onClose={() => setSelectedAnimal(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Service Consultation Modal */}
      {serviceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm">
          <div className="bg-stone-900 border border-amber-800/40 rounded-2xl max-w-lg w-full p-6 shadow-2xl text-stone-100 space-y-5">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <h3 className="font-serif text-xl font-bold text-amber-400">{serviceModal.title}</h3>
              <button
                onClick={() => setServiceModal(null)}
                className="text-stone-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {serviceBooked ? (
              <div className="bg-emerald-950/80 border border-emerald-500/50 p-6 rounded-xl text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="font-serif text-lg font-bold text-stone-100">Service Request Received!</h4>
                <p className="text-xs text-stone-300">
                  Thank you, <strong>{serviceForm.name}</strong>. REKZ Farm managers in Shai Osudoku District will reach you at <strong>{serviceForm.phone}</strong> regarding <strong>{serviceModal.title}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookServiceSubmit} className="space-y-4 text-xs">
                <p className="text-stone-300 text-xs leading-relaxed">{serviceModal.fullDesc}</p>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ama Osei"
                    value={serviceForm.name}
                    onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+233 24 000 0000"
                    value={serviceForm.phone}
                    onChange={(e) => setServiceForm({ ...serviceForm, phone: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Details / Number of Animals</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Want to board 10 rams for fattening for 60 days..."
                    value={serviceForm.notes}
                    onChange={(e) => setServiceForm({ ...serviceForm, notes: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setServiceModal(null)}
                    className="bg-stone-800 hover:bg-stone-700 text-stone-300 px-4 py-2 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-2 rounded-xl shadow"
                  >
                    Send Service Inquiry
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
