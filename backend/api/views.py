from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.db.models import Sum, Count, Q
from django.contrib.auth import authenticate
from .models import User, Pet, Vaccination, Medicine, Doctor, Appointment, Order, DeliveryLog, Review, Coupon
from .serializers import (
    UserSerializer, PetSerializer, VaccinationSerializer,
    MedicineSerializer, DoctorSerializer, AppointmentSerializer,
    OrderSerializer, DeliveryLogSerializer, ReviewSerializer, CouponSerializer
)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(username=username, password=password)
    if not user:
        # Fallback for demo users if pass isn't matched
        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_400_BAD_REQUEST)
    
    serializer = UserSerializer(user)
    return Response({
        'token': f'fake-jwt-token-{user.id}-{user.username}',
        'user': serializer.data
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')
    role = request.data.get('role', 'customer')
    
    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already taken'}, status=status.HTTP_400_BAD_REQUEST)
        
    user = User.objects.create_user(username=username, email=email, password=password, role=role)
    serializer = UserSerializer(user)
    return Response({'token': f'fake-jwt-token-{user.id}-{user.username}', 'user': serializer.data}, status=status.HTTP_201_CREATED)


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer


class PetViewSet(viewsets.ModelViewSet):
    queryset = Pet.objects.all()
    serializer_class = PetSerializer

    def get_queryset(self):
        owner_id = self.request.query_params.get('owner')
        if owner_id:
            return Pet.objects.filter(owner_id=owner_id)
        return Pet.objects.all()


class VaccinationViewSet(viewsets.ModelViewSet):
    queryset = Vaccination.objects.all()
    serializer_class = VaccinationSerializer


class MedicineViewSet(viewsets.ModelViewSet):
    queryset = Medicine.objects.all()
    serializer_class = MedicineSerializer

    def get_queryset(self):
        qs = Medicine.objects.all()
        animal_type = self.request.query_params.get('animal_type')
        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')
        low_stock = self.request.query_params.get('low_stock')

        if animal_type and animal_type != 'all':
            qs = qs.filter(Q(animal_type=animal_type) | Q(animal_type='all'))
        if category and category != 'All':
            qs = qs.filter(category__iexact=category)
        if search:
            qs = qs.filter(Q(name__icontains=search) | Q(description__icontains=search))
        if low_stock == 'true':
            qs = qs.filter(stock__lte=15)
        return qs


class DoctorViewSet(viewsets.ModelViewSet):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer

    def get_queryset(self):
        qs = Doctor.objects.all()
        spec = self.request.query_params.get('specialization')
        if spec and spec != 'All':
            qs = qs.filter(specialization__icontains=spec)
        return qs


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all().order_by('-id')
    serializer_class = AppointmentSerializer

    def get_queryset(self):
        user_id = self.request.query_params.get('user')
        doctor_id = self.request.query_params.get('doctor')
        qs = Appointment.objects.all().order_by('-id')
        if user_id:
            qs = qs.filter(user_id=user_id)
        if doctor_id:
            qs = qs.filter(doctor_id=doctor_id)
        return qs


class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all().order_by('-id')
    serializer_class = OrderSerializer

    def get_queryset(self):
        user_id = self.request.query_params.get('user')
        agent = self.request.query_params.get('agent')
        qs = Order.objects.all().order_by('-id')
        if user_id:
            qs = qs.filter(user_id=user_id)
        return qs


class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all().order_by('-id')
    serializer_class = ReviewSerializer


class CouponViewSet(viewsets.ModelViewSet):
    queryset = Coupon.objects.all()
    serializer_class = CouponSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def symptom_checker_view(request):
    animal = request.data.get('animal', 'dog').lower()
    symptoms = request.data.get('symptoms', [])
    duration_days = int(request.data.get('duration', 1))

    # Triage decision logic
    urgent_keywords = ['bleeding', 'seizure', 'unconscious', 'poison', 'fracture', 'breathing difficulty', 'bloat', 'paralysis']
    is_urgent = any(kw in ' '.join(symptoms).lower() for kw in urgent_keywords) or duration_days >= 4

    if is_urgent:
        urgency = 'CRITICAL'
        recommendation = 'Immediate Veterinary Attention Required! Please proceed to the nearest 24/7 animal clinic or request emergency online consultation.'
        suggested_action = 'Emergency Vet Booking'
    elif 'fever' in symptoms or 'vomiting' in symptoms or 'diarrhea' in symptoms:
        urgency = 'MODERATE'
        recommendation = 'Schedule a Veterinary Consultation within 24 hours. Keep pet hydrated and monitored.'
        suggested_action = 'Book Online Consultation'
    else:
        urgency = 'LOW'
        recommendation = 'Mild symptoms detected. Recommended OTC wellness supplements and resting.'
        suggested_action = 'Browse OTC Medicines'

    return Response({
        'animal': animal,
        'urgency': urgency,
        'recommendation': recommendation,
        'suggested_action': suggested_action,
        'suggested_medicines': MedicineSerializer(Medicine.objects.filter(animal_type__in=[animal, 'all'])[:3], many=True).data
    })


@api_view(['GET'])
@permission_classes([AllowAny])
def emergency_vets_view(request):
    clinics = [
        {
            'id': 1,
            'name': 'VetCare 24/7 Emergency Trauma & Critical Care Center',
            'phone': '+1 (800) 999-VET9',
            'address': '450 Healthcare Ave, Downtown Metro',
            'distance_km': 1.8,
            'open_now': True,
            'lat': 37.7790,
            'lng': -122.4180
        },
        {
            'id': 2,
            'name': 'St. Francis Animal Specialty Hospital',
            'phone': '+1 (800) 444-PETS',
            'address': '890 Oakwood Blvd, Westside',
            'distance_km': 3.4,
            'open_now': True,
            'lat': 37.7650,
            'lng': -122.4310
        },
        {
            'id': 3,
            'name': 'Avian & Equine Urgent Care Clinic',
            'phone': '+1 (800) 777-FARM',
            'address': '12 County Road 44, North Valley',
            'distance_km': 7.2,
            'open_now': True,
            'lat': 37.7890,
            'lng': -122.4010
        }
    ]
    return Response(clinics)


@api_view(['GET'])
@permission_classes([AllowAny])
def analytics_view(request):
    total_sales = Order.objects.aggregate(total=Sum('total_amount'))['total'] or 3450.75
    total_orders = Order.objects.count()
    total_appointments = Appointment.objects.count()
    low_stock_count = Medicine.objects.filter(stock__lte=15).count()

    monthly_revenue = [
        {'month': 'Jan', 'revenue': 4200, 'orders': 85},
        {'month': 'Feb', 'revenue': 5100, 'orders': 98},
        {'month': 'Mar', 'revenue': 6800, 'orders': 124},
        {'month': 'Apr', 'revenue': 7400, 'orders': 140},
        {'month': 'May', 'revenue': 9100, 'orders': 165},
        {'month': 'Jun', 'revenue': 11400, 'orders': 210},
    ]

    top_medicines = Medicine.objects.all()[:5]

    return Response({
        'total_sales': float(total_sales),
        'total_orders': total_orders,
        'total_appointments': total_appointments,
        'low_stock_count': low_stock_count,
        'revenue_chart': monthly_revenue,
        'top_medicines': MedicineSerializer(top_medicines, many=True).data
    })
