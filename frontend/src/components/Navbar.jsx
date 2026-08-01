import React from 'react';
import { useApp } from '../context/AppContext';
import {
  HeartPulse, ShoppingBag, Stethoscope, PawPrint, MapPin,
  ShieldAlert, Bot, UserCheck, Sun, Moon, Award, Sparkles
} from 'lucide-react';

export const Navbar = () => {
  const {
    activeTab, setActiveTab,
    cartCount, setShowCart,
    currentRole, switchRole,
    setShowSymptomChecker, setShowEmergencyModal,
    user, theme, toggleTheme,
  } = useApp();

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">

          {/* ── Logo ── */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#B7791F] via-[#E5B869] to-[#10B981] p-0.5 shadow-[0_0_20px_rgba(229,184,105,0.3)] group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0B0F19] rounded-[10px] flex items-center justify-center">
                <HeartPulse className="w-6 h-6 text-[#E5B869]" />
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-extrabold tracking-tight text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                VetCare<span className="gold-gradient-text">Plus</span>
              </span>
              <p className="text-[10px] text-gray-400 font-medium tracking-wide leading-none mt-0.5">Smart Animal Healthcare</p>
            </div>
          </div>

          {/* ── Desktop Nav Links ── */}
          <nav className="hidden md:flex items-center space-x-1">
            {[
              { id: 'home',      label: 'Home' },
              { id: 'store',     label: 'Pharmacy', icon: ShoppingBag },
              { id: 'doctors',   label: 'Vet Doctors', icon: Stethoscope },
              { id: 'pet-vault', label: 'Pet Vault', icon: PawPrint },
              { id: 'tracking',  label: 'Live Track', icon: MapPin },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === id
                    ? 'bg-[#E5B869]/15 text-[#E5B869] border border-[#E5B869]/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {label}
              </button>
            ))}
          </nav>

          {/* ── Right Action Area ── */}
          <div className="flex items-center gap-2 shrink-0">

            {/* AI Triage (desktop only) */}
            <button
              onClick={() => setShowSymptomChecker(true)}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-[11px] font-bold transition-all"
            >
              <Bot className="w-3.5 h-3.5 animate-pulse" />
              <span>AI Triage</span>
            </button>

            {/* Emergency Vet */}
            <button
              onClick={() => setShowEmergencyModal(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 text-[11px] font-bold transition-all"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Emergency</span>
            </button>

            {/* Loyalty Points badge */}
            {user?.loyalty_points > 0 && (
              <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-500/10 border border-gold-500/30 text-[11px] font-bold text-[#E5B869]">
                <Award className="w-3.5 h-3.5" />
                <span>{user.loyalty_points} pts</span>
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/30 text-gray-300 hover:text-white transition-all"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Role Switcher pill */}
            <div className="hidden xl:flex items-center bg-[#131A29] border border-white/10 rounded-xl p-1 text-[11px] gap-0.5">
              <span className="text-[10px] text-gray-400 font-semibold px-2 flex items-center gap-1">
                <UserCheck className="w-3 h-3 text-[#E5B869]" />
              </span>
              {['customer', 'doctor', 'delivery_agent', 'admin'].map((role) => (
                <button
                  key={role}
                  onClick={() => switchRole(role)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold capitalize transition-all ${
                    currentRole === role
                      ? 'bg-[#E5B869] text-[#0B0F19] shadow-sm'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {role === 'delivery_agent' ? 'Delivery' : role}
                </button>
              ))}
            </div>

            {/* Cart */}
            <button
              onClick={() => setShowCart(true)}
              className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#E5B869]/50 text-gray-200 hover:text-[#E5B869] transition-all"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#E5B869] text-[#0B0F19] font-extrabold text-[10px] flex items-center justify-center shadow-[0_0_8px_rgba(229,184,105,0.5)]">
                  {cartCount}
                </span>
              )}
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
