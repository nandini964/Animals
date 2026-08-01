import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  PawPrint, Plus, Heart, Syringe, Calendar, CheckCircle,
  Clock, AlertCircle, Scale, Edit, X, ChevronRight, Award, Activity
} from 'lucide-react';

const speciesEmoji = { Dog: '🐕', Cat: '🐈', Horse: '🐎', Cattle: '🐄', Rabbit: '🐇', Bird: '🦜', Other: '🐾' };

const vaccineBadge = (status) => {
  if (status === 'Completed') return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
  if (status === 'Scheduled') return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
  return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
};

export const PetHealthVault = () => {
  const { pets, setPets, notify } = useApp();
  const [selectedPet, setSelectedPet] = useState(pets[0] || null);
  const [showAddPet, setShowAddPet] = useState(false);
  const [showAddVacc, setShowAddVacc] = useState(false);
  const [form, setForm] = useState({ name: '', species: 'Dog', breed: '', age_years: '', weight_kg: '', health_notes: '' });
  const [vaccForm, setVaccForm] = useState({ vaccine_name: '', date_administered: '', next_due_date: '', status: 'Completed' });

  const handleAddPet = (e) => {
    e.preventDefault();
    if (!form.name || !form.breed) return;
    const newPet = {
      id: Date.now(),
      ...form,
      age_years: parseFloat(form.age_years) || 0,
      weight_kg: parseFloat(form.weight_kg) || 0,
      image_url: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=400',
      vaccinations: [],
    };
    setPets((p) => [...p, newPet]);
    setSelectedPet(newPet);
    setShowAddPet(false);
    setForm({ name: '', species: 'Dog', breed: '', age_years: '', weight_kg: '', health_notes: '' });
    notify(`${newPet.name} added to your Pet Vault!`, 'success');
  };

  const handleAddVacc = (e) => {
    e.preventDefault();
    if (!vaccForm.vaccine_name) return;
    const vacc = { id: Date.now(), ...vaccForm };
    setPets((p) => p.map((pet) =>
      pet.id === selectedPet.id
        ? { ...pet, vaccinations: [...(pet.vaccinations || []), vacc] }
        : pet
    ));
    setSelectedPet((p) => ({ ...p, vaccinations: [...(p.vaccinations || []), vacc] }));
    setShowAddVacc(false);
    setVaccForm({ vaccine_name: '', date_administered: '', next_due_date: '', status: 'Completed' });
    notify('Vaccination record added!', 'success');
  };

  const upcomingVaccinations = pets.flatMap((pet) =>
    (pet.vaccinations || [])
      .filter((v) => v.status === 'Scheduled')
      .map((v) => ({ ...v, petName: pet.name }))
  );

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-white/10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5B869]/10 border border-[#E5B869]/30 text-[#E5B869] text-[10px] font-extrabold mb-2">
            <PawPrint className="w-3.5 h-3.5" /> PET HEALTH VAULT
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your Animal <span className="gold-gradient-text">Health Records</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">All vaccinations, prescriptions, and wellness data in one secure vault.</p>
        </div>
        <button
          onClick={() => setShowAddPet(true)}
          className="btn-gold btn-shine flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-extrabold"
        >
          <Plus className="w-4 h-4" /> Add New Pet / Animal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* ── Pet Selector Column ── */}
        <div className="space-y-3">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">My Pets</p>
          {pets.map((pet) => (
            <button
              key={pet.id}
              onClick={() => setSelectedPet(pet)}
              className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                selectedPet?.id === pet.id
                  ? 'border-[#E5B869]/50 bg-[#E5B869]/10'
                  : 'border-white/10 glass-card hover:border-white/25'
              }`}
            >
              <img src={pet.image_url} alt={pet.name} className="w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{pet.name}</p>
                <p className="text-[10px] text-gray-400 truncate">{speciesEmoji[pet.species] || '🐾'} {pet.species} · {pet.breed}</p>
              </div>
              {selectedPet?.id === pet.id && <ChevronRight className="w-4 h-4 text-[#E5B869] ml-auto shrink-0" />}
            </button>
          ))}

          {/* Upcoming Vaccinations Alert */}
          {upcomingVaccinations.length > 0 && (
            <div className="glass-card rounded-2xl p-4 border border-amber-500/30 bg-amber-500/5 mt-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <p className="text-xs font-bold text-amber-300">Upcoming Boosters</p>
              </div>
              {upcomingVaccinations.map((v) => (
                <div key={v.id} className="text-[10px] text-gray-400 mt-1">
                  <span className="text-white font-semibold">{v.petName}</span> — {v.vaccine_name}
                  {v.next_due_date && <span className="text-amber-400 ml-1">({v.next_due_date})</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Pet Detail Panel (col 3) ── */}
        {selectedPet ? (
          <div className="lg:col-span-3 space-y-5">

            {/* Pet Profile Card */}
            <div className="glass-card rounded-3xl p-6 border border-white/15 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#E5B869]/5 rounded-full blur-[60px] pointer-events-none" />
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 relative z-10">
                <img
                  src={selectedPet.image_url}
                  alt={selectedPet.name}
                  className="w-24 h-24 rounded-3xl object-cover border-2 border-[#E5B869]/40 shadow-lg shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>{selectedPet.name}</h2>
                    <span className="text-2xl">{speciesEmoji[selectedPet.species] || '🐾'}</span>
                  </div>
                  <p className="text-sm text-emerald-400 font-semibold">{selectedPet.species} · {selectedPet.breed}</p>
                  {selectedPet.health_notes && (
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed max-w-lg">{selectedPet.health_notes}</p>
                  )}
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-white/10 relative z-10">
                {[
                  { icon: Calendar, label: 'Age',    value: selectedPet.age_years ? `${selectedPet.age_years} years` : 'Unknown', color: 'text-[#E5B869]' },
                  { icon: Scale,    label: 'Weight',  value: selectedPet.weight_kg ? `${selectedPet.weight_kg} kg` : 'Unknown',  color: 'text-emerald-400' },
                  { icon: Syringe,  label: 'Vaccines', value: `${(selectedPet.vaccinations||[]).length} Recorded`,               color: 'text-sky-400' },
                ].map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="text-center">
                    <Icon className={`w-5 h-5 ${color} mx-auto mb-1`} />
                    <p className={`text-base font-extrabold ${color}`} style={{ fontFamily: 'Playfair Display, serif' }}>{value}</p>
                    <p className="text-[10px] text-gray-500 font-medium">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Vaccination Records */}
            <div className="glass-card rounded-3xl p-6 border border-white/15">
              <div className="flex items-center justify-between mb-5">
                <p className="text-base font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <Syringe className="w-4 h-4 inline mr-2 text-emerald-400" />
                  Vaccination History ({(selectedPet.vaccinations||[]).length})
                </p>
                <button
                  onClick={() => setShowAddVacc(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-500/25 transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Vaccine
                </button>
              </div>

              {(selectedPet.vaccinations||[]).length === 0 ? (
                <div className="text-center py-10 text-gray-500">
                  <Syringe className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm font-semibold">No vaccination records yet</p>
                  <p className="text-xs mt-1">Add your first record to start tracking</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedPet.vaccinations.map((vacc) => (
                    <div key={vacc.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${vaccineBadge(vacc.status)}`}>
                          {vacc.status === 'Completed' ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{vacc.vaccine_name}</p>
                          <p className="text-[10px] text-gray-400">
                            {vacc.date_administered && `Given: ${vacc.date_administered}`}
                            {vacc.next_due_date && ` · Next: ${vacc.next_due_date}`}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${vaccineBadge(vacc.status)}`}>
                        {vacc.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Health Timeline (placeholder) */}
            <div className="glass-card rounded-3xl p-6 border border-white/15">
              <p className="text-base font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                <Activity className="w-4 h-4 inline mr-2 text-[#E5B869]" />
                Recent Health Events
              </p>
              <div className="space-y-3">
                {[
                  { label: 'Weight Check', date: '2026-07-10', detail: `${selectedPet.weight_kg || '—'} kg recorded`, type: 'weight', color: 'bg-sky-500/20 text-sky-400' },
                  { label: 'Vet Consultation (Dr. Sarah)', date: '2026-07-01', detail: 'Seasonal skin allergy treatment plan established.', type: 'consult', color: 'bg-emerald-500/20 text-emerald-400' },
                  { label: 'Medicine: Apoquel 16mg', date: '2026-06-28', detail: 'Prescribed — twice daily for 14 days', type: 'rx', color: 'bg-[#E5B869]/20 text-[#E5B869]' },
                ].map((ev) => (
                  <div key={ev.label} className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/8">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold ${ev.color} shrink-0 mt-0.5`}>{ev.date}</span>
                    <div>
                      <p className="text-xs font-bold text-white">{ev.label}</p>
                      <p className="text-[11px] text-gray-400">{ev.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-3 flex items-center justify-center h-48 glass-card rounded-3xl border border-white/10">
            <div className="text-center text-gray-500">
              <PawPrint className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>Select a pet to view its health records</p>
            </div>
          </div>
        )}
      </div>

      {/* ── Add Pet Modal ── */}
      {showAddPet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card max-w-md w-full p-6 rounded-3xl border border-white/20 relative shadow-2xl">
            <button onClick={() => setShowAddPet(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
            <h3 className="text-xl font-bold text-white mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>Add New Pet</h3>
            <form onSubmit={handleAddPet} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Pet Name *</label>
                  <input required placeholder="e.g. Buddy" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Species</label>
                  <select value={form.species} onChange={e=>setForm({...form,species:e.target.value})}
                    className="w-full p-3 rounded-xl bg-[#131A29] border border-white/15 text-white focus:outline-none">
                    {['Dog','Cat','Horse','Cattle','Rabbit','Bird','Other'].map(s=>(
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-gray-300 font-bold mb-1">Breed *</label>
                <input required placeholder="e.g. Labrador Retriever" value={form.breed} onChange={e=>setForm({...form,breed:e.target.value})}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Age (years)</label>
                  <input type="number" step="0.5" min="0" placeholder="2.5" value={form.age_years} onChange={e=>setForm({...form,age_years:e.target.value})}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Weight (kg)</label>
                  <input type="number" step="0.1" min="0" placeholder="28.4" value={form.weight_kg} onChange={e=>setForm({...form,weight_kg:e.target.value})}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-gray-300 font-bold mb-1">Health Notes</label>
                <textarea rows={2} placeholder="Any existing conditions, allergies, or medical history..." value={form.health_notes} onChange={e=>setForm({...form,health_notes:e.target.value})}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none resize-none" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setShowAddPet(false)} className="w-1/2 py-3 rounded-xl border border-white/15 text-xs font-bold text-gray-300 hover:bg-white/5">Cancel</button>
                <button type="submit" className="w-1/2 btn-gold py-3 rounded-xl text-xs font-bold">Add to Vault</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Add Vaccination Modal ── */}
      {showAddVacc && selectedPet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card max-w-md w-full p-6 rounded-3xl border border-emerald-500/30 relative shadow-2xl">
            <button onClick={() => setShowAddVacc(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
            <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Add Vaccination</h3>
            <p className="text-xs text-gray-400 mb-5">For: <strong className="text-emerald-400">{selectedPet.name}</strong></p>
            <form onSubmit={handleAddVacc} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-bold mb-1">Vaccine Name *</label>
                <input required placeholder="e.g. Rabies 3-Year Booster" value={vaccForm.vaccine_name} onChange={e=>setVaccForm({...vaccForm,vaccine_name:e.target.value})}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Date Administered</label>
                  <input type="date" value={vaccForm.date_administered} onChange={e=>setVaccForm({...vaccForm,date_administered:e.target.value})}
                    className="w-full p-3 rounded-xl bg-[#131A29] border border-white/15 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Next Due Date</label>
                  <input type="date" value={vaccForm.next_due_date} onChange={e=>setVaccForm({...vaccForm,next_due_date:e.target.value})}
                    className="w-full p-3 rounded-xl bg-[#131A29] border border-white/15 text-white focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-gray-300 font-bold mb-1">Status</label>
                <select value={vaccForm.status} onChange={e=>setVaccForm({...vaccForm,status:e.target.value})}
                  className="w-full p-3 rounded-xl bg-[#131A29] border border-white/15 text-white focus:outline-none">
                  {['Completed','Scheduled','Overdue'].map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setShowAddVacc(false)} className="w-1/2 py-3 rounded-xl border border-white/15 text-xs font-bold text-gray-300 hover:bg-white/5">Cancel</button>
                <button type="submit" className="w-1/2 btn-emerald py-3 rounded-xl text-xs font-bold">Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
