import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Stethoscope, ChevronRight, Shield, Truck, Star, Bot } from 'lucide-react';

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 5,
  duration: Math.random() * 6 + 4,
}));

const SLIDES = [
  {
    badge: 'Express 1-Hour Delivery Available',
    title: 'Premium Animal',
    highlight: 'Healthcare',
    sub: 'at Your Doorstep',
    desc: 'Buy FDA-certified veterinary medicines online, book specialist doctors in seconds, and track every delivery live on a GPS map.',
    image: 'https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&q=80&w=800',
    alt: 'Happy dog with owner',
    ctaPrimary: { label: 'Shop Medicines', tab: 'store' },
    ctaSecondary: { label: 'Book a Vet Doctor', tab: 'doctors' },
  },
  {
    badge: 'Certified Veterinary Specialists',
    title: 'Expert Vet Care',
    highlight: 'On Demand',
    sub: '— Anywhere, Anytime',
    desc: 'Video-consult specialist vets within minutes, get digital prescriptions, and have medicines delivered the same day.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800',
    alt: 'Veterinarian with animal',
    ctaPrimary: { label: 'Find a Vet', tab: 'doctors' },
    ctaSecondary: { label: 'Browse Medicines', tab: 'store' },
  },
  {
    badge: 'Complete Pet Health Records Vault',
    title: 'Manage Your Pet',
    highlight: 'Health History',
    sub: 'All in One Place',
    desc: "Track vaccinations, prescriptions, weight, and vet visits. Never miss a booster shot or refill reminder with VetCare Plus.",
    image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=80&w=800',
    alt: 'Pet with owner',
    ctaPrimary: { label: 'Open Pet Vault', tab: 'pet-vault' },
    ctaSecondary: { label: 'Track Live Delivery', tab: 'tracking' },
  },
];

const trustBadges = [
  { icon: Shield,    label: 'FDA Certified Medicines' },
  { icon: Truck,     label: 'Live GPS Tracking' },
  { icon: Star,      label: '4.9★ Average Rating' },
  { icon: Stethoscope, label: 'Verified Specialists' },
];

export const HeroSection = () => {
  const { setActiveTab, setShowSymptomChecker } = useApp();
  const [slideIdx, setSlideIdx] = useState(0);
  const intervalRef = useRef();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSlideIdx((p) => (p + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(intervalRef.current);
  }, []);

  const slide = SLIDES[slideIdx];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── Background: animated mesh ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial blobs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#E5B869]/8 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[100px]" style={{ animationDelay: '2s' }} />
        <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#E5B869]/5 rounded-full blur-[80px]" />

        {/* Floating particles */}
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-[#E5B869] opacity-20"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
            }}
          />
        ))}

        {/* Grid lines */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(229,184,105,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(229,184,105,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* ── Left: Copy ── */}
        <div className="space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card border border-[#E5B869]/40 text-[#E5B869] text-xs font-bold">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span>{slide.badge}</span>
          </div>

          {/* Headline */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              {slide.title}{' '}
              <span className="gold-gradient-text">{slide.highlight}</span>
              <br />
              <span className="text-3xl sm:text-4xl lg:text-5xl text-gray-300">{slide.sub}</span>
            </h1>
          </div>

          <p className="text-base text-gray-300 leading-relaxed max-w-lg">
            {slide.desc}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => setActiveTab(slide.ctaPrimary.tab)}
              className="btn-gold btn-shine flex items-center gap-2 px-7 py-4 rounded-2xl text-sm font-extrabold shadow-[0_6px_28px_rgba(229,184,105,0.4)]"
            >
              <ShoppingBag className="w-5 h-5" />
              {slide.ctaPrimary.label}
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab(slide.ctaSecondary.tab)}
              className="glass-card border border-white/20 hover:border-[#E5B869]/40 flex items-center gap-2 px-7 py-4 rounded-2xl text-sm font-bold text-white hover:text-[#E5B869] transition-all duration-300"
            >
              <Stethoscope className="w-5 h-5" />
              {slide.ctaSecondary.label}
            </button>
          </div>

          {/* AI Triage badge */}
          <button
            onClick={() => setShowSymptomChecker(true)}
            className="flex items-center gap-3 px-5 py-3 rounded-2xl glass-card border border-emerald-500/30 hover:border-emerald-500/60 group transition-all w-fit"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Bot className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-left">
              <p className="text-[11px] font-extrabold text-white">AI Symptom Triage</p>
              <p className="text-[10px] text-gray-400">Describe symptoms → get instant vet advice</p>
            </div>
            <ChevronRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Slide indicators */}
          <div className="flex items-center gap-2 pt-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIdx(i)}
                className={`rounded-full transition-all duration-300 ${i === slideIdx ? 'w-8 h-2.5 bg-[#E5B869]' : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>
        </div>

        {/* ── Right: Hero Image ── */}
        <div className="relative hidden lg:block">
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-[#E5B869]/20 to-emerald-500/15 blur-2xl scale-105 animate-pulse" />

          {/* Image card */}
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/15 shadow-2xl aspect-[4/3]">
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/60 via-transparent to-transparent" />
          </div>

          {/* Floating badge: Express delivery */}
          <div className="absolute -bottom-4 -left-4 z-20 glass-card px-4 py-3 rounded-2xl border border-[#E5B869]/40 shadow-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5B869]/20 flex items-center justify-center">
              <Truck className="w-5 h-5 text-[#E5B869]" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-white">Express Delivery</p>
              <p className="text-[10px] text-emerald-400 font-semibold">Arriving in 32 mins ✓</p>
            </div>
          </div>

          {/* Floating badge: Rating */}
          <div className="absolute -top-4 -right-4 z-20 glass-card px-4 py-3 rounded-2xl border border-emerald-500/30 shadow-xl flex items-center gap-2">
            <Star className="w-5 h-5 text-[#E5B869] fill-[#E5B869]" />
            <div>
              <p className="text-sm font-extrabold text-white">4.9 / 5.0</p>
              <p className="text-[10px] text-gray-400">12,500+ Animals Treated</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Trust Badges Strip ── */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/8 bg-[#080C14]/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                <Icon className="w-4 h-4 text-[#E5B869]" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
