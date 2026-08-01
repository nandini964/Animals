import React from 'react';
import { useApp } from '../context/AppContext';
import {
  HeartPulse, Phone, Mail, Award, Gift, QrCode,
  Stethoscope, ShoppingBag, PawPrint, MapPin, Bot, ShieldAlert
} from 'lucide-react';

export const Footer = () => {
  const { setActiveTab, setShowEmergencyModal, setShowSymptomChecker, setShowReferral } = useApp();

  return (
    <footer className="bg-[#080C14] border-t border-white/8 pt-16 pb-10 mt-16 relative overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[200px] bg-[#E5B869]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[300px] h-[200px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">

          {/* ── Col 1: Brand ── */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#B7791F] via-[#E5B869] to-[#10B981] p-0.5">
                <div className="w-full h-full bg-[#0B0F19] rounded-[10px] flex items-center justify-center">
                  <HeartPulse className="w-6 h-6 text-[#E5B869]" />
                </div>
              </div>
              <div>
                <p className="text-xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  VetCare<span className="gold-gradient-text">Plus</span>
                </p>
                <p className="text-[10px] text-gray-500 tracking-wide">Smart Animal Healthcare Platform</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              The premier veterinary e-commerce and specialist care platform. Delivering FDA-certified medicines, 24/7 expert consultations, and live cold-chain order tracking for pets and livestock nationwide.
            </p>

            {/* Contact */}
            <div className="space-y-2">
              <a href="tel:+18005559876" className="flex items-center gap-2 text-xs text-gray-400 hover:text-[#E5B869] transition-colors group">
                <Phone className="w-3.5 h-3.5 text-[#E5B869] group-hover:scale-110 transition-transform" />
                <span>24/7 Helpline: +1 (800) 555-VET1</span>
              </a>
              <a href="mailto:support@vetcareplus.com" className="flex items-center gap-2 text-xs text-gray-400 hover:text-[#E5B869] transition-colors group">
                <Mail className="w-3.5 h-3.5 text-[#E5B869] group-hover:scale-110 transition-transform" />
                <span>support@vetcareplus.com</span>
              </a>
            </div>

            {/* Emergency CTA */}
            <button
              onClick={() => setShowEmergencyModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 text-xs font-bold transition-all"
            >
              <ShieldAlert className="w-4 h-4" />
              Emergency Vet Locator — Open 24/7
            </button>
          </div>

          {/* ── Col 2: Services ── */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-widest mb-4">Platform</p>
            <ul className="space-y-2.5">
              {[
                { label: 'Medicine Pharmacy',     id: 'store',     icon: ShoppingBag },
                { label: 'Book Vet Doctor',       id: 'doctors',   icon: Stethoscope },
                { label: 'Pet Health Vault',      id: 'pet-vault', icon: PawPrint },
                { label: 'Live Delivery Track',   id: 'tracking',  icon: MapPin },
              ].map(({ label, id, icon: Icon }) => (
                <li key={id}>
                  <button
                    onClick={() => setActiveTab(id)}
                    className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors group"
                  >
                    <Icon className="w-3.5 h-3.5 text-gray-600 group-hover:text-[#E5B869] transition-colors" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Tools ── */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-widest mb-4">Tools</p>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => setShowSymptomChecker(true)}
                  className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors group"
                >
                  <Bot className="w-3.5 h-3.5 text-gray-600 group-hover:text-emerald-400 transition-colors" />
                  AI Symptom Triage
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowReferral(true)}
                  className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors group"
                >
                  <Gift className="w-3.5 h-3.5 text-gray-600 group-hover:text-[#E5B869] transition-colors" />
                  Refer & Earn Rewards
                </button>
              </li>
              <li>
                <span className="flex items-center gap-2 text-xs text-gray-400">
                  <Award className="w-3.5 h-3.5 text-gray-600" />
                  Loyalty Points Program
                </span>
              </li>
            </ul>

            <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-widest mb-4 mt-6">Species</p>
            <ul className="space-y-1.5 text-xs text-gray-500">
              {['🐕 Canine & Small Animals', '🐈 Feline Dermatology', '🐄 Cattle & Dairy Herds', '🐓 Poultry Vaccines', '🐎 Equine Performance'].map(s => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: App / QR ── */}
          <div className="lg:col-span-4">
            <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-widest mb-4">Install the App (PWA)</p>
            <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-start gap-4">
              <div className="w-24 h-24 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center shrink-0">
                <QrCode className="w-16 h-16 text-white/40" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-white">VetCare Plus Mobile PWA</p>
                <p className="text-[10px] text-gray-400 leading-relaxed">Scan QR code with your phone to install VetCare Plus as an app — no app store required.</p>
                <div className="flex gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-bold text-gray-400">iOS Safari</span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-bold text-gray-400">Android Chrome</span>
                </div>
              </div>
            </div>

            {/* Newsletter strip */}
            <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-[#E5B869]/10 to-emerald-500/10 border border-white/10">
              <p className="text-xs font-bold text-white mb-2">Get vet tips &amp; exclusive offers</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none"
                />
                <button className="px-3 py-2 rounded-lg btn-gold text-xs font-bold">Subscribe</button>
              </div>
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <p>© 2026 VetCare Plus Inc. All rights reserved. Built with Django REST Framework + React + Tailwind CSS v4.</p>
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Service', 'FDA Verification', 'Sitemap'].map(l => (
              <span key={l} className="hover:text-gray-300 cursor-pointer transition-colors">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
