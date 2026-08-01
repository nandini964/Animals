import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiFetch } from '../api';

const AppContext = createContext();

/* ─── Rich Static Mock Data (used if API is unavailable) ──────────── */
const MOCK_MEDICINES = [
  {
    id: 1, name: "NexGard Spectra Chewable for Dogs (15-30kg)", category: "Flea & Tick",
    animal_type: "dog", price: 38.50, stock: 42, prescription_required: false, rating: 4.9, reviews_count: 64,
    image_url: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400",
    description: "Monthly chewable treatment for fleas, ticks, heartworm, and intestinal worms in medium to large dogs.",
    dosage_instructions: "Give 1 chewable monthly with or without food."
  },
  {
    id: 2, name: "Apoquel 16mg Allergy Relief Tablets", category: "Antibiotics",
    animal_type: "dog", price: 64.99, stock: 8, prescription_required: true, rating: 4.8, reviews_count: 38,
    image_url: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=400",
    description: "Fast-acting relief for itchiness and inflammation associated with allergic dermatitis in dogs.",
    dosage_instructions: "Take twice daily for up to 14 days, then once daily maintenance."
  },
  {
    id: 3, name: "Revolution Plus Spot-On Solution for Cats", category: "Flea & Tick",
    animal_type: "cat", price: 42.00, stock: 65, prescription_required: false, rating: 4.9, reviews_count: 52,
    image_url: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=400",
    description: "6-in-1 monthly topical treatment for cats protecting against fleas, ticks, ear mites, roundworms, and hookworms.",
    dosage_instructions: "Apply 1 tube directly to skin at base of neck monthly."
  },
  {
    id: 4, name: "Cosequin Maximum Strength Joint Supplement", category: "Supplements",
    animal_type: "all", price: 29.95, stock: 90, prescription_required: false, rating: 4.7, reviews_count: 29,
    image_url: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&q=80&w=400",
    description: "Glucosamine and Chondroitin chewable tablets to support joint health, mobility, and cartilage health.",
    dosage_instructions: "Initial period 4-6 weeks: 2 tablets daily. Maintenance: 1 tablet daily."
  },
  {
    id: 5, name: "Mastitis Guard Antibiotic Injection for Livestock", category: "Antibiotics",
    animal_type: "cattle", price: 85.00, stock: 5, prescription_required: true, rating: 4.8, reviews_count: 17,
    image_url: "https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&q=80&w=400",
    description: "Broad-spectrum intramammary antibiotic formulation for bovine mastitis control in dairy cattle.",
    dosage_instructions: "Administer 1 syringe per affected quarter after milking. Repeat in 24 hours."
  },
  {
    id: 6, name: "PoultryVax Newcastle & IB Booster Drops", category: "Vaccines",
    animal_type: "poultry", price: 18.50, stock: 120, prescription_required: true, rating: 4.9, reviews_count: 44,
    image_url: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=400",
    description: "Live vaccine strain for oral drinking water or eye-drop immunization of poultry flocks.",
    dosage_instructions: "Dilute 1000 doses in cool clean water for morning intake."
  },
  {
    id: 7, name: "EquiFlex Joint & Hoof Care Powder for Horses", category: "Supplements",
    animal_type: "horse", price: 75.20, stock: 25, prescription_required: false, rating: 4.8, reviews_count: 21,
    image_url: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=400",
    description: "Biotin, MSM, and Collagen enriched formula for high performance horses and hoof strength.",
    dosage_instructions: "Mix 1 scoop into daily grain feed."
  },
  {
    id: 8, name: "Meloxicam Oral Suspension Pain Relief", category: "Pain Relief",
    animal_type: "all", price: 32.40, stock: 50, prescription_required: true, rating: 4.7, reviews_count: 33,
    image_url: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400",
    description: "Non-steroidal anti-inflammatory drug (NSAID) for relief of postoperative pain and chronic osteoarthritis.",
    dosage_instructions: "Administer with food using enclosed syringe as per body weight."
  },
  {
    id: 9, name: "Bravecto Chewable Tablet 3-Month Protection", category: "Flea & Tick",
    animal_type: "dog", price: 55.00, stock: 38, prescription_required: false, rating: 4.9, reviews_count: 78,
    image_url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=400",
    description: "Single-dose chewable tablet that kills fleas and ticks for 3 months. Effective against 4 tick species.",
    dosage_instructions: "Administer with food once every 12 weeks."
  },
  {
    id: 10, name: "Royal Canin Renal Feline Veterinary Diet", category: "Supplements",
    animal_type: "cat", price: 48.75, stock: 0, prescription_required: true, rating: 4.6, reviews_count: 25,
    image_url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=400",
    description: "Veterinary prescription diet for cats with chronic kidney disease. Reduced phosphorus & protein formula.",
    dosage_instructions: "Feed as sole diet per vet instructions. Available in 2kg and 4kg bags."
  },
  {
    id: 11, name: "Ivermectin 1% Injectable Cattle & Swine", category: "Antibiotics",
    animal_type: "cattle", price: 29.00, stock: 60, prescription_required: true, rating: 4.7, reviews_count: 31,
    image_url: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=400",
    description: "Broad-spectrum antiparasitic for cattle controlling roundworms, lungworms, mites and lice.",
    dosage_instructions: "Subcutaneous injection only. 1 mL per 50 kg bodyweight."
  },
  {
    id: 12, name: "ProHeart 12 Heartworm Prevention Injection", category: "Vaccines",
    animal_type: "dog", price: 92.00, stock: 14, prescription_required: true, rating: 5.0, reviews_count: 47,
    image_url: "https://images.unsplash.com/photo-1601758003122-53c40e686a19?auto=format&fit=crop&q=80&w=400",
    description: "Annual injectable microsphere heartworm prevention — eliminates monthly tablet compliance issues.",
    dosage_instructions: "Veterinarian administered. Single injection provides 12-month protection."
  },
];

