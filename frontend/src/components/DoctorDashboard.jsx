import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar, Clock, User, CheckCircle, X, FileText,
  Video, Stethoscope, Pill, Activity, ChevronRight, Award, AlertCircle
} from 'lucide-react';

const appointments = [
  {
    id: 1, petName: 'Luna', petType: 'Dog (Golden Retriever)', owner: 'Amanda Foster',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    time: '9:30 AM', reason: 'Seasonal skin allergy – itching & redness', status: 'confirmed',
    petImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 2, petName: 'Milo', petType: 'Cat (Persian White)', owner: 'Sophie Chen',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    time: '11:30 AM', reason: 'Annual wellness exam & FVRCP booster', status: 'pending',
    petImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 3, petName: 'Rex', petType: 'Dog (German Shepherd)', owner: 'Marcus Williams',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    time: '2:00 PM', reason: 'Joint stiffness – possible canine osteoarthritis', status: 'confirmed',
    petImage: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 4, petName: 'Thunder', petType: 'Horse (Thoroughbred)', owner: 'Raj Kumar',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    time: '4:00 PM', reason: 'Post-performance hoof check & supplement consultation', status: 'pending',
    petImage: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=150',
  },
];

const pendingPrescriptions = [
  { id: 101, patient: 'Luna / Amanda F.', medicine: 'Apoquel 16mg × 30 tabs', note: 'Allergy dermatitis – twice daily', due: 'Today' },
  { id: 102, patient: 'Rex / Marcus W.',  medicine: 'Meloxicam Oral 50mL',     note: 'Osteoarthritis pain relief',     due: 'Today' },
  { id: 103, patient: 'Thunder / Raj K.', medicine: 'EquiFlex Powder 2kg',     note: 'Biotin hoof supplementation',    due: 'Tomorrow' },
];

