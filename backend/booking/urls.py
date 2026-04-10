from django.urls import path
from .views import (
    booking_list,
    gallery_list,
    signup,
    login,
    logout,
)

urlpatterns = [
    path('bookings/', booking_list),
    path('gallery/', gallery_list),

    # Authentication
    path('auth/signup/', signup),
    path('auth/login/', login),
    path('auth/logout/', logout),
]