const MOCK_DOCTORS = [
  {
    id: 1, name: "Dr. Sarah Jenkins", specialization: "Small Animals & Canine Specialist",
    experience_years: 12, qualifications: "DVM, M.V.Sc (Internal Medicine) — Cornell University",
    consultation_fee: 45.00, rating: 4.9, reviews_count: 64, is_available: true,
    image_url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    clinic_address: "450 Healthcare Ave, Suite 201, Downtown Medical Center",
    lat: 37.7749, lng: -122.4194,
    available_slots: ["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM"]
  },
  {
    id: 2, name: "Dr. Robert Vance", specialization: "Cattle, Dairy & Livestock Expert",
    experience_years: 18, qualifications: "DVM, Ph.D. Bovine Surgery & Herd Management",
    consultation_fee: 60.00, rating: 4.8, reviews_count: 42, is_available: true,
    image_url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    clinic_address: "88 Farmstead Lane, Valley Agro & Dairy Clinic",
    lat: 37.7650, lng: -122.4310,
    available_slots: ["10:00 AM", "01:00 PM", "03:30 PM"]
  },
  {
    id: 3, name: "Dr. Elena Rostova", specialization: "Feline Medicine & Exotic Pets",
    experience_years: 9, qualifications: "DVM, DABVP (Feline Practice Board Certified)",
    consultation_fee: 50.00, rating: 5.0, reviews_count: 89, is_available: true,
    image_url: "https://images.unsplash.com/photo-1594824813566-78a946e3a9c7?auto=format&fit=crop&q=80&w=400",
    clinic_address: "120 Whisker Way, Premium Pet Care Center",
    lat: 37.7890, lng: -122.4010,
    available_slots: ["09:00 AM", "11:30 AM", "02:00 PM", "05:00 PM"]
  },
  {
    id: 4, name: "Dr. Michael Zhang", specialization: "Veterinary Surgery & Orthopedics",
    experience_years: 15, qualifications: "DVM, DACVS (Board Certified Veterinary Surgeon)",
    consultation_fee: 75.00, rating: 4.9, reviews_count: 51, is_available: true,
    image_url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400",
    clinic_address: "900 Surgical Bay Road, Metro Animal Medical Center",
    lat: 37.7550, lng: -122.4200,
    available_slots: ["10:30 AM", "03:00 PM"]
  },
];

const MOCK_PETS = [
  {
    id: 1, name: "Luna", species: "Dog", breed: "Golden Retriever", age_years: 3.5, weight_kg: 28.4,
    image_url: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400",
    health_notes: "Healthy, active dog. Mild skin allergy in summer — seasonal dermatitis.",
    vaccinations: [
      { id: 1, vaccine_name: "Rabies Booster (3-Yr)", date_administered: "2025-06-15", next_due_date: "2028-06-15", status: "Completed" },
      { id: 2, vaccine_name: "DHPP (Distemper, Parvovirus)", date_administered: "2025-10-10", next_due_date: "2026-10-10", status: "Scheduled" },
      { id: 3, vaccine_name: "Bordetella (Kennel Cough)", date_administered: "2025-11-01", next_due_date: "2026-11-01", status: "Scheduled" },
    ]
  },
  {
    id: 2, name: "Milo", species: "Cat", breed: "Persian White", age_years: 2.0, weight_kg: 4.2,
    image_url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400",
    health_notes: "Indoor cat. Prone to hairballs — on fiber diet. Annual dental cleaning recommended.",
    vaccinations: [
      { id: 4, vaccine_name: "FVRCP Combination Vaccine", date_administered: "2025-08-01", next_due_date: "2026-08-01", status: "Completed" },
      { id: 5, vaccine_name: "FeLV (Feline Leukemia)", date_administered: "2025-08-01", next_due_date: "2026-08-01", status: "Completed" },
    ]
  },
];

