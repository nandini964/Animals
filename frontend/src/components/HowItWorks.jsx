import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, ShoppingCart, Truck, HeartPulse, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Search,
    title: 'Search & Discover',
    desc: 'Browse our certified medicine catalog filtered by your animal species and health need.',
    color: 'text-gold-400',
    bg: 'bg-gold-500/10 border-gold-500/30',
  },
  {
    step: '02',
    icon: ShoppingCart,
    title: 'Add to Cart & Checkout',
    desc: 'Apply loyalty coupons, choose Standard or 1-Hour Express delivery, and pay securely.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/30',
  },
  {
    step: '03',
    icon: Truck,
    title: 'Live GPS Tracking',
    desc: 'Watch your delivery agent move in real-time on the map with live ETA updates.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/30',
  },
  {
    step: '04',
    icon: HeartPulse,
    title: 'Pet Gets Better',
    desc: 'Log treatments in Pet Health Vault and schedule follow-up vet consultations.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10 border-rose-500/30',
  },
];

export const HowItWorks = () => {
  const { setActiveTab } = useApp();

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold mb-3">
          <span>HOW VETCARE PLUS WORKS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
          From Search to <span className="gold-gradient-text">Doorstep in Minutes</span>
        </h2>
        <p className="text-sm text-gray-400 mt-2 max-w-lg mx-auto">
          A seamless 4-step experience designed for speed, safety, and your pet's wellbeing.
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {/* Connector line (desktop) */}
        <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-gold-500/20 via-gold-500/60 to-gold-500/20 z-0" />

        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={s.step}
              className="relative z-10 glass-card rounded-3xl p-6 border border-white/10 hover:border-gold-500/30 transition-all duration-300 hover:-translate-y-2 group text-center"
            >
              {/* Step Number Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gold-500 text-dark-bg text-[10px] font-extrabold tracking-wider shadow-glow-gold">
                STEP {s.step}
              </div>

              <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto mb-4 mt-4 group-hover:scale-110 transition-transform ${s.bg} ${s.color}`}>
                <Icon className="w-8 h-8" />
              </div>

              <h3 className={`text-base font-bold mb-2 ${s.color}`}>{s.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <button
          onClick={() => setActiveTab('store')}
          className="btn-gold btn-shine px-8 py-4 rounded-2xl text-base font-bold inline-flex items-center space-x-2 shadow-glow-gold"
        >
          <span>Start Shopping Now</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
