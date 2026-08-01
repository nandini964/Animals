import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, ShoppingBag, Stethoscope, PawPrint, MapPin } from 'lucide-react';

const navItems = [
  { id: 'home',      label: 'Home',     icon: Home },
  { id: 'store',     label: 'Pharmacy', icon: ShoppingBag },
  { id: 'doctors',   label: 'Vets',     icon: Stethoscope },
  { id: 'pet-vault', label: 'My Pets',  icon: PawPrint },
  { id: 'tracking',  label: 'Track',    icon: MapPin },
];

export const MobileBottomNav = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <nav className="mobile-nav md:hidden">
      {navItems.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition-all duration-200 ${
              isActive ? 'text-gold-500 scale-110' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <div className={`relative p-1.5 rounded-xl mb-0.5 transition-all ${
              isActive ? 'bg-gold-500/20' : ''
            }`}>
              <Icon className="w-5 h-5" />
              {isActive && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-gold-500 rounded-full" />
              )}
            </div>
            <span className={`text-[10px] font-bold leading-none ${isActive ? 'text-gold-400' : 'text-gray-500'}`}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
