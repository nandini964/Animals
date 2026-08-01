import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  MapPin, Package, Truck, CheckCircle, Clock,
  Phone, User, Thermometer, Navigation2, Zap, AlertTriangle, Award
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom gold marker icon
const goldIcon = L.divIcon({
  className: '',
  html: `<div style="width:32px;height:32px;background:linear-gradient(135deg,#E5B869,#B7791F);border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 4px 12px rgba(229,184,105,0.5);"></div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const myOrders = [
  {
    id: '#40982', customer: 'Amanda Foster', phone: '+1 415 555-0100',
    address: '742 Evergreen Terrace, San Francisco, CA',
    items: 'NexGard Spectra + Cosequin (x2)', type: 'Express',
    status: 'Out for Delivery', pickup: '10:35 AM', coldChain: true,
    value: '$68.45',
  },
  {
    id: '#40983', customer: 'Sophie Chen', phone: '+1 415 555-0188',
    address: '120 Whisker Way, Mission Bay, SF',
    items: 'Revolution Plus Spot-On (x1)', type: 'Standard',
    status: 'Packed – Ready', pickup: '11:10 AM', coldChain: false,
    value: '$42.00',
  },
];

const routeCoords = [
  [37.7700, -122.4150],
  [37.7715, -122.4165],
  [37.7725, -122.4175],
  [37.7740, -122.4185],
  [37.7749, -122.4194],
];

export const DeliveryAgentDashboard = () => {
  const { notify } = useApp();
  const [orders, setOrders]     = useState(myOrders);
  const [agentPos, setAgentPos] = useState(routeCoords[0]);
  const [routeIdx, setRouteIdx] = useState(0);
  const [earnings] = useState({ today: '$84', week: '$420', trips: 8 });

  // Simulate agent movement
  useEffect(() => {
    const interval = setInterval(() => {
      setRouteIdx((prev) => {
        const next = (prev + 1) % routeCoords.length;
        setAgentPos(routeCoords[next]);
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const markDelivered = (id) => {
    setOrders((p) => p.map((o) => o.id === id ? { ...o, status: 'Delivered' } : o));
    notify(`Order ${id} marked as delivered!`, 'success');
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-white/10 gap-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[10px] font-extrabold tracking-widest uppercase mb-2">
            Delivery Agent Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Agent David Miller — <span className="gold-gradient-text">Live Route</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">Agent #402 · Cold-chain Certified · GPS Active</p>
        </div>

        {/* Earning Cards */}
        <div className="flex gap-3 flex-wrap">
          {[
            { v: earnings.today, l: "Today's Earnings", c: 'text-[#E5B869]' },
            { v: earnings.week,  l: 'This Week',        c: 'text-emerald-400' },
            { v: earnings.trips, l: 'Trips Completed',  c: 'text-sky-400' },
          ].map(({ v, l, c }) => (
            <div key={l} className="glass-card px-4 py-3 rounded-2xl border border-white/10 text-center min-w-[80px]">
              <p className={`text-2xl font-extrabold ${c}`} style={{ fontFamily: 'Playfair Display, serif' }}>{v}</p>
              <p className="text-[10px] text-gray-400 font-semibold">{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* ── Live Map (col 3) ── */}
        <div className="lg:col-span-3 glass-card rounded-3xl border border-white/10 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Navigation2 className="w-5 h-5 text-[#E5B869] animate-pulse" />
              <span className="text-sm font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Live GPS Route Map</span>
            </div>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              LIVE GPS ACTIVE
            </span>
          </div>

          <div className="h-[400px]">
            <MapContainer
              center={[37.774, -122.419]}
              zoom={14}
              className="h-full w-full"
              zoomControl={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="© OpenStreetMap"
              />
              <Polyline positions={routeCoords} color="#E5B869" weight={4} opacity={0.7} dashArray="8 4" />
              <Marker position={agentPos} icon={goldIcon}>
                <Popup>
                  <div className="text-xs font-bold">David Miller<br />Agent #402 · Moving</div>
                </Popup>
              </Marker>
              <Marker position={routeCoords[routeCoords.length - 1]}>
                <Popup><div className="text-xs">Delivery Destination: 742 Evergreen Terrace</div></Popup>
              </Marker>
            </MapContainer>
          </div>

          {/* Quick stats below map */}
          <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
            {[
              { label: 'Distance to Next', value: '1.2 km', icon: MapPin, color: 'text-[#E5B869]' },
              { label: 'Estimated Arrival', value: '~8 min',  icon: Clock, color: 'text-emerald-400' },
              { label: 'Speed',             value: '32 km/h', icon: Zap,   color: 'text-amber-400' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="px-4 py-3 text-center">
                <Icon className={`w-4 h-4 ${color} mx-auto mb-1`} />
                <p className={`text-sm font-extrabold ${color}`}>{value}</p>
                <p className="text-[10px] text-gray-500 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Order Queue (col 2) ── */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-sm font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            <Package className="w-4 h-4 inline mr-1.5 text-[#E5B869]" />
            Today's Delivery Queue ({orders.length})
          </p>

          {orders.map((order, idx) => (
            <div key={order.id} className={`glass-card rounded-3xl p-5 border transition-all ${
              order.status === 'Delivered'
                ? 'border-emerald-500/30 opacity-75'
                : order.type === 'Express'
                ? 'border-amber-500/40'
                : 'border-white/15'
            }`}>
              {/* Row 1 */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-[#E5B869]">{order.id}</span>
                    {order.type === 'Express' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-extrabold border border-amber-500/30 flex items-center gap-1">
                        <Zap className="w-2.5 h-2.5" /> EXPRESS
                      </span>
                    )}
                    {order.coldChain && (
                      <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[9px] font-extrabold border border-sky-500/30 flex items-center gap-1">
                        <Thermometer className="w-2.5 h-2.5" /> COLD CHAIN
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-white mt-0.5">{order.customer}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 ${
                  order.status === 'Delivered'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : order.status === 'Out for Delivery'
                    ? 'bg-amber-500/20 text-amber-300 animate-pulse'
                    : 'bg-sky-500/20 text-sky-400'
                }`}>
                  {order.status === 'Delivered' ? <CheckCircle className="w-3 h-3" /> : <Truck className="w-3 h-3" />}
                  {order.status}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-1.5 text-[11px] text-gray-400 mb-3">
                <p className="flex items-start gap-1.5"><MapPin className="w-3 h-3 text-rose-400 shrink-0 mt-0.5" />{order.address}</p>
                <p className="flex items-center gap-1.5"><Package className="w-3 h-3 text-[#E5B869]" />{order.items}</p>
                <p className="flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-emerald-400" />
                  <a href={`tel:${order.phone}`} className="text-emerald-400 hover:underline">{order.phone}</a>
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-[#E5B869]" />Pickup: {order.pickup} · Value: <strong className="text-white">{order.value}</strong>
                </p>
              </div>

              {/* CTA */}
              {order.status !== 'Delivered' && (
                <div className="flex gap-2">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(order.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-gray-300 hover:text-white transition"
                  >
                    <Navigation2 className="w-3.5 h-3.5" /> Navigate
                  </a>
                  <button
                    onClick={() => markDelivered(order.id)}
                    className="flex-1 btn-gold btn-shine py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Delivered
                  </button>
                </div>
              )}
            </div>
          ))}

          {/* Cold chain reminder */}
          <div className="glass-card rounded-2xl p-4 border border-amber-500/30 bg-amber-500/5">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-amber-300">Cold-Chain Compliance Reminder</p>
                <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">
                  Order #40982 contains cold-chain medicines. Temperature must stay between 2°C–8°C at all times. Check insulated bag seal before every stop.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
