import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldAlert, X, MapPin, Phone, Clock, Navigation2,
  AlertTriangle, HeartPulse, Stethoscope, ChevronRight
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const emergencyClinics = [
  {
    id: 1,
    name: 'VetCare Emergency & Critical Care',
    address: '450 Healthcare Ave, Downtown SF',
    phone: '+1 (800) 555-VET1',
    distance: '0.8 km',
    eta: '4 min',
    status: 'Open 24/7',
    specialties: ['Small Animals', 'Surgery', 'ICU'],
    lat: 37.7760, lng: -122.4220,
    rating: 4.9,
  },
  {
    id: 2,
    name: 'Mission Bay Animal Emergency Hospital',
    address: '88 Veterinary Row, Mission Bay',
    phone: '+1 (800) 555-8300',
    distance: '1.4 km',
    eta: '7 min',
    status: 'Open 24/7',
    specialties: ['All Species', 'Trauma', 'Toxicology'],
    lat: 37.7700, lng: -122.4200,
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Bay Area Livestock Emergency Services',
    address: '200 Farmway Blvd, South Bay',
    phone: '+1 (800) 555-6200',
    distance: '2.1 km',
    eta: '11 min',
    status: 'On-Call 24/7',
    specialties: ['Cattle', 'Equine', 'Poultry'],
    lat: 37.7680, lng: -122.4190,
    rating: 4.7,
  },
];

const emergencyIcon = L.divIcon({
  className: '',
  html: `<div style="width:36px;height:36px;background:#EF4444;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 4px 14px rgba(239,68,68,0.5);">
    <span style="font-size:18px">🏥</span>
  </div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

export const EmergencyVetModal = () => {
  const { showEmergencyModal, setShowEmergencyModal, notify } = useApp();
  const [calling, setCalling] = useState(null);

  if (!showEmergencyModal) return null;

  const handleCall = (clinic) => {
    setCalling(clinic.id);
    notify(`Calling ${clinic.name}...`, 'info');
    setTimeout(() => setCalling(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="glass-card w-full max-w-3xl rounded-3xl border border-rose-500/40 shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '92dvh' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-rose-500/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/25 flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-rose-400 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Emergency Vet Locator
              </h3>
              <p className="text-[10px] text-rose-300 font-semibold">
                Nearest 24/7 emergency clinics — GPS-sorted
              </p>
            </div>
          </div>
          <button onClick={() => setShowEmergencyModal(false)} className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Emergency Alert Banner */}
        <div className="px-6 py-3 bg-rose-500/15 border-b border-rose-500/20 flex items-start gap-3 shrink-0">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-extrabold text-rose-300">If your pet is in immediate danger</p>
            <p className="text-gray-400 mt-0.5">
              Stay calm, keep the animal warm and still. For poisoning, do not induce vomiting unless instructed by a vet. 
              Call the nearest clinic while en route.
            </p>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 scrollbar-none">
          {/* Map */}
          <div className="h-[240px] shrink-0">
            <MapContainer
              center={[37.7720, -122.4205]}
              zoom={14}
              className="h-full w-full"
              zoomControl={false}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap" />
              {/* User location */}
              <Circle center={[37.7749, -122.4194]} radius={120} pathOptions={{ color: '#E5B869', fillColor: '#E5B869', fillOpacity: 0.2 }} />
              {emergencyClinics.map((clinic) => (
                <Marker key={clinic.id} position={[clinic.lat, clinic.lng]} icon={emergencyIcon}>
                  <Popup>
                    <div className="text-xs p-1">
                      <strong>{clinic.name}</strong><br />
                      {clinic.address}<br />
                      <span className="text-green-600 font-bold">{clinic.status}</span>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Clinic Cards */}
          <div className="p-5 space-y-3">
            {emergencyClinics.map((clinic, idx) => (
              <div
                key={clinic.id}
                className={`rounded-2xl p-4 border transition-all ${
                  idx === 0
                    ? 'glass-card border-rose-500/40 bg-rose-500/5'
                    : 'glass-card border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-white">{clinic.name}</h4>
                      {idx === 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/30 text-rose-300 text-[9px] font-extrabold">CLOSEST</span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-extrabold border border-emerald-500/30">
                        {clinic.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mt-1.5 text-[11px] text-gray-400 flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-rose-400" />{clinic.address}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mt-1.5 text-[11px] flex-wrap">
                      <span className="flex items-center gap-1 text-[#E5B869] font-bold">
                        <Navigation2 className="w-3 h-3" />{clinic.distance}
                      </span>
                      <span className="flex items-center gap-1 text-amber-400 font-bold">
                        <Clock className="w-3 h-3" />ETA: {clinic.eta}
                      </span>
                    </div>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {clinic.specialties.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-full bg-white/8 text-[9px] font-bold text-gray-300 border border-white/10">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 shrink-0">
                    <a
                      href={`tel:${clinic.phone}`}
                      onClick={() => handleCall(clinic)}
                      className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                        idx === 0
                          ? 'bg-rose-500 text-white hover:bg-rose-600 shadow-[0_0_16px_rgba(239,68,68,0.4)]'
                          : 'bg-white/8 border border-white/15 text-white hover:border-white/30'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {calling === clinic.id ? 'Calling…' : 'Call Now'}
                    </a>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(clinic.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/5 border border-white/10 text-gray-300 hover:text-white transition"
                    >
                      <Navigation2 className="w-3.5 h-3.5" />
                      Directions
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* First Aid Tips */}
          <div className="mx-5 mb-5 glass-card rounded-2xl p-4 border border-amber-500/25 bg-amber-500/5">
            <p className="text-xs font-extrabold text-amber-300 mb-3 flex items-center gap-2">
              <HeartPulse className="w-4 h-4" /> Emergency First Aid Tips (While en route to clinic)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-gray-400">
              {[
                { tip: 'Choking', action: 'Keep mouth closed. Do NOT reach in. Drive to ER immediately.' },
                { tip: 'Poisoning', action: 'Do NOT induce vomiting. Bring packaging of ingested substance.' },
                { tip: 'Seizure', action: 'Clear the area. Do NOT restrain. Time the seizure duration.' },
                { tip: 'Bleeding', action: 'Apply firm pressure with a clean cloth. Do NOT remove the cloth.' },
                { tip: 'Heatstroke', action: 'Move to shade. Apply cool (not cold) wet towels. Hydrate slowly.' },
                { tip: 'Fracture', action: 'Immobilize limb with a makeshift splint. Minimize movement.' },
              ].map(({ tip, action }) => (
                <div key={tip} className="flex items-start gap-2">
                  <ChevronRight className="w-3 h-3 text-amber-400 mt-0.5 shrink-0" />
                  <span><span className="font-bold text-white">{tip}:</span> {action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
