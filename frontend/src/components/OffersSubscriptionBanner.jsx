import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Tag, Zap, RefreshCw, Mail, ArrowRight, CheckCircle } from 'lucide-react';

export const OffersSubscriptionBanner = () => {
  const { notify } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    notify('You\'re subscribed to VetCare Plus notifications!', 'success');
  };

  const offers = [
    {
      code: 'VETPLUS15',
      label: '15% OFF',
      desc: 'First order discount on all medicines',
      color: 'border-gold-500/40 bg-gold-500/10',
      badge: 'bg-gold-500 text-dark-bg',
    },
    {
      code: 'FREESHIP',
      label: 'Free Delivery',
      desc: 'On orders above $50 — unlimited!',
      color: 'border-emerald-500/40 bg-emerald-500/10',
      badge: 'bg-emerald-500 text-white',
    },
    {
      code: 'EXPRESS50',
      label: '50% OFF Express',
      desc: 'Discounted 1-hour delivery for new users',
      color: 'border-amber-500/40 bg-amber-500/10',
      badge: 'bg-amber-500 text-dark-bg',
    },
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

      {/* Discount Coupon Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {offers.map((offer) => (
          <div
            key={offer.code}
            className={`glass-card rounded-2xl p-5 border ${offer.color} flex items-center justify-between transition-all hover:scale-[1.02]`}
          >
            <div className="flex items-center space-x-3">
              <Tag className="w-8 h-8 text-gray-300 shrink-0" />
              <div>
                <p className="text-xs text-gray-400">{offer.desc}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <code className="text-sm font-mono font-extrabold text-white bg-white/10 px-2 py-0.5 rounded">
                    {offer.code}
                  </code>
                </div>
              </div>
            </div>
            <span className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${offer.badge} shrink-0 ml-2`}>
              {offer.label}
            </span>
          </div>
        ))}
      </div>

      {/* Subscription + Loyalty Banner */}
      <div className="glass-card rounded-3xl p-8 border border-gold-500/20 bg-gradient-to-r from-gold-500/5 via-dark-card to-emerald-500/5 relative overflow-hidden">
        {/* Background glow orb */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: Subscription Features */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500/20 flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-gold-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif text-white">VetCare Plus <span className="gold-gradient-text">Subscription</span></h3>
                <p className="text-xs text-gray-400">Recurring medicine delivery — never miss a dose</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {[
                'Monthly auto-delivery of flea, tick & deworming meds',
                'Priority same-day dispatch on subscription orders',
                'Loyalty points on every delivery (redeem for discounts)',
                'Vaccination & refill reminders via SMS + email',
              ].map((feat) => (
                <div key={feat} className="flex items-start space-x-2 text-xs text-gray-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button className="btn-gold btn-shine px-6 py-3 rounded-xl text-xs font-bold flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>Subscribe from $9.99 / Month</span>
              </button>
            </div>
          </div>

          {/* Right: Newsletter Signup */}
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center space-x-2 mb-3">
              <Mail className="w-5 h-5 text-emerald-400" />
              <h4 className="text-base font-bold text-white font-serif">Get Health Tips & Offers</h4>
            </div>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Subscribe for weekly vet-approved pet care tips, exclusive discount codes, and vaccination season alerts.
            </p>

            {subscribed ? (
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                <CheckCircle className="w-5 h-5" />
                <span>You're subscribed! Welcome to VetCare Plus.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex space-x-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-gray-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-emerald px-4 py-3 rounded-xl text-xs font-bold flex items-center space-x-1"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

    </section>
  );
};
