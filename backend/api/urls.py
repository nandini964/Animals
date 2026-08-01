from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    login_view, register_view, UserViewSet, PetViewSet, VaccinationViewSet,
    MedicineViewSet, DoctorViewSet, AppointmentViewSet, OrderViewSet,
    ReviewViewSet, CouponViewSet, symptom_checker_view, emergency_vets_view,
    analytics_view
)

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'pets', PetViewSet)
router.register(r'vaccinations', VaccinationViewSet)
router.register(r'medicines', MedicineViewSet)
router.register(r'doctors', DoctorViewSet)
router.register(r'appointments', AppointmentViewSet)
router.register(r'orders', OrderViewSet)
router.register(r'reviews', ReviewViewSet)
router.register(r'coupons', CouponViewSet)

urlpatterns = [
    path('auth/login/', login_view, name='login'),
    path('auth/register/', register_view, name='register'),
    path('symptom-checker/', symptom_checker_view, name='symptom_checker'),
    path('emergency-vets/', emergency_vets_view, name='emergency_vets'),
    path('analytics/', analytics_view, name='analytics'),
    path('', include(router.urls)),
]
