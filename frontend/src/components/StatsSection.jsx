import React, { useEffect, useRef, useState } from 'react';
import { HeartPulse, Stethoscope, Truck, Award, Users, Package } from 'lucide-react';

const stats = [
  { icon: HeartPulse,   value: 12500, suffix: '+', label: 'Animals Treated & Saved',         color: 'text-gold-500' },
  { icon: Stethoscope,  value: 4,     suffix: '',  label: 'Expert Specialist Veterinarians',  color: 'text-emerald-400' },
  { icon: Package,      value: 8,     suffix: '+', label: 'Veterinary Medicines Available',   color: 'text-gold-500' },
  { icon: Truck,        value: 99,    suffix: '%', label: 'On-Time Express Deliveries',        color: 'text-emerald-400' },
  { icon: Award,        value: 5,     suffix: '★', label: 'Average Doctor Rating',            color: 'text-gold-500' },
  { icon: Users,        value: 8000,  suffix: '+', label: 'Happy Pet Owners Nationwide',      color: 'text-emerald-400' },
];

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({ stat, animate }) {
  const count = useCountUp(stat.value, 1800, animate);
  const Icon = stat.icon;
  return (
    <div className="glass-card rounded-3xl p-6 border border-white/10 hover:border-gold-500/30 transition-all duration-300 text-center group hover:-translate-y-1">
      <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform ${stat.color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className={`text-4xl font-extrabold mb-1 stat-number`}>
        {count.toLocaleString()}{stat.suffix}
      </div>
      <p className="text-xs text-gray-400 font-medium leading-snug">{stat.label}</p>
    </div>
  );
}

export const StatsSection = () => {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold mb-4">
          <Award className="w-4 h-4" />
          <span>PLATFORM HIGHLIGHTS & TRUST METRICS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
          Trusted by Pet Owners <span className="gold-gradient-text">Across the Nation</span>
        </h2>
        <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
          VetCare Plus delivers certified medicines and specialist vet care with unmatched speed, safety, and transparency.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} animate={animate} />
        ))}
      </div>
    </section>
  );
};
