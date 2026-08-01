from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = (
        ('customer', 'Customer'),
        ('doctor', 'Doctor'),
        ('delivery_agent', 'Delivery Agent'),
        ('admin', 'Admin'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='customer')
    phone = models.CharField(max_length=20, blank=True, null=True, default='+1 800-555-VET1')
    address = models.TextField(blank=True, null=True, default='742 Evergreen Terrace, Springfield')
    loyalty_points = models.IntegerField(default=120)
    avatar = models.CharField(max_length=500, blank=True, null=True, default='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300')

    def __str__(self):
        return f"{self.username} ({self.role})"


class Pet(models.Model):
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='pets')
    name = models.CharField(max_length=100)
    species = models.CharField(max_length=50) # Dog, Cat, Cattle, Poultry, Horse, Exotic
    breed = models.CharField(max_length=100, blank=True)
    age_years = models.FloatField(default=2.0)
    weight_kg = models.FloatField(default=12.5)
    image_url = models.CharField(max_length=500, blank=True)
    health_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.species}) - Owner: {self.owner.username}"


class Vaccination(models.Model):
    pet = models.ForeignKey(Pet, on_delete=models.CASCADE, related_name='vaccinations')
    vaccine_name = models.CharField(max_length=150)
    date_administered = models.DateField()
    next_due_date = models.DateField()
    status = models.CharField(max_length=20, choices=(('Completed', 'Completed'), ('Scheduled', 'Scheduled'), ('Overdue', 'Overdue')), default='Scheduled')

    def __str__(self):
        return f"{self.vaccine_name} for {self.pet.name}"


class Medicine(models.Model):
    ANIMAL_TYPE_CHOICES = (
        ('dog', 'Dog'),
        ('cat', 'Cat'),
        ('cattle', 'Cattle & Livestock'),
        ('poultry', 'Poultry'),
        ('horse', 'Horse'),
        ('all', 'All Animals'),
    )
    name = models.CharField(max_length=200)
    category = models.CharField(max_length=100) # Vaccines, Antibiotics, Flea & Tick, Supplements, Pain Relief, Care
    animal_type = models.CharField(max_length=50, choices=ANIMAL_TYPE_CHOICES, default='all')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.IntegerField(default=50)
    image_url = models.CharField(max_length=500)
    prescription_required = models.BooleanField(default=False)
    description = models.TextField()
    dosage_instructions = models.TextField(blank=True)
    rating = models.FloatField(default=4.8)
    reviews_count = models.IntegerField(default=24)

    def __str__(self):
        return f"{self.name} - ${self.price} ({self.stock} in stock)"


class Doctor(models.Model):
    name = models.CharField(max_length=150)
    specialization = models.CharField(max_length=150) # Small Animals, Cattle & Farm, Veterinary Surgery, Dermatology, Avian
    experience_years = models.IntegerField(default=8)
    qualifications = models.CharField(max_length=200, default='DVM, M.V.Sc Veterinary Medicine')
    consultation_fee = models.DecimalField(max_digits=10, decimal_places=2, default=45.00)
    rating = models.FloatField(default=4.9)
    reviews_count = models.IntegerField(default=48)
    image_url = models.CharField(max_length=500)
    clinic_address = models.TextField(default='120 Health Plaza, Suite 400')
    lat = models.FloatField(default=37.7749)
    lng = models.FloatField(default=-122.4194)
    is_available = models.BooleanField(default=True)
    available_slots = models.JSONField(default=list) # ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"]

    def __str__(self):
        return f"Dr. {self.name} ({self.specialization})"


class Appointment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='appointments')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='appointments')
    pet = models.ForeignKey(Pet, on_delete=models.SET_NULL, null=True, blank=True)
    slot_time = models.CharField(max_length=50)
    date = models.DateField()
    consultation_type = models.CharField(max_length=20, choices=(('video', 'Video Consultation'), ('clinic', 'In-Clinic Visit')), default='video')
    status = models.CharField(max_length=20, choices=(('confirmed', 'Confirmed'), ('completed', 'Completed'), ('cancelled', 'Cancelled')), default='confirmed')
    total_fee = models.DecimalField(max_digits=10, decimal_places=2)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Appt #{self.id}: {self.user.username} with {self.doctor.name} at {self.slot_time}"


class Order(models.Model):
    STATUS_CHOICES = (
        ('Placed', 'Order Placed'),
        ('Packed', 'Packed'),
        ('Out for Delivery', 'Out for Delivery'),
        ('Delivered', 'Delivered'),
    )
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders')
    items_json = models.JSONField() # [{"id": 1, "name": "NexGard Spectra", "qty": 2, "price": 38.50}]
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    delivery_cost = models.DecimalField(max_digits=10, decimal_places=2, default=5.00)
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='Placed')
    delivery_type = models.CharField(max_length=20, choices=(('Standard', 'Standard Delivery'), ('Express', 'Express Delivery (1 Hr)')), default='Standard')
    delivery_address = models.TextField()
    delivery_lat = models.FloatField(default=37.7749)
    delivery_lng = models.FloatField(default=-122.4194)
    prescription_url = models.CharField(max_length=500, blank=True, null=True)
    delivery_agent_name = models.CharField(max_length=100, default='David Miller (Agent #402)')
    delivery_agent_phone = models.CharField(max_length=30, default='+1 800-555-9876')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} by {self.user.username} - ${self.total_amount} [{self.status}]"


class DeliveryLog(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='logs')
    current_lat = models.FloatField()
    current_lng = models.FloatField()
    status = models.CharField(max_length=50)
    location_notes = models.CharField(max_length=200, blank=True)
    updated_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.order.id} log at {self.updated_at}"


class Review(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    target_type = models.CharField(max_length=20, choices=(('medicine', 'Medicine'), ('doctor', 'Doctor')))
    target_id = models.IntegerField()
    rating = models.IntegerField(default=5)
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


class Coupon(models.Model):
    code = models.CharField(max_length=50, unique=True)
    discount_percent = models.IntegerField(default=15)
    min_order = models.DecimalField(max_digits=10, decimal_places=2, default=30.00)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"Coupon: {self.code} ({self.discount_percent}% OFF)"
