import secrets

from django.contrib.auth.models import AbstractUser
from django.core.validators import RegexValidator
from django.db import models


class Capability(models.Model):
    code = models.CharField(
        max_length=80,
        unique=True,
        validators=[
            RegexValidator(
                regex=r"^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$",
                message="Use dotted, lowercase capability codes.",
            )
        ],
    )
    name = models.CharField(max_length=120)
    description = models.CharField(max_length=255, blank=True)

    class Meta:
        ordering = ["code"]
        verbose_name_plural = "capabilities"

    def __str__(self):
        return self.code


class Role(models.Model):
    code = models.SlugField(max_length=50, unique=True)
    name = models.CharField(max_length=100, unique=True)
    description = models.CharField(max_length=255, blank=True)
    capabilities = models.ManyToManyField(
        Capability,
        related_name="roles",
        blank=True,
    )
    is_administrator = models.BooleanField(
        default=False,
        help_text="Grants all hotel capabilities. Assign only to trusted administrators.",
    )
    is_system = models.BooleanField(
        default=False,
        help_text="Indicates a built-in role managed by the application.",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class HotelUser(AbstractUser):
    roles = models.ManyToManyField(Role, related_name="users", blank=True)

    def has_capability(self, code):
        if not self.is_active:
            return False
        if self.is_superuser:
            return True
        return self.roles.filter(
            models.Q(is_administrator=True)
            | models.Q(capabilities__code=code)
        ).exists()


def generate_employee_id():
    return f"VSH-{secrets.token_hex(4).upper()}"


class EmployeeProfile(models.Model):
    class Department(models.TextChoices):
        RECEPTION = "reception", "Reception"
        HOUSEKEEPING = "housekeeping", "Housekeeping"
        SECURITY = "security", "Security"
        KITCHEN = "kitchen", "Kitchen"
        RESTAURANT = "restaurant", "Restaurant"
        MAINTENANCE = "maintenance", "Maintenance"
        MANAGEMENT = "management", "Management"
        ACCOUNTS = "accounts", "Accounts"
        CUSTOMER_SERVICE = "customer_service", "Customer Service"

    class EmploymentStatus(models.TextChoices):
        ACTIVE = "active", "Active"
        ON_LEAVE = "on_leave", "On leave"
        INACTIVE = "inactive", "Inactive"

    user = models.OneToOneField(
        HotelUser,
        on_delete=models.CASCADE,
        related_name="employee_profile",
    )
    employee_id = models.CharField(
        max_length=12,
        unique=True,
        default=generate_employee_id,
        editable=False,
    )
    department = models.CharField(max_length=24, choices=Department.choices)
    designation = models.CharField(max_length=100)
    contact_number = models.CharField(max_length=30, blank=True)
    joining_date = models.DateField()
    employment_status = models.CharField(
        max_length=12,
        choices=EmploymentStatus.choices,
        default=EmploymentStatus.ACTIVE,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["employee_id"]

    def __str__(self):
        return f"{self.employee_id} — {self.user.get_full_name() or self.user.username}"
