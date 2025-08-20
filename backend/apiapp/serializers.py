from rest_framework import serializers
from hospital.models import Doctor, Appointment
from hospital.models import User  # Assuming your custom User model is in the same app

# Doctor Serializer
class DoctorSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    def get_image(self, obj):
        request = self.context.get('request')
        if obj.image and hasattr(obj.image, 'url') and request:
            return request.build_absolute_uri(obj.image.url)
        return None

    class Meta:
        model = Doctor
        fields = '__all__'

# Appointment Serializer
class AppointmentSerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(source='doctor.name', read_only=True)
    user_name = serializers.CharField(source='user.name', read_only=True)

    class Meta:
        model = Appointment
        fields = [
            'id',
            'user',        # Shows user ID
            'doctor',      # Shows doctor ID
            'date',
            'time',
            'doctor_name', # Shows doctor name
            'user_name'    # Shows user name
        ]
        

# User Profile Serializer
class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id',
            'email',
            'name',
            'Dob',
            'phone_number',
            'age',
            'address',
            'gender',
            'image'
        ]