export const DoctorDashboard = () => {
  const { notify } = useApp();
  const [appts, setAppts] = useState(appointments);
  const [rxList, setRxList] = useState(pendingPrescriptions);
  const [activeConsult, setActiveConsult] = useState(null);
  const [prescNote, setPrescNote] = useState('');

  const approve = (id) => {
    setAppts((p) => p.map((a) => a.id === id ? { ...a, status: 'confirmed' } : a));
    notify('Appointment confirmed & patient notified!', 'success');
  };

  const reject = (id) => {
    setAppts((p) => p.filter((a) => a.id !== id));
    notify('Appointment rescheduled & patient notified.', 'warning');
  };

  const issueRx = (id) => {
    setRxList((p) => p.filter((r) => r.id !== id));
    notify('Prescription issued & linked to Pet Health Vault!', 'success');
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-white/10 gap-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold tracking-widest uppercase mb-2">
            Doctor Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Dr. Sarah Jenkins — <span className="emerald-gradient-text">Dashboard</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">DVM, M.V.Sc — Small Animals &amp; Canine Specialist · 4 appointments today</p>
        </div>

        {/* Quick Stats */}
        <div className="flex gap-3 flex-wrap">
          {[
            { v: appts.filter(a=>a.status==='confirmed').length, l: 'Confirmed', c: 'text-emerald-400' },
            { v: appts.filter(a=>a.status==='pending').length,   l: 'Pending',   c: 'text-amber-400' },
            { v: rxList.length, l: 'Pending Rx', c: 'text-[#E5B869]' },
          ].map(({v,l,c}) => (
            <div key={l} className="glass-card px-4 py-3 rounded-2xl border border-white/10 text-center min-w-[80px]">
              <p className={`text-2xl font-extrabold ${c}`} style={{fontFamily:'Playfair Display,serif'}}>{v}</p>
              <p className="text-[10px] text-gray-400 font-semibold">{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Appointments List (col 2) ── */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-sm font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            <Calendar className="w-4 h-4 inline mr-2 text-[#E5B869]" />
            Today's Appointments — {new Date().toLocaleDateString('en-US', {weekday:'long',month:'long',day:'numeric'})}
          </p>

          {appts.map((apt) => (
            <div key={apt.id} className={`glass-card rounded-3xl p-5 border transition-all hover:-translate-y-0.5 ${
              apt.status === 'confirmed' ? 'border-emerald-500/30' : 'border-amber-500/30'
            }`}>
              <div className="flex items-start gap-4">
                {/* Pet image */}
                <img src={apt.petImage} alt={apt.petName} className="w-14 h-14 rounded-2xl object-cover border border-white/15 shrink-0" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <span className="text-base font-bold text-white">{apt.petName}</span>
                      <span className="text-xs text-gray-400 ml-2">— {apt.petType}</span>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 ${
                      apt.status === 'confirmed'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {apt.status === 'confirmed' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3 animate-pulse" />}
                      {apt.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mt-1 text-[11px] text-gray-400">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" />{apt.owner}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#E5B869]" />{apt.time}</span>
                  </div>

                  <p className="text-[11px] text-gray-300 mt-2 leading-relaxed">
                    <AlertCircle className="w-3 h-3 inline mr-1 text-amber-400" />
                    <span className="font-semibold">Chief Complaint:</span> {apt.reason}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/8">
                <button
                  onClick={() => setActiveConsult(apt)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl btn-emerald text-[11px] font-bold"
                >
                  <Video className="w-3.5 h-3.5" /> Start Consult
                </button>
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E5B869]/15 border border-[#E5B869]/40 text-[#E5B869] text-[11px] font-bold hover:bg-[#E5B869]/25 transition">
                  <FileText className="w-3.5 h-3.5" /> View Medical Records
                </button>
                {apt.status === 'pending' && (
                  <>
                    <button onClick={()=>approve(apt.id)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30 hover:bg-emerald-500/30 transition">
                      <CheckCircle className="w-3.5 h-3.5" /> Confirm
                    </button>
                    <button onClick={()=>reject(apt.id)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/15 text-rose-300 text-[11px] font-bold border border-rose-500/30 hover:bg-rose-500/25 transition">
                      <X className="w-3.5 h-3.5" /> Reschedule
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ── Right Column ── */}
        <div className="space-y-5">

          {/* Pending Prescriptions */}
          <div className="glass-card rounded-3xl p-5 border border-[#E5B869]/20">
            <p className="text-sm font-bold text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              <Pill className="w-4 h-4 text-[#E5B869]" /> Pending Prescriptions
            </p>
            {rxList.length === 0 ? (
              <p className="text-xs text-gray-400 italic">All prescriptions issued!</p>
            ) : (
              <div className="space-y-3">
                {rxList.map((rx) => (
                  <div key={rx.id} className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                    <p className="text-xs font-bold text-white">{rx.patient}</p>
                    <p className="text-[10px] text-[#E5B869] font-semibold">{rx.medicine}</p>
                    <p className="text-[10px] text-gray-400">{rx.note}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-amber-400 font-bold">Due: {rx.due}</span>
                      <button onClick={()=>issueRx(rx.id)} className="text-[10px] font-bold text-emerald-400 hover:text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-lg transition">
                        Issue Rx
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Weekly stats */}
          <div className="glass-card rounded-3xl p-5 border border-white/10">
            <p className="text-sm font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              <Activity className="w-4 h-4 inline mr-1 text-emerald-400" /> This Week
            </p>
            {[
              { label: 'Consultations',   value: 22, total: 30, color: 'bg-emerald-400' },
              { label: 'Prescriptions',   value: 17, total: 22, color: 'bg-[#E5B869]' },
              { label: 'Follow-up Calls', value: 8,  total: 12, color: 'bg-sky-400' },
            ].map(({ label, value, total, color }) => (
              <div key={label} className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{label}</span>
                  <span className="font-bold text-white">{value}/{total}</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${(value/total)*100}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Earnings card */}
          <div className="glass-card rounded-3xl p-5 border border-[#E5B869]/25 bg-gradient-to-br from-[#E5B869]/5 to-transparent">
            <p className="text-[10px] font-bold text-[#E5B869] uppercase tracking-widest">Monthly Earnings</p>
            <p className="text-3xl font-extrabold text-white mt-1 mb-0.5" style={{ fontFamily: 'Playfair Display, serif' }}>$2,860</p>
            <p className="text-[11px] text-emerald-400 font-semibold">↑ 12% vs last month</p>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-gray-400">Avg per consult</span>
              <span className="font-bold text-white">$55.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Video Consult Modal ── */}
      {activeConsult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="glass-card max-w-lg w-full rounded-3xl border border-emerald-500/40 overflow-hidden shadow-2xl">
            {/* Simulated video feed */}
            <div className="relative h-52 bg-gradient-to-br from-[#0B0F19] to-[#1E293B] flex items-center justify-center">
              <div className="text-center">
                <Video className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
                <p className="text-xs text-gray-300 font-semibold">Secure Video Consultation Active</p>
                <p className="text-[10px] text-emerald-400 font-bold animate-pulse mt-1">● LIVE — 00:00:00</p>
              </div>
              {/* Pet badge overlay */}
              <div className="absolute bottom-3 right-3">
                <img src={activeConsult.petImage} alt="" className="w-12 h-12 rounded-xl object-cover border-2 border-emerald-400/60" />
              </div>
            </div>

            <div className="p-5">
              <p className="text-base font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Consultation — {activeConsult.petName} · {activeConsult.owner}
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5 mb-4">{activeConsult.reason}</p>
              <label className="text-xs font-bold text-gray-300 block mb-1">Doctor's Notes / Diagnosis</label>
              <textarea
                rows={3}
                placeholder="Write clinical notes, prescriptions, and follow-up instructions here..."
                value={prescNote}
                onChange={(e) => setPrescNote(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-gray-500 focus:outline-none resize-none"
              />
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => { setActiveConsult(null); setPrescNote(''); notify('Consultation completed & notes saved!', 'success'); }}
                  className="flex-1 btn-emerald py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" /> End & Save
                </button>
                <button onClick={() => setActiveConsult(null)} className="flex-1 border border-white/15 py-3 rounded-xl text-xs font-bold text-gray-300 hover:bg-white/5">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
