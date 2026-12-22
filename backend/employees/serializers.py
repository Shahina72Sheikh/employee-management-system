
from rest_framework import serializers
from .models import Employee


class EmployeeSerializer(serializers.ModelSerializer):

    class Meta:
        model = Employee
        fields = '__all__'

    def validate_name(self, value):
        if len(value.strip()) < 3:
            raise serializers.ValidationError(
                "Name must contain at least 3 characters."
            )

        return value.strip()

    def validate_age(self, value):
        if value < 18 or value > 60:
            raise serializers.ValidationError(
                "Age must be between 18 and 60."
            )

        return value

    def validate_contact(self, value):
        if len(value) != 10 or not value.isdigit():
            raise serializers.ValidationError(
                "Contact number must contain exactly 10 digits."
            )

        return value

    def validate_email(self, value):
        employees = Employee.objects.filter(email=value)

        if self.instance:
            employees = employees.exclude(id=self.instance.id)

        if employees.exists():
            raise serializers.ValidationError(
                "This email already exists."
            )

        return value

    def validate_department(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError(
                "Department name must contain at least 2 characters."
            )

        return value.strip()
