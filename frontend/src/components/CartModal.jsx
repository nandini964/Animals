import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShoppingBag, X, Plus, Minus, Trash2, Tag, ArrowRight,
  CheckCircle, Award, Truck, Zap
} from 'lucide-react';

const COUPONS = {
  'VETPLUS15': { discount: 15, label: '15% OFF applied!' },
  'FREESHIP':  { discount: 10, label: 'Free delivery coupon applied!' },
  'EXPRESS50': { discount: 50, label: '50% express discount applied!' },
  'WELCOME10': { discount: 10, label: 'Welcome 10% discount applied!' },
};

export const CartModal = () => {
  const {
    showCart, setShowCart, cart, removeFromCart, updateCartQty,
    clearCart, cartTotal, notify, setActiveTab, awardPoints, user
  } = useApp();

  const [coupon, setCoupon]           = useState('');
  const [appliedCoupon, setApplied]   = useState(null);
  const [deliveryType, setDelivery]   = useState('Standard');
  const [orderDone, setOrderDone]     = useState(false);

  if (!showCart) return null;

  const deliveryCost   = deliveryType === 'Express' ? 12.00 : 5.00;
  const discountAmt    = appliedCoupon ? (cartTotal * appliedCoupon.discount) / 100 : 0;
  const grandTotal     = Math.max(0, cartTotal - discountAmt + (cart.length ? deliveryCost : 0));
  const pointsToEarn   = Math.floor(grandTotal * 2); // 2 pts per $1

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const key = coupon.trim().toUpperCase();
    if (COUPONS[key]) {
      setApplied({ ...COUPONS[key], code: key });
      notify(COUPONS[key].label, 'success');
    } else {
      notify('Invalid coupon. Try VETPLUS15 or FREESHIP', 'error');
    }
  };

  const handlePlaceOrder = () => {
    setOrderDone(true);
    awardPoints(pointsToEarn);
    setTimeout(() => {
      clearCart();
      setOrderDone(false);
      setShowCart(false);
      setActiveTab('tracking');
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md">
      <div
        className="glass-card w-full max-w-md h-full flex flex-col border-l border-white/10 shadow-2xl relative"
        style={{ maxHeight: '100dvh' }}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#E5B869]" />
            <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Pharmacy Cart
            </h3>
            {cart.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#E5B869]/20 text-[#E5B869] text-[10px] font-extrabold">
                {cart.length} item{cart.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <button onClick={() => setShowCart(false)} className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ── Body ── */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 scrollbar-none">

          {orderDone ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4 py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Order Confirmed!</h3>
              <p className="text-xs text-gray-300">
                +{pointsToEarn} loyalty points earned! Redirecting to live tracking...
              </p>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E5B869]/10 border border-[#E5B869]/30 text-[#E5B869] text-xs font-bold">
                <Award className="w-4 h-4" />
                <span>Total Points: {(user?.loyalty_points || 120) + pointsToEarn}</span>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4 py-20 text-center">
              <ShoppingBag className="w-14 h-14 text-gray-600" />
              <p className="text-sm font-bold text-gray-400">Your cart is empty</p>
              <button
                onClick={() => { setShowCart(false); setActiveTab('store'); }}
                className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold"
              >
                Browse Medicines →
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                <img src={item.image_url} alt={item.name} className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white line-clamp-1">{item.name}</p>
                  <p className="text-[11px] text-[#E5B869] font-serif font-bold mt-0.5">${item.price.toFixed(2)}</p>
                  {item.prescription_required && (
                    <span className="text-[9px] text-amber-400 font-bold">Rx Required</span>
                  )}
                </div>
                <div className="flex items-center gap-1 bg-[#0B0F19] rounded-lg border border-white/10">
                  <button onClick={() => updateCartQty(item.id, -1)} className="p-1.5 text-gray-400 hover:text-white transition-colors">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-2 text-xs font-bold text-white min-w-[20px] text-center">{item.qty}</span>
                  <button onClick={() => updateCartQty(item.id, 1)} className="p-1.5 text-gray-400 hover:text-white transition-colors">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* ── Footer / Checkout ── */}
        {!orderDone && cart.length > 0 && (
          <div className="px-6 py-5 border-t border-white/10 space-y-4 shrink-0 bg-[#0B0F19]/60 backdrop-blur-md">

            {/* Delivery Toggle */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => setDelivery('Standard')}
                className={`p-2.5 rounded-xl border font-bold flex items-center justify-center gap-1.5 transition-all ${
                  deliveryType === 'Standard'
                    ? 'bg-[#E5B869]/15 border-[#E5B869]/60 text-[#E5B869]'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Truck className="w-3.5 h-3.5" /> Standard ($5)
              </button>
              <button
                onClick={() => setDelivery('Express')}
                className={`p-2.5 rounded-xl border font-bold flex items-center justify-center gap-1.5 transition-all ${
                  deliveryType === 'Express'
                    ? 'bg-amber-500/15 border-amber-500/60 text-amber-400'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" /> Express 1-Hr ($12)
              </button>
            </div>

            {/* Coupon */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Coupon code (e.g. VETPLUS15)"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="flex-1 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white uppercase placeholder:normal-case placeholder:text-gray-500 focus:outline-none"
              />
              <button type="submit" className="px-4 py-2.5 rounded-xl bg-[#E5B869]/20 border border-[#E5B869]/40 text-[#E5B869] text-xs font-bold hover:bg-[#E5B869]/30 transition-all">
                Apply
              </button>
            </form>

            {/* Price Breakdown */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal ({cart.length} items)</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Discount ({appliedCoupon.code} – {appliedCoupon.discount}%)</span>
                  <span>–${discountAmt.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-400">
                <span>{deliveryType} Delivery</span>
                <span>${deliveryCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-white/10">
                <span>Total</span>
                <span className="text-[#E5B869]" style={{ fontFamily: 'Playfair Display, serif' }}>${grandTotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold pt-1">
                <Award className="w-3.5 h-3.5" />
                <span>You'll earn {pointsToEarn} loyalty points on this order!</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handlePlaceOrder}
              className="w-full btn-gold btn-shine py-4 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(229,184,105,0.35)]"
            >
              <span>Pay ${grandTotal.toFixed(2)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}
      </div>
    </div>
  );
};
