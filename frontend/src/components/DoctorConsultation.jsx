import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Stethoscope, Calendar, Clock, MapPin, Star, Video,
  CheckCircle, X, ChevronRight, Award, Shield, DollarSign, User, Sparkles
} from 'lucide-react';

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1,2,3,4,5].map((s) => (
      <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-[#E5B869] fill-[#E5B869]' : 'text-gray-600'}`} />
    ))}
  </div>
);

export const DoctorConsultation = () => {
  const { doctors, notify } = useApp();
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [petNote, setPetNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleBook = (e) => {
    e.preventDefault();
    if (!selectedSlot) { notify('Please select a time slot', 'warning'); return; }
    setConfirmed(true);
    notify(`Appointment booked with ${selectedDoc.name} at ${selectedSlot}!`, 'success');
    setTimeout(() => { setSelectedDoc(null); setSelectedSlot(null); setPetNote(''); setConfirmed(false); }, 3000);
  };

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-extrabold mb-3">
          <Stethoscope className="w-3.5 h-3.5" /> BOARD-CERTIFIED VETERINARY SPECIALISTS
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
          Book a <span className="emerald-gradient-text">Vet Consultation</span>
        </h2>
        <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
          Choose from our panel of specialist vets, select a time slot, and book a video or in-clinic consultation instantly.
        </p>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className={`glass-card rounded-3xl p-5 border transition-all duration-300 hover:-translate-y-1 cursor-pointer group ${
              selectedDoc?.id === doc.id
                ? 'border-emerald-500/60 bg-emerald-500/5 shadow-[0_0_30px_rgba(16,185,129,0.15)]'
                : 'border-white/10 hover:border-emerald-500/30'
            }`}
            onClick={() => { setSelectedDoc(doc); setSelectedSlot(null); }}
          >
            {/* Doctor Photo */}
            <div className="relative mb-4">
              <img
                src={doc.image_url}
                alt={doc.name}
                className="w-full h-40 object-cover rounded-2xl border border-white/10"
              />
              {/* Available badge */}
              <div className="absolute top-2 right-2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm border border-emerald-500/40 text-emerald-400 text-[9px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available
              </div>
            </div>

            <h3 className="text-sm font-bold text-white">{doc.name}</h3>
            <p className="text-[11px] text-emerald-400 font-semibold mt-0.5 line-clamp-2">{doc.specialization}</p>
            <p className="text-[10px] text-gray-400 mt-1">{doc.experience_years} yrs experience</p>

            {/* Rating Row */}
            <div className="flex items-center gap-2 mt-2">
              <StarRating rating={doc.rating} />
              <span className="text-[10px] text-gray-400">{doc.rating} ({doc.reviews_count})</span>
            </div>

            {/* Fee + CTA */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/8">
              <div>
                <span className="text-lg font-extrabold text-[#E5B869]" style={{ fontFamily: 'Playfair Display, serif' }}>${doc.consultation_fee}</span>
                <span className="text-[10px] text-gray-500 ml-1">/ consult</span>
              </div>
              <button className={`text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 ${
                selectedDoc?.id === doc.id
                  ? 'bg-emerald-500 text-white'
                  : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25'
              }`}>
                {selectedDoc?.id === doc.id ? <CheckCircle className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
                {selectedDoc?.id === doc.id ? 'Selected' : 'Book'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Panel */}
      {selectedDoc && (
        <div className="glass-card rounded-3xl border border-emerald-500/30 overflow-hidden shadow-2xl">

          {confirmed ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Appointment Confirmed!</h3>
              <p className="text-sm text-gray-300">
                <strong className="text-emerald-400">{selectedDoc.name}</strong> · {selectedSlot}
              </p>
              <p className="text-xs text-gray-400">You'll receive a confirmation email and video link shortly.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">

              {/* Left: Doctor info */}
              <div className="p-8 border-r border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <img src={selectedDoc.image_url} alt="" className="w-16 h-16 rounded-2xl object-cover border border-white/15" />
                  <div>
                    <p className="text-lg font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>{selectedDoc.name}</p>
                    <p className="text-xs text-emerald-400 font-semibold">{selectedDoc.specialization}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{selectedDoc.qualifications}</p>
                  </div>
                </div>

                {/* Clinic Location */}
                <div className="flex items-start gap-2 p-3 rounded-xl bg-white/5 border border-white/10 mb-5 text-xs text-gray-300">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  {selectedDoc.clinic_address}
                </div>

                {/* Trust Badges */}
                <div className="space-y-2">
                  {[
                    { icon: Shield,    label: 'Board-certified & verified by VetCare Plus' },
                    { icon: Video,     label: 'Video & in-clinic consultations available' },
                    { icon: Award,     label: `${selectedDoc.reviews_count} 5-star patient reviews` },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2 text-[11px] text-gray-400">
                      <Icon className="w-4 h-4 text-[#E5B869] shrink-0" />
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Booking Form */}
              <div className="p-8">
                <p className="text-xs font-bold text-[#E5B869] uppercase tracking-widest mb-3">Select Time Slot</p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {selectedDoc.available_slots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        selectedSlot === slot
                          ? 'bg-[#E5B869] text-[#0B0F19] border-transparent shadow-[0_0_12px_rgba(229,184,105,0.4)]'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:border-white/30'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" /> {slot}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleBook} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-300 block mb-1">Describe your pet's condition</label>
                    <textarea
                      rows={3}
                      placeholder="Brief description of symptoms, affected pet name, species, and age..."
                      value={petNote}
                      onChange={(e) => setPetNote(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/8 text-xs">
                    <div>
                      <span className="text-gray-400">Consultation Fee: </span>
                      <span className="font-extrabold text-[#E5B869]" style={{ fontFamily: 'Playfair Display, serif' }}>${selectedDoc.consultation_fee}</span>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setSelectedDoc(null)} className="px-4 py-2.5 rounded-xl border border-white/15 text-gray-300 font-bold hover:bg-white/5">
                        Cancel
                      </button>
                      <button type="submit" className="btn-emerald px-5 py-2.5 rounded-xl font-bold flex items-center gap-2">
                        <Video className="w-4 h-4" /> Book Consultation
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
