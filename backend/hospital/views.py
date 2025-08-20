from django.contrib import messages
from django.contrib.auth import authenticate,login,logout
from django.shortcuts import render,redirect
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator
from django.db.models import Count, Q
from datetime import datetime

from django.shortcuts import render

def admin_login(request):
    error_message = None
    if request.method == "POST":
        email = request.POST['email']
        password = request.POST['password']

        user = authenticate(request, username=email, password=password)

        if user is not None and getattr(user, 'is_admin', False):
            login(request, user)
            return redirect('/doc_list/')
        else:
            error_message = "Invalid credentials or not authorized as admin."

    return render(request, 'mainpro1.html', {'error_message': error_message})


from .models import Doctor
@login_required
def doc_list(request):
    search_query = request.GET.get('search', '')
    if search_query:
        doctor_list = Doctor.objects.filter(name__icontains=search_query)
    else:
        doctor_list = Doctor.objects.all()
    paginator = Paginator(doctor_list, 5)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    return render(request, 'mainpro2.html', {
        'doc_list': page_obj,
        'search_query': search_query,
        'page_obj': page_obj
    })

@login_required
def appointment_manage(request):
    # Get filter parameters from request
    department = request.GET.get('department', 'all')
    date = request.GET.get('date', '')
    search = request.GET.get('search', '')

    # Always pull distinct department names from Doctor model
    departments = Doctor.objects.values_list('department', flat=True).distinct()

    # Start with all appointments
    appointments = Appointment.objects.all()

    # Filter by department (only if not "all")
    if department != 'all' and department:
        dept_clean = department.strip()
        appointments = appointments.filter(doctor__department__iexact=dept_clean)

    # Filter by date (only if provided)
    if date:
        appointments = appointments.filter(date=date)

    # Filter by patient name search
    if search:
        appointments = appointments.filter(user__name__icontains=search)

    # Pagination: 4 items per page
    paginator = Paginator(appointments, 5)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    context = {
        'appointment_manage': page_obj,
        'departments': departments,
        'department': department,
        'date': date,
        'search': search,
        'page_obj': page_obj
    }
    return render(request, 'mainpro3.html', context)


from .models import User
@login_required
def patient_manage(request):
    search_query = request.GET.get('search', '')
    if search_query:
        patient_list = User.objects.filter(is_admin=0, name__icontains=search_query)
    else:
        patient_list = User.objects.filter(is_admin=0)
    paginator = Paginator(patient_list, 5)  # 5 items per page
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    return render(request, 'mainpro4.html', {
        'patient_manage': page_obj,
        'search_query': search_query,
        'page_obj': page_obj
    })

from django.shortcuts import render, get_object_or_404
from .models import User, Appointment
@login_required
def patient_prof(request, id):
    patient = get_object_or_404(User, id=id)
    appointments = Appointment.objects.filter(user=patient).order_by('-date')
    return render(request, 'mainpro5.html', {
        'patient': patient,
        'appointments': appointments
    })


@login_required
def report(request):
    month = request.GET.get('month')
    doctors = Doctor.objects.all()

    if month:
        try:
            year, month_num = map(int, month.split('-'))
        except Exception:
            year, month_num = None, None
        if year and month_num:
            doctors = doctors.annotate(
                monthly_appointments=Count(
                    'appointment',
                    filter=Q(appointment__date__year=year, appointment__date__month=month_num)
                )
            ).order_by('-monthly_appointments')
        else:
            doctors = doctors.annotate(
                monthly_appointments=Count('appointment')
            ).order_by('-monthly_appointments')
    else:
        doctors = doctors.annotate(
            monthly_appointments=Count('appointment')
        ).order_by('-monthly_appointments')

    # Paginate doctor report (5 per page)
    paginator = Paginator(doctors, 5)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    return render(request, 'mainpro6.html', {
        'doctors': page_obj,
        'selected_month': month,
        'page_obj': page_obj
    })


from django.shortcuts import render, redirect
from .models import Doctor
@login_required
def add_doc(request):
    if request.method == 'POST':
        name = request.POST.get('doctor_name')
        department = request.POST.get('department')
        experience = request.POST.get('age')  # Assuming "age" field is used as experience
        qualification = request.POST.get('qualification')
        image = request.FILES.get('image')

        # Save to database
        Doctor.objects.create(
            name=name,
            department=department,
            experience=experience,
            qualification=qualification,
            image=image
        )

        return redirect('doc_list')  # You can change this to any success page

    return render(request, 'mainpro7.html')


@login_required
def doc_prof(request, id):
    doctor = Doctor.objects.get(id=id)
    return render(request,'mainpro8.html',  {'doctor': doctor})

@login_required
def edit_doc(request, id):
    doctor = Doctor.objects.get(id=id)

    if request.method == "POST":
        doctor.name = request.POST['doctor_name']
        doctor.department = request.POST['department']
        doctor.experience = request.POST['experience']
        doctor.qualification = request.POST['qualification']
        if request.FILES.get('image'):
            doctor.image = request.FILES['image']
        doctor.save()
        return redirect('doc_list')

    return render(request, 'mainpro9.html', {'doctor': doctor})

from django.http import JsonResponse
@login_required
def toggle_patient_status(request, id):
    if request.method == 'POST':
        patient = get_object_or_404(User, id=id)
        is_active_val = request.POST.get('is_active')
        if is_active_val == "true":
            patient.is_active = True
        elif is_active_val == "false":
            patient.is_active = False
        patient.save()
        return JsonResponse({'success': True, 'status': patient.is_active})
    else:
        return JsonResponse({'error': 'Method not allowed'}, status=405)

@login_required
def admin_profile(request):
    return render(request, 'admin_profile.html')

@login_required
def admin_logout(request):
    logout(request)
    return redirect('admin_login')