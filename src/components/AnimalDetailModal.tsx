import React from 'react';
import { LivestockItem } from '../types';
import { X, CheckCircle2, ShieldCheck, Scale, MapPin, ShoppingBag, Heart, Phone } from 'lucide-react';

interface AnimalDetailModalProps {
  animal: LivestockItem | null;
  onClose: () => void;
  onAddToCart: (animal: LivestockItem) => void;
}

export const AnimalDetailModal: React.FC<AnimalDetailModalProps> = ({
  animal,
  onClose,
  onAddToCart,
}) => {
  if (!animal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#021810] border border-amber-600/40 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl text-stone-100 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-amber-600/30 flex items-center justify-between bg-[#01140d]">
          <div>
            <span className="text-xs uppercase font-bold text-amber-400">{animal.typeLabel}</span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">{animal.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1.5 rounded-lg hover:bg-stone-800"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Main Image */}
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-stone-800 bg-stone-950">
            <img
              src={animal.image}
              alt={animal.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 left-3 bg-stone-900/90 text-emerald-400 font-bold text-xs px-3 py-1 rounded-lg border border-emerald-500/30">
              {animal.localBreedName}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="font-serif font-bold text-stone-100 text-base">Breed Profile & Description</h4>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {animal.description}
            </p>
          </div>

          {/* Key Features Grid */}
          <div className="space-y-2">
            <h4 className="font-serif font-bold text-stone-100 text-sm">Key Attributes & Benefits</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {animal.keyFeatures.map((feat, i) => (
                <div key={i} className="bg-stone-950 p-2.5 rounded-xl border border-stone-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-stone-300">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Specifications Table */}
          <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-3 text-xs">
            <h4 className="font-serif font-bold text-amber-400 text-xs uppercase tracking-wider">
              Technical Farm Specs
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <span className="text-stone-400 block">Est. Live Weight</span>
                <strong className="text-stone-100 font-bold text-sm">{animal.weightKg} kg</strong>
              </div>
              <div>
                <span className="text-stone-400 block">Age</span>
                <strong className="text-stone-100 font-bold text-sm">{animal.ageMonths} Months</strong>
              </div>
              <div>
                <span className="text-stone-400 block">Diet</span>
                <span className="text-emerald-300 font-medium">{animal.diet}</span>
              </div>
              <div>
                <span className="text-stone-400 block">Health Inspection</span>
                <span className="text-emerald-300 font-medium">{animal.healthStatus}</span>
              </div>
              <div>
                <span className="text-stone-400 block">Farm Origin</span>
                <span className="text-stone-200">{animal.originLocation}</span>
              </div>
              <div>
                <span className="text-stone-400 block">In Stock</span>
                <strong className="text-emerald-400 font-bold">{animal.inStockQuantity} Units</strong>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer / Action */}
        <div className="p-4 sm:p-5 border-t border-amber-600/30 bg-[#01140d] flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs text-stone-400 block">Estimated Price</span>
            <span className="font-serif text-2xl font-bold text-amber-400">
              GH₵ {animal.priceGHS.toLocaleString()}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://wa.me/233544667933?text=Hello%20REKZ%20Farm,%20I%20am%20interested%20in%20inquiring%20about%20${encodeURIComponent(animal.name)}%20(Price:%20GH₵${animal.priceGHS.toLocaleString()}).`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow flex items-center gap-1.5"
            >
              💬 Inquire via WhatsApp
            </a>

            <a
              href="tel:+233544667933"
              className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" /> Call Us Directly
            </a>

            <button
              onClick={() => {
                onAddToCart(animal);
                onClose();
              }}
              className="bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Add Quote
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
