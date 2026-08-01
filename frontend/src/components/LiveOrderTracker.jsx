import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  MapPin, Truck, Package, Clock, CheckCircle,
  Phone, MessageCircle, Star, Navigation2, Thermometer, Zap
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const deliveryIcon = (color = '#E5B869') => L.divIcon({
  className: '',
  html: `<div style="width:36px;height:36px;background:${color};border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
    <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#0B0F19' stroke-width='2.5'><path d='M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-1'/><path d='M16 17H8m0 0a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z'/></svg>
  </div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

const destIcon = L.divIcon({
  className: '',
  html: `<div style="width:32px;height:32px;background:#10B981;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 4px 12px rgba(16,185,129,0.5);"></div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const routeCoords = [
  [37.7700, -122.4150],
  [37.7715, -122.4163],
  [37.7728, -122.4176],
  [37.7738, -122.4186],
  [37.7749, -122.4194],
];

const statusSteps = [
  { key: 'Order Placed',       icon: Package,     color: 'text-[#E5B869]' },
  { key: 'Packed',             icon: Package,     color: 'text-sky-400' },
  { key: 'Out for Delivery',   icon: Truck,       color: 'text-amber-400', pulse: true },
  { key: 'Delivered',          icon: CheckCircle, color: 'text-emerald-400' },
];

export const LiveOrderTracker = () => {
  const { activeOrder } = useApp();
  const [agentPos, setAgentPos] = useState(routeCoords[0]);
  const [routeIdx, setRouteIdx] = useState(0);
  const [eta, setEta] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setRouteIdx((prev) => {
        const next = Math.min(prev + 1, routeCoords.length - 1);
        setAgentPos(routeCoords[next]);
        setEta((e) => Math.max(0, e - 2));
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentStatusIdx = 2; // Out for Delivery

  const logs = activeOrder?.logs || [
    { id: 1, status: 'Order Placed',     location_notes: 'Order verified and queued for packing',      updated_at: '2026-07-23T10:15:00Z' },
    { id: 2, status: 'Packed',           location_notes: 'Cold-chain insulated package sealed',          updated_at: '2026-07-23T10:28:00Z' },
    { id: 3, status: 'Out for Delivery', location_notes: 'Agent David en route — 1.2 km away',          updated_at: '2026-07-23T10:35:00Z' },
  ];

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-white/10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[10px] font-extrabold mb-2">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            LIVE ORDER TRACKING — GPS ACTIVE
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Track Your <span className="gold-gradient-text">Delivery</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">Order #{activeOrder?.id || '40982'} · Express 1-Hour Delivery</p>
        </div>

        {/* ETA Badge */}
        <div className="flex items-center gap-3 glass-card px-5 py-3 rounded-2xl border border-amber-500/30 bg-amber-500/5">
          <Clock className="w-6 h-6 text-amber-400 animate-pulse" />
          <div>
            <p className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>~{eta} min</p>
            <p className="text-[10px] text-amber-300 font-bold">Estimated Arrival</p>
          </div>
        </div>
      </div>

      {/* Status Stepper */}
      <div className="glass-card rounded-3xl p-6 border border-white/15 mb-6 overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-[#E5B869] to-emerald-500 transition-all duration-700"
            style={{ width: `${((currentStatusIdx + 1) / statusSteps.length) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {statusSteps.map((step, idx) => {
            const Icon = step.icon;
            const done = idx < currentStatusIdx;
            const active = idx === currentStatusIdx;
            return (
              <div key={step.key} className={`flex flex-col items-center text-center transition-all ${done || active ? 'opacity-100' : 'opacity-35'}`}>
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-2 transition-all ${
                  active ? `bg-amber-500/20 border-amber-500/60 ${step.color}` :
                  done   ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-400' :
                           'bg-white/5 border-white/15 text-gray-500'
                }`}>
                  <Icon className={`w-6 h-6 ${active && step.pulse ? 'animate-pulse' : ''}`} />
                </div>
                <p className={`text-[11px] font-bold ${active ? step.color : done ? 'text-emerald-400' : 'text-gray-500'}`}>
                  {step.key}
                </p>
                {active && <span className="text-[9px] text-amber-400 font-bold mt-0.5 animate-pulse">In Progress</span>}
                {done   && <span className="text-[9px] text-emerald-400 font-bold mt-0.5">Completed ✓</span>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* ── Map (col 3) ── */}
        <div className="lg:col-span-3 glass-card rounded-3xl border border-white/10 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Navigation2 className="w-5 h-5 text-[#E5B869]" />
              <span className="text-sm font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Real-Time Delivery Map</span>
            </div>
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-sky-400" />
              <span className="text-[10px] text-sky-300 font-bold">Cold Chain: 4°C ✓</span>
            </div>
          </div>
          <div className="h-[380px]">
            <MapContainer center={[37.7724, -122.417]} zoom={14} className="h-full w-full" zoomControl={false}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap" />
              <Polyline positions={routeCoords} color="#E5B869" weight={4} opacity={0.6} dashArray="8 4" />
              <Marker position={agentPos} icon={deliveryIcon('#E5B869')}>
                <Popup>
                  <div className="text-xs p-1">
                    <strong>David Miller — Agent #402</strong><br />
                    Status: Out for Delivery<br />
                    Speed: ~28 km/h
                  </div>
                </Popup>
              </Marker>
              <Marker position={routeCoords[routeCoords.length - 1]} icon={destIcon}>
                <Popup><div className="text-xs p-1">📍 Your Delivery Address<br />742 Evergreen Terrace, SF</div></Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>

        {/* ── Right Column ── */}
        <div className="lg:col-span-2 space-y-4">

          {/* Delivery Agent Card */}
          <div className="glass-card rounded-3xl p-5 border border-white/15">
            <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-widest mb-3">Your Delivery Agent</p>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E5B869] to-[#B7791F] flex items-center justify-center text-[#0B0F19] font-extrabold text-xl shrink-0">
                DM
              </div>
              <div>
                <p className="font-bold text-white text-base">{activeOrder?.delivery_agent_name || 'David Miller (Agent #402)'}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star className="w-3.5 h-3.5 text-[#E5B869] fill-[#E5B869]" />
                  <span className="text-[10px] text-gray-400 font-semibold">4.9 · 142 deliveries</span>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <Thermometer className="w-3 h-3 text-sky-400" />
                  <span className="text-[9px] text-sky-300 font-bold">Cold-chain certified</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <a href={`tel:${activeOrder?.delivery_agent_phone || '+18005559876'}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-gray-300 hover:text-white transition"
              >
                <Phone className="w-3.5 h-3.5" /> Call Agent
              </a>
              <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl btn-gold text-xs font-bold">
                <MessageCircle className="w-3.5 h-3.5" /> Message
              </button>
            </div>
          </div>

          {/* Order Details */}
          <div className="glass-card rounded-3xl p-5 border border-white/15">
            <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-widest mb-3">Order Contents</p>
            <div className="space-y-2 mb-3">
              {(activeOrder?.items_json || [
                { name: 'NexGard Spectra Chewable', qty: 1, price: 38.50 },
                { name: 'Cosequin Joint Supplement', qty: 1, price: 29.95 },
              ]).map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-white/5">
                  <span className="text-gray-300 font-medium line-clamp-1 flex-1 mr-2">{item.name}</span>
                  <span className="text-[#E5B869] font-bold shrink-0">${parseFloat(item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-white/10">
              <span>Total</span>
              <span className="text-[#E5B869]" style={{ fontFamily: 'Playfair Display, serif' }}>
                ${activeOrder?.total_amount?.toFixed(2) || '68.45'}
              </span>
            </div>
          </div>

          {/* Activity Log */}
          <div className="glass-card rounded-3xl p-5 border border-white/15">
            <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-widest mb-3">Activity Log</p>
            <div className="space-y-3">
              {logs.map((log) => (
                <div key={log.id} className="flex items-start gap-3">
                  <div className="flex flex-col items-center shrink-0 mt-1">
                    <div className={`w-2.5 h-2.5 rounded-full border-2 ${
                      log.id === logs.length
                        ? 'bg-amber-400 border-amber-400 animate-pulse'
                        : 'bg-emerald-400 border-emerald-400'
                    }`} />
                    {log.id !== logs.length && <div className="w-0.5 h-6 bg-white/10 mt-1" />}
                  </div>
                  <div className="pb-2">
                    <p className="text-[11px] font-bold text-white">{log.status}</p>
                    <p className="text-[10px] text-gray-400 leading-snug">{log.location_notes}</p>
                    <p className="text-[9px] text-gray-500 mt-0.5">
                      {new Date(log.updated_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
