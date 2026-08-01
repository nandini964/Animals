import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Gift, Copy, Share2, Award, X, CheckCircle } from 'lucide-react';

export const ReferralModal = () => {
  const { showReferral, setShowReferral, user, notify } = useApp();
  const [copied, setCopied] = useState(false);

  if (!showReferral) return null;

  const referralCode = `VETFRIEND-${(user?.username || 'USER').toUpperCase().slice(0, 6)}`;
  const referralLink = `https://vetcareplus.com/join?ref=${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink).catch(() => {});
    setCopied(true);
    notify('Referral link copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-card max-w-lg w-full p-8 rounded-3xl border border-gold-500/40 relative shadow-2xl overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/10 rounded-full blur-[60px] pointer-events-none" />

        <button onClick={() => setShowReferral(false)} className="absolute top-5 right-5 text-gray-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-6 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#E5B869] to-[#10B981] p-0.5 shadow-[0_0_20px_rgba(229,184,105,0.3)]">
            <div className="w-full h-full bg-[#0B0F19] rounded-[14px] flex items-center justify-center">
              <Gift className="w-7 h-7 text-[#E5B869]" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Refer & <span className="gold-gradient-text">Earn Rewards</span>
            </h3>
            <p className="text-xs text-gray-400">Share VetCare Plus — earn 50 loyalty points per referral</p>
          </div>
        </div>

        {/* How it works */}
        <div className="grid grid-cols-3 gap-3 mb-6 relative z-10">
          {[
            { step: '1', desc: 'Share your unique referral link with pet-owner friends' },
            { step: '2', desc: 'Friend places first order using your code' },
            { step: '3', desc: 'Both of you get 50 loyalty points instantly!' },
          ].map((s) => (
            <div key={s.step} className="glass-card p-3 rounded-2xl border border-white/10 text-center">
              <div className="w-8 h-8 rounded-full bg-[#E5B869] text-[#0B0F19] font-extrabold text-sm flex items-center justify-center mx-auto mb-2">
                {s.step}
              </div>
              <p className="text-[10px] text-gray-400 leading-snug">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Loyalty Balance */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-gold-500/10 border border-gold-500/30 mb-5 relative z-10">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#E5B869]" />
            <span className="text-xs font-bold text-[#E5B869]">Your Current Loyalty Balance</span>
          </div>
          <span className="text-xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            {user?.loyalty_points || 120} pts
          </span>
        </div>

        {/* Referral Code Box */}
        <div className="relative z-10 space-y-3">
          <label className="text-xs font-bold text-gray-300 block">Your Unique Referral Code:</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 p-3 rounded-xl bg-white/5 border border-white/15 font-mono text-sm font-bold text-[#E5B869] tracking-wider">
              {referralCode}
            </div>
            <button
              onClick={handleCopy}
              className={`p-3 rounded-xl border transition-all ${
                copied
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                  : 'bg-white/5 border-white/15 text-gray-300 hover:text-white hover:border-gold-500/40'
              }`}
            >
              {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>

          {/* Share Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={handleCopy}
              className="py-3 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-gray-300 hover:text-white flex items-center justify-center gap-2"
            >
              <Copy className="w-4 h-4" /> Copy Link
            </button>
            <button
              onClick={() => { notify('Opening share dialog...', 'info'); }}
              className="py-3 rounded-xl btn-gold text-xs font-bold flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" /> Share Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
