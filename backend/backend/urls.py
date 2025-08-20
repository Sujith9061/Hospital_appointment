from django.urls import path,include
from hospital import views
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('', views.admin_login, name='admin_login_root'),
    path('admin_login/', views.admin_login, name='admin_login'),
    path('doc_list/', views.doc_list, name='doc_list'),
    path('appointment_manage/', views.appointment_manage, name='appointment_manage'),
    path('patient_manage/', views.patient_manage, name='patient_manage'),
    path('patient_prof/<int:id>/', views.patient_prof, name='patient_prof'),
    path('toggle_patient_status/<int:id>/', views.toggle_patient_status, name='toggle_patient_status'),
    path('report/', views.report, name='report'),
    path('add_doc/', views.add_doc, name='add_doc'),
    path('doc_prof/<int:id>/', views.doc_prof, name='doc_prof'),
    path('edit_doc/<int:id>/', views.edit_doc, name='edit_doc'),
    path('api/',include('apiapp.urls')),
    path('logout/', views.admin_logout, name='logout'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)