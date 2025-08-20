from django.contrib.auth.models import AbstractBaseUser, BaseUserManager
from django.db import models

class UserManager(BaseUserManager):
     def create_user(self, email, name,password=None):
          if not email:
              raise ValueError("Users must have an email address")
          email = self.normalize_email(email)
          user = self.model(email=email,name = name)
          user.set_password(password)
          user.save(using=self._db)
          return user
     
     def create_superuser(self, email, password):
      user = self.create_user(email, password)
      user.is_admin = True
      user.is_superuser = True
      user.save(using=self._db)
      return user

class User(AbstractBaseUser):
    email = models.EmailField(unique=True)
    name = models.CharField(max_length =255,default=None,null=False)
    Dob = models.DateField(default=None,null=True)
    phone_number =models.CharField(max_length=15,default=None,null=True)
    age = models.IntegerField(default=None,null=True)
    address= models.TextField(default=None,null=True)
    is_active = models.BooleanField(default=True)
    is_admin = models.BooleanField(default=False)
    GENDER_CHOICES = (
        ('M', 'Male'),
        ('F', 'Female'),
    )
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES,default=None,null=True)
    image = models.FileField(max_length =255,default=None,null=False)
    objects = UserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []


class Doctor(models.Model):
    name = models.CharField(max_length =255,default=None,null=False)
    department = models.CharField(max_length =255,default=None,null=False)
    experience = models.IntegerField(default=None,null=True)
    qualification = models.CharField(max_length =255,default=None,null=False)
    image = models.FileField(max_length =255,default=None,null=False)

class Appointment(models.Model):
    user  = models.ForeignKey(User, on_delete=models.CASCADE)
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE)
    date = models.DateField(default=None,null=False)
    time = models.TimeField(default=None,null=False)