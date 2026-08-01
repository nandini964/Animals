from rest_framework import serializers
from .models import User, Pet, Vaccination, Medicine, Doctor, Appointment, Order, DeliveryLog, Review, Coupon

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'phone', 'address', 'loyalty_points', 'avatar']


class VaccinationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vaccination
        fields = '__all__'


class PetSerializer(serializers.ModelSerializer):
    vaccinations = VaccinationSerializer(many=True, read_only=True)
    owner_username = serializers.CharField(source='owner.username', read_only=True)

    class Meta:
        model = Pet
        fields = ['id', 'owner', 'owner_username', 'name', 'species', 'breed', 'age_years', 'weight_kg', 'image_url', 'health_notes', 'created_at', 'vaccinations']


class MedicineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Medicine
        fields = '__all__'


class DoctorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = '__all__'


class AppointmentSerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(source='doctor.name', read_only=True)
    doctor_specialization = serializers.CharField(source='doctor.specialization', read_only=True)
    doctor_image = serializers.CharField(source='doctor.image_url', read_only=True)

    class Meta:
        model = Appointment
        fields = ['id', 'user', 'doctor', 'doctor_name', 'doctor_specialization', 'doctor_image', 'pet', 'slot_time', 'date', 'consultation_type', 'status', 'total_fee', 'notes', 'created_at']


class DeliveryLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeliveryLog
        fields = '__all__'


class OrderSerializer(serializers.ModelSerializer):
    logs = DeliveryLogSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = '__all__'


class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user', 'username', 'target_type', 'target_id', 'rating', 'comment', 'created_at']


class CouponSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coupon
        fields = '__all__'
