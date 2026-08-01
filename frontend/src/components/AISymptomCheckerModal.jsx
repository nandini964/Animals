import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bot, Send, Stethoscope, X, ChevronRight, AlertTriangle,
  Activity, Thermometer, HeartPulse, RefreshCw, ShieldAlert
} from 'lucide-react';

const SYMPTOM_DATABASE = {
  vomiting:    { severity: 'moderate', advice: 'Monitor for 24 hours. Withhold food for 12 hours. Provide fresh water. Seek vet care if vomiting persists more than 24 hours or contains blood.', urgency: 'Monitor' },
  diarrhea:    { severity: 'moderate', advice: 'Keep pet hydrated. Bland diet (boiled chicken & rice) for 48 hours. Seek vet care if diarrhea contains blood or lasts more than 48 hours.', urgency: 'Monitor' },
  lethargy:    { severity: 'moderate', advice: 'Lethargy can indicate many conditions. Check for fever (normal dog temp: 38–39°C). If lasting more than 24 hours, a vet consult is recommended.', urgency: 'Vet Consult' },
  limping:     { severity: 'moderate', advice: 'Restrict activity and check for visible wounds. If limping is severe or involves swelling, an X-ray may be needed. See a vet within 24–48 hours.', urgency: 'Vet Consult' },
  scratching:  { severity: 'low',      advice: 'Likely allergic dermatitis or flea/tick infestation. Check fur for parasites. Consider antihistamines (vet-prescribed). Anti-itch topical treatment may help.', urgency: 'Monitor' },
  sneezing:    { severity: 'low',      advice: 'Could be dust, pollen, or an upper respiratory infection. If accompanied by nasal discharge or fever, a vet visit within 48 hours is recommended.', urgency: 'Monitor' },
  coughing:    { severity: 'moderate', advice: 'Persistent cough could indicate kennel cough, heart disease, or heartworm. If coughing lasts more than 48 hours or is accompanied by difficulty breathing, see a vet immediately.', urgency: 'Vet Consult' },
  seizure:     { severity: 'critical', advice: 'EMERGENCY: Do not put your hands near the pet\'s mouth. Keep it away from stairs/sharp objects. Note seizure duration. Seek emergency vet care immediately after the seizure ends.', urgency: 'Emergency' },
  breathing:   { severity: 'critical', advice: 'EMERGENCY: Difficulty breathing is life-threatening. Keep the pet calm and cool. Rush to an emergency vet clinic immediately. Do not attempt home treatment.', urgency: 'Emergency' },
  bloating:    { severity: 'critical', advice: 'EMERGENCY: Bloating (GDV) in dogs is fatal without prompt surgery. Signs: distended abdomen, unproductive retching, distress. Go to emergency vet immediately.', urgency: 'Emergency' },
  appetite:    { severity: 'low',      advice: 'Loss of appetite can be stress, food change, or illness. If lasting more than 48 hours or accompanied by weight loss, consult a vet.', urgency: 'Monitor' },
  eye:         { severity: 'moderate', advice: 'Discharge, redness, or cloudiness could be conjunctivitis or corneal ulcer. Gently clean with saline. See a vet within 24 hours to prevent permanent damage.', urgency: 'Vet Consult' },
  swelling:    { severity: 'moderate', advice: 'Localized swelling could be an abscess, insect bite, or tumor. If swelling is hot, growing, or causing pain, see a vet within 24 hours.', urgency: 'Vet Consult' },
};

const CHAT_GREETINGS = [
  "Hello! I'm VetCare AI Triage — describe your pet's symptoms in detail and I'll help assess urgency and next steps.",
  "What species and breed is your pet, and what symptoms have you noticed?",
];

