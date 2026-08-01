import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  DollarSign, Package, Stethoscope, Truck, TrendingUp,
  AlertTriangle, Plus, Trash2, Edit, BarChart2, ClipboardList,
  Users, Tag, X, CheckCircle, MapPin, Activity
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend
} from 'recharts';

/* ── Shared chart theme ─────────────────────────────────────────────── */
const chartStyle = {
  contentStyle: {
    background: '#131A29',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '11px',
  },
  labelStyle: { color: '#9CA3AF' },
};

const revenueData = [
  { month: 'Jan', revenue: 4200, orders: 85,  appts: 22 },
  { month: 'Feb', revenue: 5100, orders: 98,  appts: 31 },
  { month: 'Mar', revenue: 6800, orders: 124, appts: 38 },
  { month: 'Apr', revenue: 7400, orders: 140, appts: 45 },
  { month: 'May', revenue: 9100, orders: 165, appts: 57 },
  { month: 'Jun', revenue: 11400, orders: 210, appts: 74 },
  { month: 'Jul', revenue: 13200, orders: 248, appts: 89 },
];

const salesByAnimal = [
  { name: 'Dog',     value: 38, fill: '#E5B869' },
  { name: 'Cat',     value: 24, fill: '#10B981' },
  { name: 'Cattle',  value: 18, fill: '#60A5FA' },
  { name: 'Poultry', value: 12, fill: '#F472B6' },
  { name: 'Horse',   value: 8,  fill: '#A78BFA' },
];

const deliveryLogs = [
  { id: '#40982', agent: 'David Miller', address: '742 Evergreen Terrace, SF', status: 'Out for Delivery', time: '10:35 AM', distance: '1.2 km' },
  { id: '#40980', agent: 'Emma Torres',  address: '88 Pine St, Mission Bay', status: 'Delivered', time: '09:58 AM', distance: '2.6 km' },
  { id: '#40977', agent: 'Chris Wong',   address: '201 Howard St, SOMA',      status: 'Delivered', time: '09:20 AM', distance: '3.1 km' },
  { id: '#40975', agent: 'David Miller', address: '550 Brannan St, SoMa',     status: 'Packed',    time: '10:45 AM', distance: '1.8 km' },
];

