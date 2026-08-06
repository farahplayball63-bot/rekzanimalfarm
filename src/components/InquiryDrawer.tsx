import React, { useState } from 'react';
import { InquiryItem, QuoteFormData } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, Send, CheckCircle2, Phone, MessageSquare, Truck } from 'lucide-react';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: InquiryItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const InquiryDrawer: React.FC<InquiryDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [inquiryCode, setInquiryCode] = useState('');
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    phone: '',
    email: '',
    location: '',
    eventDate: '',
    specialInstructions: '',
    deliveryMethod: 'pickup',
  });

  if (!isOpen) return null;

  const totalGHS = items.reduce((acc, item) => acc + item.livestock.priceGHS * item.quantity, 0);

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          items: items.map(i => ({ name: i.livestock.name, qty: i.quantity, price: i.livestock.priceGHS })),
          location: formData.location,
          notes: formData.specialInstructions,
        }),
      });

      const data = await res.json();
      setInquiryCode(data.inquiryId || 'GH-' + Math.floor(100000 + Math.random() * 900000));
      setSubmitted(true);
      onClearCart();
    } catch (err) {
      console.error('Inquiry submission error:', err);
      setInquiryCode('GH-' + Math.floor(100000 + Math.random() * 900000));
      setSubmitted(true);
      onClearCart();
    }
  };

  const handleWhatsAppSend = () => {
    const text = `Hello REKZ Farm Ghana! I would like to place an inquiry for:\n${items
      .map((i) => `- ${i.quantity}x ${i.livestock.name} (GH₵ ${i.livestock.priceGHS.toLocaleString()})`)
      .join('\n')}\n\nEstimated Total: GH₵ ${totalGHS.toLocaleString()}\nName: ${formData.fullName}\nPhone: ${formData.phone}\nLocation: ${formData.location}`;
    const url = `https://wa.me/233544667933?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-[#021810] border-l border-amber-600/40 h-full flex flex-col justify-between shadow-2xl text-stone-100">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-amber-600/30 flex items-center justify-between bg-[#01140d]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h3 className="font-serif font-bold text-lg text-stone-100">Livestock Quote Inquiry</h3>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {submitted ? (
            <div className="bg-emerald-950/80 border border-emerald-500/50 p-6 rounded-2xl text-center space-y-4 my-auto">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h4 className="font-serif text-xl font-bold text-stone-100">Inquiry Received!</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                Reference ID: <strong className="text-amber-400">{inquiryCode}</strong>
              </p>
              <p className="text-xs text-stone-300">
                Our sales representative will call you at <strong>{formData.phone || 'your phone number'}</strong> within 2 hours to finalize delivery schedule and payment options.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-2.5 rounded-xl text-xs"
                >
                  Done
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center mx-auto text-stone-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-lg font-bold text-stone-300">Your Quote Bag is Empty</h4>
              <p className="text-xs text-stone-400 max-w-xs mx-auto">
                Browse our local cows (White Fulani, Gudali) and sheep (Sahelian, Djallonke) and click "Add Quote" to estimate costs.
              </p>
            </div>
          ) : (
            <>
              {/* Added Items List */}
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-wider font-bold text-amber-400">Selected Livestock</div>
                {items.map((item) => (
                  <div
                    key={item.livestock.id}
                    className="bg-stone-950 p-3.5 rounded-xl border border-stone-800 flex items-center justify-between gap-3"
                  >
                    <img
                      src={item.livestock.image}
                      alt={item.livestock.name}
                      className="w-14 h-14 rounded-lg object-cover shrink-0 border border-stone-800"
                      referrerPolicy="no-referrer"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-xs text-stone-100 truncate">{item.livestock.name}</div>
                      <div className="text-[11px] text-emerald-400">{item.livestock.localBreedName}</div>
                      <div className="text-xs font-bold text-amber-400 mt-1">
                        GH₵ {(item.livestock.priceGHS * item.quantity).toLocaleString()}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-1.5 bg-stone-900 px-2 py-1 rounded-lg border border-stone-800">
                      <button
                        onClick={() => onUpdateQuantity(item.livestock.id, -1)}
                        className="text-stone-400 hover:text-white p-0.5"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold text-stone-100 min-w-[18px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.livestock.id, 1)}
                        className="text-stone-400 hover:text-white p-0.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.livestock.id)}
                      className="text-rose-400 hover:text-rose-300 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Form Input */}
              <form onSubmit={handleSubmitInquiry} className="space-y-3 border-t border-stone-800 pt-4 text-xs">
                <div className="text-xs uppercase tracking-wider font-bold text-emerald-400">Delivery & Contact Info</div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Samuel Annan"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+233 24 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Delivery City / Town *</label>
                    <input
                      type="text"
                      required
                      placeholder="Accra, Kasoa, Cape Coast..."
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Delivery / Service Method</label>
                  <select
                    value={formData.deliveryMethod}
                    onChange={(e) => setFormData({ ...formData, deliveryMethod: e.target.value as any })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="pickup">Farm Pickup in Mangochonya Agomeda</option>
                    <option value="farm_delivery">Truck Delivery to My Location in Ghana</option>
                    <option value="slaughter_and_deliver">Halal Slaughter & Portion Delivery</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Special Instructions (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Required for wedding on Sept 15th..."
                    value={formData.specialInstructions}
                    onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Subtotal */}
                <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 flex items-center justify-between text-sm">
                  <span className="text-stone-300 font-semibold">Estimated Quote:</span>
                  <span className="font-serif text-xl font-bold text-amber-400">
                    GH₵ {totalGHS.toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all text-xs flex items-center justify-center gap-1.5 shadow"
                  >
                    <MessageSquare className="w-4 h-4" /> Send WhatsApp
                  </button>

                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 rounded-xl transition-all text-xs flex items-center justify-center gap-1.5 shadow"
                  >
                    <Send className="w-4 h-4" /> Submit Web Quote
                  </button>
                </div>

              </form>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
