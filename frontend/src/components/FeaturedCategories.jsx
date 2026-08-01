import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles } from 'lucide-react';

const categories = [
  {
    emoji: '🐕',
    label: 'Canine Care',
    description: 'Flea/tick, vaccines & supplements for dogs',
    color: 'from-amber-500/20 to-amber-600/10 border-amber-500/30 hover:border-amber-400',
    accent: 'text-amber-400',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=300',
    animalId: 'dog',
  },
  {
    emoji: '🐈',
    label: 'Feline Health',
    description: 'Topical treatments, FVRCP vaccines & hairball care',
    color: 'from-violet-500/20 to-violet-600/10 border-violet-500/30 hover:border-violet-400',
    accent: 'text-violet-400',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=300',
    animalId: 'cat',
  },
  {
    emoji: '🐄',
    label: 'Livestock & Dairy',
    description: 'Mastitis, bovine antibiotics & herd nutrition',
    color: 'from-green-500/20 to-green-600/10 border-green-500/30 hover:border-green-400',
    accent: 'text-green-400',
    image: 'https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&q=80&w=300',
    animalId: 'cattle',
  },
  {
    emoji: '🐓',
    label: 'Poultry Vaccines',
    description: 'Newcastle, IB & Marek\'s disease immunisation',
    color: 'from-orange-500/20 to-orange-600/10 border-orange-500/30 hover:border-orange-400',
    accent: 'text-orange-400',
    image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=300',
    animalId: 'poultry',
  },
  {
    emoji: '🐎',
    label: 'Equine Performance',
    description: 'Joint care, biotin & MSM hoof supplements',
    color: 'from-sky-500/20 to-sky-600/10 border-sky-500/30 hover:border-sky-400',
    accent: 'text-sky-400',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=300',
    animalId: 'horse',
  },
  {
    emoji: '🦜',
    label: 'Exotic & Avian',
    description: 'Reptile, bird & small mammal specialty care',
    color: 'from-pink-500/20 to-pink-600/10 border-pink-500/30 hover:border-pink-400',
    accent: 'text-pink-400',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=300',
    animalId: 'all',
  },
];

export const FeaturedCategories = () => {
  const { setActiveTab } = useApp();

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SPECIES-SPECIFIC HEALTHCARE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
            Shop by <span className="gold-gradient-text">Animal Category</span>
          </h2>
        </div>
        <button
          onClick={() => setActiveTab('store')}
          className="hidden sm:block text-xs text-gold-400 font-bold border-b border-gold-400/40 hover:border-gold-400 transition-colors"
        >
          View All Medicines →
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.label}
            onClick={() => setActiveTab('store')}
            className={`group glass-card rounded-2xl p-4 border bg-gradient-to-b ${cat.color} transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl text-left`}
          >
            <div className="relative w-full h-24 rounded-xl overflow-hidden mb-3">
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-1.5 left-1.5 text-2xl">{cat.emoji}</span>
            </div>
            <h3 className={`text-sm font-bold ${cat.accent} mb-0.5`}>{cat.label}</h3>
            <p className="text-[10px] text-gray-400 leading-snug line-clamp-2">{cat.description}</p>
          </button>
        ))}
      </div>
    </section>
  );
};