const MOCK_ORDER = {
  id: 40982, status: "Out for Delivery", delivery_type: "Express",
  total_amount: 68.45, delivery_cost: 5.00,
  delivery_address: "742 Evergreen Terrace, San Francisco, CA",
  delivery_lat: 37.7749, delivery_lng: -122.4194,
  delivery_agent_name: "David Miller (Agent #402)", delivery_agent_phone: "+1 800-555-9876",
  items_json: [
    { id: 1, name: "NexGard Spectra Chewable", qty: 1, price: 38.50 },
    { id: 4, name: "Cosequin Joint Supplement", qty: 1, price: 29.95 },
  ],
  logs: [
    { id: 1, current_lat: 37.7700, current_lng: -122.4150, status: "Order Placed", location_notes: "Order verified — assigned to Agent David", updated_at: "2026-07-23T10:15:00Z" },
    { id: 2, current_lat: 37.7725, current_lng: -122.4170, status: "Packed", location_notes: "Cold-chain insulated package sealed & dispatched", updated_at: "2026-07-23T10:28:00Z" },
    { id: 3, current_lat: 37.7740, current_lng: -122.4185, status: "Out for Delivery", location_notes: "Agent in transit — 1.2 km away", updated_at: "2026-07-23T10:35:00Z" },
  ]
};

/* ─── Context ─────────────────────────────────────────────────────── */
export const AppProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState('customer');
  const [theme, setTheme] = useState('dark');
  const [user, setUser] = useState({
    id: 1, username: 'john_doe', email: 'john@gmail.com', role: 'customer',
    phone: '+1 415-555-0199', address: '742 Evergreen Terrace, San Francisco, CA',
    loyalty_points: 120,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'
  });

  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([
    { ...MOCK_MEDICINES[0], qty: 1 }
  ]);

  const [medicines, setMedicines] = useState(MOCK_MEDICINES);
  const [doctors, setDoctors] = useState(MOCK_DOCTORS);
  const [pets, setPets] = useState(MOCK_PETS);
  const [activeOrder, setActiveOrder] = useState(MOCK_ORDER);
  const [toast, setToast] = useState(null);

  // Modals
  const [showCart, setShowCart] = useState(false);
  const [showSymptomChecker, setShowSymptomChecker] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [showReferral, setShowReferral] = useState(false);
  const [lang, setLang] = useState('en');

  /* ── Toast notification ── */
  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  /* ── Try to load live API data on mount ── */
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const medData = await apiFetch('/medicines/');
    if (medData?.length) setMedicines(medData);

    const docData = await apiFetch('/doctors/');
    if (docData?.length) setDoctors(docData);

    const petData = await apiFetch('/pets/?owner=1');
    if (petData?.length) setPets(petData);

    const orderData = await apiFetch('/orders/?user=1');
    if (orderData?.length) setActiveOrder(orderData[0]);
  };

  /* ── Cart operations ── */
  const addToCart = (med) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === med.id);
      if (exists) {
        notify(`Updated ${med.name} qty`, 'info');
        return prev.map((i) => i.id === med.id ? { ...i, qty: i.qty + 1 } : i);
      }
      notify(`Added ${med.name} to cart!`, 'success');
      return [...prev, { ...med, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    notify('Item removed', 'info');
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  /* ── Role switcher ── */
  const switchRole = (role) => {
    setCurrentRole(role);
    const profiles = {
      admin:          { id: 99,  username: 'admin',       role: 'admin',          email: 'admin@vetcareplus.com' },
      doctor:         { id: 2,   username: 'dr_sarah',    role: 'doctor',         email: 'sarah@vetcareplus.com' },
      delivery_agent: { id: 3,   username: 'agent_david', role: 'delivery_agent', email: 'david@vetcareplus.com' },
      customer:       { id: 1,   username: 'john_doe',    role: 'customer',       email: 'john@gmail.com' },
    };
    const tabs = { admin: 'admin', doctor: 'doctor-dash', delivery_agent: 'delivery-dash', customer: 'home' };
    const msgs = { admin: 'Admin Control Panel', doctor: 'Doctor Dashboard', delivery_agent: 'Delivery Agent Portal', customer: 'Customer View' };
    setUser(profiles[role]);
    setActiveTab(tabs[role]);
    notify(`Switched to ${msgs[role]}`, role === 'customer' ? 'success' : 'warning');
  };

  /* ── Loyalty points ── */
  const awardPoints = (pts) => {
    setUser((prev) => ({ ...prev, loyalty_points: prev.loyalty_points + pts }));
    notify(`+${pts} Loyalty Points earned!`, 'success');
  };

  /* ── Theme toggle ── */
  const toggleTheme = () => setTheme((t) => t === 'dark' ? 'light' : 'dark');

  return (
    <AppContext.Provider value={{
      currentRole, switchRole,
      theme, toggleTheme,
      user, setUser,
      activeTab, setActiveTab,
      cart, addToCart, removeFromCart, updateCartQty, clearCart, cartTotal, cartCount,
      medicines, setMedicines,
      doctors, setDoctors,
      pets, setPets,
      activeOrder, setActiveOrder,
      showCart, setShowCart,
      showSymptomChecker, setShowSymptomChecker,
      showEmergencyModal, setShowEmergencyModal,
      showReferral, setShowReferral,
      lang, setLang,
      toast, notify,
      awardPoints,
      loadData,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
