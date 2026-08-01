import os
import sys
import django

# Setup Django Environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'vetcare.settings')
django.setup()

from api.models import User, Pet, Vaccination, Medicine, Doctor, Appointment, Order, DeliveryLog, Review, Coupon

def seed():
    print("[+] Clearing old data...")
    User.objects.all().delete()
    Pet.objects.all().delete()
    Medicine.objects.all().delete()
    Doctor.objects.all().delete()
    Order.objects.all().delete()
    Coupon.objects.all().delete()

    print("[+] Creating Demo Users...")
    admin_user = User.objects.create_superuser('admin', 'admin@vetcareplus.com', 'admin123', role='admin', phone='+1 800-555-ADMIN')
    doctor_user = User.objects.create_user('dr_sarah', 'sarah@vetcareplus.com', 'doctor123', role='doctor', phone='+1 800-555-DOCS')
    agent_user = User.objects.create_user('agent_david', 'david@vetcareplus.com', 'agent123', role='delivery_agent', phone='+1 800-555-4020')
    customer_user = User.objects.create_user('john_doe', 'john@gmail.com', 'user123', role='customer', phone='+1 415-555-0199', address='742 Evergreen Terrace, San Francisco, CA')

    print("[+] Creating Medicines Catalog...")
    medicines = [
        {
            "name": "NexGard Spectra Chewable for Dogs (15-30kg)",
            "category": "Flea & Tick",
            "animal_type": "dog",
            "price": 38.50,
            "stock": 42,
            "prescription_required": False,
            "image_url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400",
            "description": "Monthly chewable treatment for fleas, ticks, heartworm, and intestinal worms in medium to large dogs.",
            "dosage_instructions": "Give 1 chewable monthly with or without food."
        },
        {
            "name": "Apoquel 16mg Allergy Relief Tablets",
            "category": "Antibiotics",
            "animal_type": "dog",
            "price": 64.99,
            "stock": 8, # Low stock alert sample
            "prescription_required": True,
            "image_url": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=400",
            "description": "Fast-acting relief for itchiness and inflammation associated with allergic dermatitis in dogs.",
            "dosage_instructions": "Take twice daily for up to 14 days, then once daily maintenance."
        },
        {
            "name": "Revolution Plus Spot-On Solution for Cats",
            "category": "Flea & Tick",
            "animal_type": "cat",
            "price": 42.00,
            "stock": 65,
            "prescription_required": False,
            "image_url": "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=400",
            "description": "6-in-1 monthly topical treatment for cats protecting against fleas, ticks, ear mites, roundworms, and hookworms.",
            "dosage_instructions": "Apply 1 tube directly to skin at base of neck monthly."
        },
        {
            "name": "Cosequin Maximum Strength Joint Supplement",
            "category": "Supplements",
            "animal_type": "all",
            "price": 29.95,
            "stock": 90,
            "prescription_required": False,
            "image_url": "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&q=80&w=400",
            "description": "Glucosamine and Chondroitin chewable tablets to support joint health, mobility, and cartilage health.",
            "dosage_instructions": "Initial period 4-6 weeks: 2 tablets daily. Maintenance: 1 tablet daily."
        },
        {
            "name": "Mastitis Guard Antibiotic Injection for Livestock",
            "category": "Antibiotics",
            "animal_type": "cattle",
            "price": 85.00,
            "stock": 5, # Low stock
            "prescription_required": True,
            "image_url": "https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&q=80&w=400",
            "description": "Broad-spectrum intramammary antibiotic formulation for bovine mastitis control in dairy cattle.",
            "dosage_instructions": "Administer 1 syringe per affected quarter after milking. Repeat in 24 hours."
        },
        {
            "name": "PoultryVax Newcastle & IB Booster Drops",
            "category": "Vaccines",
            "animal_type": "poultry",
            "price": 18.50,
            "stock": 120,
            "prescription_required": True,
            "image_url": "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=400",
            "description": "Live vaccine strain for oral drinking water or eye-drop immunization of poultry flocks.",
            "dosage_instructions": "Dilute 1000 doses in cool clean water for morning intake."
        },
        {
            "name": "EquiFlex Joint & Hoof Care Powder for Horses",
            "category": "Supplements",
            "animal_type": "horse",
            "price": 75.20,
            "stock": 25,
            "prescription_required": False,
            "image_url": "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=400",
            "description": "Biotin, MSM, and Collagen enriched formula for high performance horses and hoof strength.",
            "dosage_instructions": "Mix 1 scoop into daily grain feed."
        },
        {
            "name": "Meloxicam Oral Suspension Pain Relief (Pet Care)",
            "category": "Pain Relief",
            "animal_type": "all",
            "price": 32.40,
            "stock": 50,
            "prescription_required": True,
            "image_url": "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400",
            "description": "Non-steroidal anti-inflammatory drug (NSAID) for relief of postoperative pain and chronic osteoarthritis.",
            "dosage_instructions": "Administer with food using enclosed syringe as per body weight."
        }
    ]

    for m in medicines:
        Medicine.objects.create(**m)

    print("[+] Creating Veterinary Specialist Doctors...")
    doctors = [
        {
            "name": "Dr. Sarah Jenkins",
            "specialization": "Small Animals & Canine Specialist",
            "experience_years": 12,
            "qualifications": "DVM, M.V.Sc (Internal Medicine) - Cornell Veterinary Medicine",
            "consultation_fee": 45.00,
            "rating": 4.9,
            "reviews_count": 64,
            "image_url": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
            "clinic_address": "450 Healthcare Ave, Suite 201, Downtown",
            "lat": 37.7749,
            "lng": -122.4194,
            "available_slots": ["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM"]
        },
        {
            "name": "Dr. Robert Vance",
            "specialization": "Cattle, Dairy & Livestock Expert",
            "experience_years": 18,
            "qualifications": "DVM, Ph.D. Bovine Surgery & Herd Management",
            "consultation_fee": 60.00,
            "rating": 4.8,
            "reviews_count": 42,
            "image_url": "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
            "clinic_address": "88 Farmstead Lane, Valley Agro Clinic",
            "lat": 37.7650,
            "lng": -122.4310,
            "available_slots": ["10:00 AM", "01:00 PM", "03:30 PM"]
        },
        {
            "name": "Dr. Elena Rostova",
            "specialization": "Feline Medicine & Exotic Pets",
            "experience_years": 9,
            "qualifications": "DVM, DABVP (Feline Practice)",
            "consultation_fee": 50.00,
            "rating": 5.0,
            "reviews_count": 89,
            "image_url": "https://images.unsplash.com/photo-1594824813566-78a946e3a9c7?auto=format&fit=crop&q=80&w=400",
            "clinic_address": "120 Whisker Way, Pet Care Center",
            "lat": 37.7890,
            "lng": -122.4010,
            "available_slots": ["09:00 AM", "11:30 AM", "02:00 PM", "05:00 PM"]
        },
        {
            "name": "Dr. Michael Zhang",
            "specialization": "Veterinary Surgery & Orthopedics",
            "experience_years": 15,
            "qualifications": "DVM, DACVS (Board Certified Surgeon)",
            "consultation_fee": 75.00,
            "rating": 4.9,
            "reviews_count": 51,
            "image_url": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400",
            "clinic_address": "900 Surgical Bay Road, Medical Center",
            "lat": 37.7550,
            "lng": -122.4200,
            "available_slots": ["10:30 AM", "03:00 PM"]
        }
    ]

    for d in doctors:
        Doctor.objects.create(**d)

    print("[+] Creating Pets & Vaccination Records...")
    p1 = Pet.objects.create(
        owner=customer_user,
        name="Luna",
        species="Dog",
        breed="Golden Retriever",
        age_years=3.5,
        weight_kg=28.4,
        image_url="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400",
        health_notes="Healthy, active. Mild skin allergy in summer."
    )
    Vaccination.objects.create(pet=p1, vaccine_name="Rabies Booster (3-Yr)", date_administered="2025-06-15", next_due_date="2028-06-15", status="Completed")
    Vaccination.objects.create(pet=p1, vaccine_name="DHPP (Distemper, Parvo)", date_administered="2025-10-10", next_due_date="2026-10-10", status="Scheduled")

    p2 = Pet.objects.create(
        owner=customer_user,
        name="Milo",
        species="Cat",
        breed="Persian White",
        age_years=2.0,
        weight_kg=4.2,
        image_url="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400",
        health_notes="Indoor cat. Hairball prevention diet."
    )
    Vaccination.objects.create(pet=p2, vaccine_name="FVRCP Vaccine", date_administered="2025-08-01", next_due_date="2026-08-01", status="Completed")

    print("[+] Creating Sample Orders & Tracking Logs...")
    ord1 = Order.objects.create(
        user=customer_user,
        items_json=[
            {"id": 1, "name": "NexGard Spectra Chewable", "qty": 1, "price": 38.50},
            {"id": 4, "name": "Cosequin Joint Supplement", "qty": 1, "price": 29.95}
        ],
        total_amount=68.45,
        delivery_cost=5.00,
        status="Out for Delivery",
        delivery_type="Express",
        delivery_address="742 Evergreen Terrace, San Francisco, CA",
        delivery_lat=37.7749,
        delivery_lng=-122.4194,
        delivery_agent_name="David Miller (Agent #402)",
        delivery_agent_phone="+1 800-555-9876"
    )

    DeliveryLog.objects.create(order=ord1, current_lat=37.7700, current_lng=-122.4150, status="Order Placed", location_notes="Order assigned to Agent David")
    DeliveryLog.objects.create(order=ord1, current_lat=37.7725, current_lng=-122.4170, status="Packed", location_notes="Package dispatched from Central Pharmacy")
    DeliveryLog.objects.create(order=ord1, current_lat=37.7740, current_lng=-122.4185, status="Out for Delivery", location_notes="Agent 1.2 km away from delivery location")

    print("[+] Creating Coupons...")
    Coupon.objects.create(code="VETPLUS15", discount_percent=15, min_order=30.00)
    Coupon.objects.create(code="FREESHIP", discount_percent=100, min_order=50.00)

    print("[+] Seed Data Population Complete!")

if __name__ == '__main__':
    seed()
