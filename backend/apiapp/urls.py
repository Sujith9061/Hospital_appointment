from django.urls import path
from apiapp import views
from .views import ChangePasswordView, ProfileView

urlpatterns = [
    path('signup/', views.Signup, name='signup'),
    path('login/', views.Login, name='login'),
    path('list_doctors/', views.list_doctors, name='list_doctors'),
    path('doctor_details/<int:id>', views.doctor_details, name='doctor_details'),
    path('book_appointment/', views.book_appointment, name='book_appointment'),
    path('appointment_history/', views.appointment_history, name='appointment_history'),
    path('appointment_detail/<int:id>/', views.appointment_detail, name='appointment_detail'),
    path('book_appointment/', views.book_appointment, name='book_appointment'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('change_password/', ChangePasswordView.as_view(), name='change_password'),
]