/* ─────────────────────────────────────────────────────────────────── */
export const AdminDashboard = () => {
  const { medicines, setMedicines, doctors, notify } = useApp();
  const [tab, setTab]           = useState('analytics');
  const [showAddMed, setAddMed] = useState(false);

  // Form state
  const [form, setForm] = useState({ name: '', category: 'Flea & Tick', animal_type: 'dog', price: '', stock: '', prescription_required: false });

  const handleAddMed = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.stock) return;
    const med = {
      id: Date.now(),
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      image_url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
      description: 'Admin-added medicine entry.',
      rating: 4.5,
      reviews_count: 0,
    };
    setMedicines((p) => [med, ...p]);
    setAddMed(false);
    setForm({ name: '', category: 'Flea & Tick', animal_type: 'dog', price: '', stock: '', prescription_required: false });
    notify(`Medicine "${med.name}" added to catalog!`, 'success');
  };

  const handleDeleteMed = (id, name) => {
    setMedicines((p) => p.filter((m) => m.id !== id));
    notify(`Removed "${name}" from catalog`, 'info');
  };

  const tabs = [
    { id: 'analytics',    label: 'Analytics',  icon: BarChart2 },
    { id: 'inventory',    label: 'Inventory',  icon: Package },
    { id: 'doctors',      label: 'Doctors',    icon: Stethoscope },
    { id: 'delivery',     label: 'Delivery Logs', icon: Truck },
  ];

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ── Title ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#E5B869]/15 text-[#E5B869] border border-[#E5B869]/30 text-[10px] font-extrabold tracking-widest uppercase mb-2">
            Admin Control Panel
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            VetCare Executive <span className="gold-gradient-text">Dashboard</span>
          </h1>
        </div>

        {/* Tab Pills */}
        <div className="flex flex-wrap gap-2">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                tab === id
                  ? 'bg-[#E5B869] text-[#0B0F19] shadow-[0_0_12px_rgba(229,184,105,0.4)]'
                  : 'glass-card text-gray-300 hover:text-white border border-white/10'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── KPI Cards (always visible) ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Revenue',        value: '$54,820',   sub: '+18.4% MoM',   icon: DollarSign,  color: 'text-[#E5B869]', bg: 'bg-[#E5B869]/10' },
          { label: 'Medicine Catalog',     value: `${medicines.length} Items`, sub: `${medicines.filter(m=>m.stock<=15).length} Low Stock`, icon: Package, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Doctor Appointments',  value: '248 Booked',sub: 'This Month',     icon: Stethoscope, color: 'text-[#E5B869]', bg: 'bg-[#E5B869]/10' },
          { label: 'Active Delivery Agents', value: '14 Live', sub: 'GPS Tracking On', icon: Truck,    color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        ].map(({ label, value, sub, icon: Icon, color, bg }) => (
          <div key={label} className="glass-card rounded-2xl p-5 border border-white/10 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] text-gray-400 font-semibold">{label}</p>
              <p className="text-xl font-extrabold text-white mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>{value}</p>
              <p className={`text-[10px] font-bold mt-0.5 ${color}`}>{sub}</p>
            </div>
            <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center shrink-0 ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* ── Analytics Tab ── */}
      {tab === 'analytics' && (
        <div className="space-y-6">
          {/* Revenue Area Chart */}
          <div className="glass-card rounded-3xl p-6 border border-white/10">
            <p className="text-sm font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Monthly Revenue & Orders</p>
            <p className="text-[11px] text-gray-400 mb-5">Revenue in USD · 7-month trend</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#E5B869" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#E5B869" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gOrd" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="#6B7280" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#6B7280" tick={{ fontSize: 11 }} />
                  <Tooltip {...chartStyle} />
                  <Area type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#E5B869" strokeWidth={2.5} fill="url(#gRev)" />
                  <Area type="monotone" dataKey="orders"  name="Orders"      stroke="#10B981" strokeWidth={2}   fill="url(#gOrd)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Appointments Bar Chart */}
            <div className="glass-card rounded-3xl p-6 border border-white/10">
              <p className="text-sm font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Doctor Appointments</p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" stroke="#6B7280" tick={{ fontSize: 10 }} />
                    <YAxis stroke="#6B7280" tick={{ fontSize: 10 }} />
                    <Tooltip {...chartStyle} />
                    <Bar dataKey="appts" name="Appointments" fill="#10B981" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sales by Animal Pie */}
            <div className="glass-card rounded-3xl p-6 border border-white/10">
              <p className="text-sm font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Sales by Animal Type</p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={salesByAnimal} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                      {salesByAnimal.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip {...chartStyle} formatter={(v) => [`${v}%`, '']} />
                    <Legend wrapperStyle={{ fontSize: '10px', color: '#9CA3AF' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Inventory Tab ── */}
      {tab === 'inventory' && (
        <div className="glass-card rounded-3xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div>
              <p className="text-lg font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Medicine Inventory Management</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{medicines.filter(m=>m.stock<=15).length} items need restocking</p>
            </div>
            <button
              onClick={() => setAddMed(true)}
              className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Medicine
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-gray-500 uppercase tracking-wider text-[10px] border-b border-white/8">
                  <th className="pb-3 pr-4">Medicine</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Animal</th>
                  <th className="pb-3 pr-4">Price</th>
                  <th className="pb-3 pr-4">Stock</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {medicines.map((m) => {
                  const isLow   = m.stock > 0 && m.stock <= 15;
                  const isOut   = m.stock === 0;
                  return (
                    <tr key={m.id} className="hover:bg-white/3 transition-colors">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2.5">
                          <img src={m.image_url} alt="" className="w-9 h-9 rounded-lg object-cover border border-white/10 shrink-0" />
                          <span className="font-semibold text-white line-clamp-1 max-w-[180px]">{m.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-[#E5B869] font-semibold">{m.category}</td>
                      <td className="py-3 pr-4 text-gray-400 capitalize">{m.animal_type}</td>
                      <td className="py-3 pr-4 font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>${m.price}</td>
                      <td className="py-3 pr-4 font-mono font-bold text-white">{m.stock}</td>
                      <td className="py-3 pr-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                          isOut  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                          isLow  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse' :
                                   'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {isOut ? 'Out of Stock' : isLow ? `Low (${m.stock})` : 'In Stock'}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => handleDeleteMed(m.id, m.name)}
                          className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Doctors Tab ── */}
      {tab === 'doctors' && (
        <div className="glass-card rounded-3xl p-6 border border-white/10">
          <p className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Registered Veterinary Specialists ({doctors.length})
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {doctors.map((doc) => (
              <div key={doc.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all">
                <img src={doc.image_url} alt={doc.name} className="w-14 h-14 rounded-2xl object-cover border border-white/15 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-white text-sm">{doc.name}</p>
                  <p className="text-[11px] text-emerald-400 font-semibold truncate">{doc.specialization}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Fee: ${doc.consultation_fee} · {doc.experience_years} yrs exp</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" title="Available" />
                  <span className="text-[10px] text-gray-500">{doc.available_slots.length} slots</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Delivery Logs Tab ── */}
      {tab === 'delivery' && (
        <div className="glass-card rounded-3xl p-6 border border-white/10">
          <p className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Live Delivery & Agent Location Log
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-gray-500 uppercase tracking-wider text-[10px] border-b border-white/8">
                  <th className="pb-3 pr-4">Order ID</th>
                  <th className="pb-3 pr-4">Delivery Agent</th>
                  <th className="pb-3 pr-4">Destination</th>
                  <th className="pb-3 pr-4">Time</th>
                  <th className="pb-3 pr-4">Distance</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {deliveryLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/3 transition-colors">
                    <td className="py-3 pr-4 font-bold text-[#E5B869]">{log.id}</td>
                    <td className="py-3 pr-4 font-semibold text-white">{log.agent}</td>
                    <td className="py-3 pr-4 text-gray-300 max-w-[200px] truncate">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-rose-400 shrink-0" />{log.address}</span>
                    </td>
                    <td className="py-3 pr-4 text-gray-400">{log.time}</td>
                    <td className="py-3 pr-4 text-gray-400">{log.distance}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                        log.status === 'Delivered'        ? 'bg-emerald-500/20 text-emerald-400' :
                        log.status === 'Out for Delivery' ? 'bg-amber-500/20 text-amber-300 animate-pulse' :
                                                           'bg-sky-500/20 text-sky-400'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Add Medicine Modal ── */}
      {showAddMed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card max-w-md w-full p-6 rounded-3xl border border-white/20 relative shadow-2xl">
            <button onClick={() => setAddMed(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-white mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>Add Medicine to Catalog</h3>
            <form onSubmit={handleAddMed} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-bold mb-1">Medicine Name *</label>
                <input required placeholder="e.g. Frontline Plus Spot-On" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Category</label>
                  <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}
                    className="w-full p-3 rounded-xl bg-[#131A29] border border-white/15 text-white focus:outline-none">
                    {['Flea & Tick','Antibiotics','Supplements','Vaccines','Pain Relief','Care'].map(c=>(
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Animal Type</label>
                  <select value={form.animal_type} onChange={e=>setForm({...form,animal_type:e.target.value})}
                    className="w-full p-3 rounded-xl bg-[#131A29] border border-white/15 text-white focus:outline-none">
                    {['dog','cat','cattle','poultry','horse','all'].map(a=>(
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Price ($) *</label>
                  <input required type="number" step="0.5" min="0" placeholder="39.99" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Stock Qty *</label>
                  <input required type="number" min="0" placeholder="50" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none" />
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.prescription_required} onChange={e=>setForm({...form,prescription_required:e.target.checked})}
                  className="rounded accent-[#E5B869]" />
                <span className="text-gray-300 font-semibold">Prescription Required</span>
              </label>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setAddMed(false)} className="w-1/2 py-3 rounded-xl border border-white/15 text-xs font-bold text-gray-300 hover:bg-white/5">Cancel</button>
                <button type="submit" className="w-1/2 btn-gold py-3 rounded-xl text-xs font-bold">Save Medicine</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