const urgencyConfig = {
  Monitor:     { color: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-500/30', label: 'Self-Monitor at Home', icon: Activity },
  'Vet Consult': { color: 'text-amber-400',   bg: 'bg-amber-500/15   border-amber-500/30',   label: 'Schedule Vet Consult', icon: Stethoscope },
  Emergency:   { color: 'text-rose-400',     bg: 'bg-rose-500/15    border-rose-500/40',    label: '🚨 Go to Emergency Vet NOW', icon: ShieldAlert },
};

const analyzeSymptoms = (text) => {
  const lower = text.toLowerCase();
  const matches = Object.entries(SYMPTOM_DATABASE).filter(([key]) => lower.includes(key));
  if (matches.length === 0) return null;
  const sorted = matches.sort((a, b) => {
    const order = { critical: 0, moderate: 1, low: 2 };
    return order[a[1].severity] - order[b[1].severity];
  });
  return sorted[0][1];
};

const QUICK_SYMPTOMS = ['Vomiting', 'Lethargy', 'Scratching / Itching', 'Limping', 'Not Eating', 'Eye Discharge', 'Coughing', 'Bloating'];

export const AISymptomCheckerModal = () => {
  const { showSymptomChecker, setShowSymptomChecker, setActiveTab, setShowEmergencyModal, notify } = useApp();
  const [messages, setMessages] = useState([{ role: 'ai', text: CHAT_GREETINGS[0] }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastResult, setLastResult] = useState(null);

  if (!showSymptomChecker) return null;

  const sendMessage = (text = input.trim()) => {
    if (!text) return;
    const userMsg = { role: 'user', text };
    setMessages((p) => [...p, userMsg]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const result = analyzeSymptoms(text);
      let aiResponse;
      if (result) {
        setLastResult(result);
        aiResponse = {
          role: 'ai',
          text: result.advice,
          urgency: result.urgency,
          severity: result.severity,
        };
      } else {
        aiResponse = {
          role: 'ai',
          text: "I couldn't identify specific symptoms from your description. Could you try rephrasing? Mention specific signs like vomiting, limping, scratching, coughing, seizures, or difficulty breathing. The more detail you provide, the better I can assess.",
        };
      }
      setMessages((p) => [...p, aiResponse]);
      setLoading(false);
    }, 1200);
  };

  const handleReset = () => {
    setMessages([{ role: 'ai', text: CHAT_GREETINGS[0] }]);
    setLastResult(null);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-card w-full max-w-xl rounded-3xl border border-emerald-500/40 shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90dvh' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-emerald-500/5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Bot className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>AI Symptom Triage</h3>
              <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                VetCare AI — Powered by Clinical Database
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleReset} className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white" title="New Chat">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button onClick={() => setShowSymptomChecker(false)} className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="px-5 py-2 bg-amber-500/5 border-b border-amber-500/20 flex items-center gap-2 shrink-0">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <p className="text-[10px] text-amber-300/80">For guidance only — not a substitute for professional veterinary diagnosis.</p>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 scrollbar-none">
          {messages.map((msg, i) => {
            const urgency = msg.urgency ? urgencyConfig[msg.urgency] : null;
            const UIcon = urgency?.icon;
            return (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] space-y-2`}>
                  <div className={`px-4 py-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#E5B869]/20 border border-[#E5B869]/40 text-white rounded-br-md'
                      : 'glass-card border border-white/15 text-gray-200 rounded-bl-md'
                  }`}>
                    {msg.role === 'ai' && (
                      <div className="flex items-center gap-1.5 mb-1.5 text-emerald-400">
                        <Bot className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold uppercase tracking-wide">VetCare AI</span>
                      </div>
                    )}
                    {msg.text}
                  </div>

                  {urgency && (
                    <div className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${urgency.bg} ${urgency.color}`}>
                      <UIcon className="w-4 h-4 shrink-0" />
                      <div className="flex-1">
                        <p className="font-extrabold">{urgency.label}</p>
                        {msg.urgency === 'Emergency' && (
                          <button
                            onClick={() => { setShowSymptomChecker(false); setShowEmergencyModal(true); }}
                            className="text-[10px] underline mt-0.5 block font-normal"
                          >
                            Open Emergency Vet Locator →
                          </button>
                        )}
                        {msg.urgency === 'Vet Consult' && (
                          <button
                            onClick={() => { setShowSymptomChecker(false); setActiveTab('doctors'); }}
                            className="text-[10px] underline mt-0.5 block font-normal"
                          >
                            Book a Vet Consultation →
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="glass-card border border-white/15 px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-2">
                <Bot className="w-4 h-4 text-emerald-400" />
                <div className="flex gap-1">
                  {[0,1,2].map((d) => (
                    <div key={d} className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Symptom Chips */}
        <div className="px-5 py-2 border-t border-white/8 shrink-0">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {QUICK_SYMPTOMS.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-gray-400 hover:text-white hover:border-emerald-500/40 transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Input Row */}
        <div className="px-5 pb-5 pt-3 shrink-0">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Describe symptoms (e.g. 'My dog has been vomiting and is lethargic...')"
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none"
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="p-3 rounded-xl btn-emerald flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
