import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search, Filter, Star, ShoppingCart, Heart, Package,
  ChevronDown, Sparkles, AlertCircle, CheckCircle, SlidersHorizontal
} from 'lucide-react';

const CATEGORIES = ['All', 'Flea & Tick', 'Antibiotics', 'Supplements', 'Vaccines', 'Pain Relief'];
const ANIMALS    = ['All', 'dog', 'cat', 'cattle', 'poultry', 'horse'];
const SORTS      = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Top Rated', 'In Stock'];

const animalEmoji = { dog: '🐕', cat: '🐈', cattle: '🐄', poultry: '🐓', horse: '🐎', all: '🌍' };

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1,2,3,4,5].map((s) => (
      <Star
        key={s}
        className={`w-3 h-3 ${s <= Math.round(rating) ? 'text-[#E5B869] fill-[#E5B869]' : 'text-gray-600'}`}
      />
    ))}
  </div>
);

const MedCard = ({ med, onAdd, isWishlisted, onWishlist }) => {
  const isOut  = med.stock === 0;
  const isLow  = med.stock > 0 && med.stock <= 15;
  return (
    <div className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#E5B869]/35 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={med.image_url}
          alt={med.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className="px-2 py-0.5 rounded-full bg-[#E5B869]/90 text-[#0B0F19] text-[9px] font-extrabold tracking-wide">
            {animalEmoji[med.animal_type] || '🌍'} {med.animal_type.toUpperCase()}
          </span>
          {med.prescription_required && (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/90 text-white text-[9px] font-extrabold flex items-center gap-1">
              <AlertCircle className="w-2.5 h-2.5" /> Rx REQUIRED
            </span>
          )}
        </div>

        {/* Stock badge */}
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
            isOut  ? 'bg-rose-500/90 text-white' :
            isLow  ? 'bg-amber-500/90 text-white' :
                     'bg-emerald-500/90 text-white'
          }`}>
            {isOut ? 'Out of Stock' : isLow ? `Low (${med.stock})` : 'In Stock'}
          </span>
        </div>

        {/* Wishlist */}
        <button
          onClick={() => onWishlist(med.id)}
          className={`absolute bottom-3 right-3 p-2 rounded-xl backdrop-blur-sm border transition-all ${
            isWishlisted
              ? 'bg-rose-500/80 border-rose-400 text-white'
              : 'bg-black/40 border-white/20 text-white/70 hover:text-rose-300 hover:bg-rose-500/30'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="mb-1">
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide">{med.category}</span>
        </div>
        <h3 className="text-sm font-bold text-white leading-tight line-clamp-2 mb-2">{med.name}</h3>

        {/* Rating row */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={med.rating || 4.5} />
          <span className="text-[10px] text-gray-400 font-medium">{med.rating || '4.5'} ({med.reviews_count || 0})</span>
        </div>

        <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-2 mb-3 flex-1">
          {med.description}
        </p>

        {/* Price + Cart */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/8">
          <div>
            <p className="text-xl font-extrabold text-[#E5B869]" style={{ fontFamily: 'Playfair Display, serif' }}>
              ${parseFloat(med.price).toFixed(2)}
            </p>
            {isLow && (
              <p className="text-[9px] text-amber-400 font-bold">Only {med.stock} left!</p>
            )}
          </div>
          <button
            onClick={() => !isOut && onAdd(med)}
            disabled={isOut}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
              isOut
                ? 'bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed'
                : 'btn-gold btn-shine'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {isOut ? 'Sold Out' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const MedicineCatalog = () => {
  const { medicines, addToCart, setShowCart } = useApp();

  const [search,    setSearch]    = useState('');
  const [category,  setCategory]  = useState('All');
  const [animal,    setAnimal]    = useState('All');
  const [sortBy,    setSortBy]    = useState('Featured');
  const [rxOnly,    setRxOnly]    = useState(false);
  const [inStockOnly, setInStock] = useState(false);
  const [wishlist,  setWishlist]  = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const toggleWishlist = (id) => {
    setWishlist((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
  };

  const filtered = useMemo(() => {
    let list = [...medicines];
    if (search)     list = list.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()) || m.description?.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') list = list.filter((m) => m.category === category);
    if (animal   !== 'All') list = list.filter((m) => m.animal_type === animal || m.animal_type === 'all');
    if (rxOnly)             list = list.filter((m) => m.prescription_required);
    if (inStockOnly)        list = list.filter((m) => m.stock > 0);

    switch (sortBy) {
      case 'Price: Low to High':  list.sort((a,b) => a.price - b.price); break;
      case 'Price: High to Low':  list.sort((a,b) => b.price - a.price); break;
      case 'Top Rated':           list.sort((a,b) => (b.rating||0) - (a.rating||0)); break;
      case 'In Stock':            list.sort((a,b) => b.stock - a.stock); break;
    }
    return list;
  }, [medicines, search, category, animal, rxOnly, inStockOnly, sortBy]);

  const handleAdd = (med) => {
    addToCart(med);
    setTimeout(() => setShowCart(true), 300);
  };

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5B869]/10 border border-[#E5B869]/30 text-[#E5B869] text-[10px] font-extrabold mb-2">
            <Package className="w-3.5 h-3.5" />
            CERTIFIED VETERINARY MEDICINE CATALOG
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            {category === 'All' ? 'All Medicines' : category}
            {animal !== 'All' && <span className="text-gray-400 text-xl"> — {animalEmoji[animal]} {animal}</span>}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''} · {medicines.filter(m=>m.stock>0).length} items in stock
          </p>
        </div>

        {/* Sort Dropdown */}
        <div className="relative w-full sm:w-56">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl bg-[#131A29] border border-white/10 text-xs text-white font-semibold focus:outline-none"
          >
            {SORTS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Search + Filter Bar */}
      <div className="space-y-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search medicines, ingredients, conditions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#131A29] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">×</button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-xs font-bold transition-all ${
              showFilters
                ? 'bg-[#E5B869]/20 border-[#E5B869]/50 text-[#E5B869]'
                : 'bg-white/5 border-white/10 text-gray-300 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Category */}
              <div>
                <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-wider mb-2">Category</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                        category === c
                          ? 'bg-[#E5B869] text-[#0B0F19]'
                          : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Animal Type */}
              <div>
                <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-wider mb-2">Animal Type</p>
                <div className="flex flex-wrap gap-2">
                  {ANIMALS.map((a) => (
                    <button
                      key={a}
                      onClick={() => setAnimal(a)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold capitalize transition-all ${
                        animal === a
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {animalEmoji[a] || ''} {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Toggle filters */}
            <div className="flex items-center gap-4 pt-2 border-t border-white/8">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-300 font-semibold">
                <input type="checkbox" checked={rxOnly} onChange={(e)=>setRxOnly(e.target.checked)} className="accent-[#E5B869] rounded" />
                Prescription Only
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-300 font-semibold">
                <input type="checkbox" checked={inStockOnly} onChange={(e)=>setInStock(e.target.checked)} className="accent-emerald-400 rounded" />
                In Stock Only
              </label>
              <button
                onClick={() => { setCategory('All'); setAnimal('All'); setRxOnly(false); setInStock(false); setSearch(''); setSortBy('Featured'); }}
                className="text-[11px] text-rose-400 font-bold hover:text-rose-300 ml-auto"
              >
                Reset All
              </button>
            </div>
          </div>
        )}

        {/* Quick category pills (always visible) */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                category === c
                  ? 'bg-[#E5B869] text-[#0B0F19]'
                  : 'glass-card border border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Package className="w-14 h-14 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 font-bold text-base">No medicines found</p>
          <p className="text-gray-500 text-xs mt-1">Try adjusting your search or filters</p>
          <button onClick={() => { setCategory('All'); setAnimal('All'); setSearch(''); }} className="mt-4 btn-gold px-5 py-2.5 rounded-xl text-xs font-bold">
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((med) => (
            <MedCard
              key={med.id}
              med={med}
              onAdd={handleAdd}
              isWishlisted={wishlist.includes(med.id)}
              onWishlist={toggleWishlist}
            />
          ))}
        </div>
      )}
    </section>
  );
};
