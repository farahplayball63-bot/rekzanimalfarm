import React, { useEffect, useRef, useState } from 'react';
import { FARM_INFO } from '../data/livestockData';
import { MapPin, Phone, Mail, Navigation, Calendar, Clock, CheckCircle2, ExternalLink } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export const InteractiveMap: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [visitSubmitted, setVisitSubmitted] = useState(false);
  const [visitForm, setVisitForm] = useState({
    name: '',
    phone: '',
    visitDate: '',
    visitorsCount: '1',
    interest: 'cows_and_sheep',
  });

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    // Coordinates for Shai Osudoku District (Mangochonya Agomeda), Greater Accra Region, Ghana
    const lat = FARM_INFO.coordinates.lat;
    const lng = FARM_INFO.coordinates.lng;

    const map = L.map(mapContainerRef.current).setView([lat, lng], 12);

    // OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    // Custom farm icon
    const customIcon = L.divIcon({
      className: 'custom-farm-marker',
      html: `
        <div style="background-color: #f59e0b; color: #0c0a09; width: 42px; height: 42px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.5); border: 2px solid #ffffff;">
          🌾
        </div>
      `,
      iconSize: [42, 42],
      iconAnchor: [21, 21],
    });

    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

    const popupContent = `
      <div style="font-family: sans-serif; padding: 4px; max-width: 230px; color: #1c1917;">
        <h3 style="margin: 0 0 4px; font-weight: bold; font-size: 14px; color: #78350f;">REKZ FARM</h3>
        <p style="margin: 0 0 6px; font-size: 12px; color: #44403c;">150+ Acre Livestock & Agriculture Farm</p>
        <p style="margin: 0; font-size: 11px; color: #047857; font-weight: 600;">📍 Mangochonya Agomeda, Shai Osudoku District, Ghana</p>
        <div style="margin-top: 8px;">
          <a href="${FARM_INFO.googleMapsUrl}" target="_blank" style="display: inline-block; background: #059669; color: white; text-decoration: none; padding: 5px 12px; border-radius: 6px; font-size: 11px; font-weight: bold;">Open REKZ Farm Location on Google Maps</a>
        </div>
      </div>
    `;

    marker.bindPopup(popupContent).openPopup();

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitSubmitted(true);
    setTimeout(() => {
      setVisitSubmitted(false);
      setVisitForm({ name: '', phone: '', visitDate: '', visitorsCount: '1', interest: 'cows_and_sheep' });
    }, 6000);
  };

  const googleMapsUrl = FARM_INFO.googleMapsUrl;

  return (
    <section id="location" className="py-16 bg-emerald-950/5 text-stone-900 border-b border-emerald-900/10 backdrop-blur-md relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-900/10 text-emerald-800 border border-emerald-800/30 px-4 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
            <span className="font-bold text-amber-700">REKZ FARM</span>
            <span className="text-amber-500/50">•</span>
            <span>📍 Google Maps Reference & Location</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#043323] tracking-tight">
            Visit REKZ Farm Location in Shai Osudoku District
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-medium">
            Located in <strong>Shai Osudoku District</strong> (Mangochonya Agomeda), Greater Accra Region, Ghana. Click below to open direct Google Maps location.
          </p>
          
          <div className="flex items-center justify-center gap-3 pt-2">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold px-5 py-2.5 rounded-xl text-sm shadow-lg transition-all"
            >
              <Navigation className="w-4 h-4" />
              <span>Open Exact Location on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Map & Directions Box */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Interactive Leaflet Map Canvas */}
            <div className="relative rounded-2xl overflow-hidden border border-amber-800/40 shadow-2xl bg-stone-900 h-[380px] sm:h-[440px]">
              <div ref={mapContainerRef} className="w-full h-full z-10" />
              
              {/* Overlay Badge */}
              <div className="absolute top-3 right-3 z-[400] bg-stone-950/90 backdrop-blur border border-stone-800 p-2.5 rounded-xl shadow text-xs">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open in Google Maps App</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Location Facts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <a
                href={FARM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-stone-900 p-4 rounded-xl border border-amber-500/30 hover:border-amber-400 space-y-1 block transition-colors"
              >
                <div className="font-bold text-amber-400 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-400" /> Farm Address (Google Map)
                </div>
                <div className="text-stone-200 font-semibold underline">Shai Osudoku District Location</div>
                <div className="text-stone-400">Mangochonya Agomeda, Greater Accra Region</div>
              </a>

              <div className="bg-stone-900 p-4 rounded-xl border border-stone-800 space-y-1">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-400" /> Visiting Hours & Direct Call
                </div>
                <div className="text-stone-300">Mon - Sat: 7:00 AM - 5:30 PM</div>
                <a href={`tel:${FARM_INFO.phoneNumbers[0]}`} className="text-amber-400 font-bold block hover:underline">
                  Hotline: {FARM_INFO.phoneNumbers[0]}
                </a>
              </div>
            </div>

          </div>

          {/* Book Farm Visit Form */}
          <div className="lg:col-span-5 bg-stone-900 p-6 sm:p-8 rounded-2xl border border-amber-800/40 shadow-2xl space-y-6">
            
            <div className="border-b border-stone-800 pb-4">
              <h3 className="font-serif text-2xl font-bold text-amber-400 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-emerald-400" />
                <span>Schedule a Farm Visit</span>
              </h3>
              <p className="text-xs text-stone-300 mt-1">
                Inspect local cows, rams, goats, or discuss farm setup with our agricultural team.
              </p>
            </div>

            {visitSubmitted ? (
              <div className="bg-emerald-950/80 border border-emerald-500/50 p-6 rounded-xl text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="font-serif text-lg font-bold text-stone-100">Visit Request Sent!</h4>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Thank you, <strong>{visitForm.name || 'Friend'}</strong>. Our farm manager in Shai Osudoku District will call you shortly at <strong>{visitForm.phone}</strong> to confirm your arrival date.
                </p>
                <div className="text-[11px] text-amber-400 font-semibold pt-2">
                  Emergency Line: {FARM_INFO.phoneNumbers[0]}
                </div>
              </div>
            ) : (
              <form onSubmit={handleVisitSubmit} className="space-y-4 text-xs">
                
                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kwame Mensah"
                    value={visitForm.name}
                    onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+233 24 000 0000"
                      value={visitForm.phone}
                      onChange={(e) => setVisitForm({ ...visitForm, phone: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      value={visitForm.visitDate}
                      onChange={(e) => setVisitForm({ ...visitForm, visitDate: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">No. of Visitors</label>
                    <select
                      value={visitForm.visitorsCount}
                      onChange={(e) => setVisitForm({ ...visitForm, visitorsCount: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="1">1 Person</option>
                      <option value="2-4">2 - 4 People</option>
                      <option value="5-10">5 - 10 Group</option>
                      <option value="10+">10+ Bus Group</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Primary Interest</label>
                    <select
                      value={visitForm.interest}
                      onChange={(e) => setVisitForm({ ...visitForm, interest: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="cows_and_sheep">Local Cows & Sheep Purchase</option>
                      <option value="fattening">Animal Fattening Service</option>
                      <option value="breeding">Breeding Stock Purchase</option>
                      <option value="consulting">Farm Setup Consulting</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 rounded-xl transition-all shadow-lg shadow-amber-500/20 text-sm mt-2"
                >
                  Confirm Visit Reservation
                </button>

              </form>
            )}

            {/* Direct Phone & Email List */}
            <div className="pt-4 border-t border-stone-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-stone-300">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Call Us: <strong>+233 54 466 7933</strong> / <strong>+233 55 820 3056</strong></span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Email: <strong>Rekzanimalfarm@gmail.com</strong></span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
