from django.db import models

class Employee(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    email = models.EmailField()
    contact = models.CharField(max_length=15)
    department = models.CharField(max_length=100)

    def __str__(self):
        return self.name