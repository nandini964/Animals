import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Amanda Foster',
    role: 'Dog Mum · Golden Retriever Owner',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    review: 'VetCare Plus is an absolute lifesaver. I got NexGard delivered within 45 minutes and the live GPS tracking was like tracking a pizza order — only way cooler. Dr. Sarah was incredibly knowledgeable about Luna\'s skin allergy. 10/10!',
    petName: 'Luna',
    petImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=80',
  },
  {
    id: 2,
    name: 'Raj Kumar',
    role: 'Dairy Farmer · 60-Head Herd',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    review: 'As a farmer managing a large dairy herd, prescription antibiotics used to require multiple trips to the vet. With VetCare Plus, Dr. Robert Vance does a video consult, writes the Rx, and the mastitis medicine arrives the same day. Revolutionary!',
    petName: 'Dairy Herd',
    petImage: 'https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&q=80&w=80',
  },
  {
    id: 3,
    name: 'Sophie Chen',
    role: 'Cat Parent · Persian White',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    review: 'The Pet Health Vault is brilliant — I can see all of Milo\'s vaccination history, upcoming boosters, and past vet prescriptions in one elegant place. The UI feels like something Apple would design for pets. Absolutely love it!',
    petName: 'Milo',
    petImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=80',
  },
  {
    id: 4,
    name: 'Marcus Williams',
    role: 'Equine Trainer · Horse Ranch',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    review: 'Getting quality equine supplements delivered to a ranch location used to be a nightmare. VetCare Plus handles it seamlessly — EquiFlex arrives next-day with proper cold-chain packaging. The AI symptom checker is a great first-pass triage tool too.',
    petName: 'Thunder',
    petImage: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=80',
  },
];

export const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold mb-3">
          <Star className="w-3.5 h-3.5 fill-gold-400" />
          <span>REAL STORIES FROM REAL PET OWNERS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
          What Our Community <span className="emerald-gradient-text">Says</span>
        </h2>
      </div>

      <div className="max-w-3xl mx-auto relative">
        {/* Testimonial Card */}
        <div className="glass-card rounded-3xl p-8 border border-white/15 shadow-2xl relative overflow-hidden">
          {/* Large Quote Icon */}
          <Quote className="absolute top-6 right-8 w-16 h-16 text-gold-500/10" />

          {/* Stars */}
          <div className="flex space-x-1 mb-6">
            {[...Array(t.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
            ))}
          </div>

          {/* Review Text */}
          <blockquote className="text-base sm:text-lg text-gray-200 leading-relaxed italic font-light mb-8 relative z-10">
            "{t.review}"
          </blockquote>

          {/* Reviewer Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-14 h-14 rounded-2xl object-cover border border-gold-500/40"
              />
              <div>
                <p className="font-bold text-white text-base">{t.name}</p>
                <p className="text-xs text-gray-400 font-medium">{t.role}</p>
              </div>
            </div>

            {/* Pet Badge */}
            <div className="flex items-center space-x-2 glass-card px-3 py-2 rounded-xl border border-white/10">
              <img src={t.petImage} alt={t.petName} className="w-8 h-8 rounded-lg object-cover" />
              <span className="text-xs font-bold text-gold-400">{t.petName}</span>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center space-x-4 mt-8">
          <button
            onClick={prev}
            className="p-3 rounded-2xl glass-card border border-white/15 hover:border-gold-500/40 text-gray-300 hover:text-gold-400 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex space-x-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-gold-500 scale-125 w-6' : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-2xl glass-card border border-white/15 hover:border-gold-500/40 text-gray-300 hover:text-gold-400 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
