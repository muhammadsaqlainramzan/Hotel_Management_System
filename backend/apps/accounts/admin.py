from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import Capability, EmployeeProfile, HotelUser, Role


@admin.register(HotelUser)
class HotelUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (("Hotel access", {"fields": ("roles",)}),)
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Hotel access", {"fields": ("roles",)}),
    )
    list_display = [*UserAdmin.list_display, "role_list"]
    filter_horizontal = ("groups", "user_permissions", "roles")

    @admin.display(description="Hotel roles")
    def role_list(self, user):
        return ", ".join(user.roles.values_list("name", flat=True))


@admin.register(Role)
class RoleAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "is_administrator", "is_system")
    list_filter = ("is_administrator", "is_system")
    search_fields = ("name", "code")
    filter_horizontal = ("capabilities",)


@admin.register(Capability)
class CapabilityAdmin(admin.ModelAdmin):
    list_display = ("code", "name")
    search_fields = ("code", "name")


@admin.register(EmployeeProfile)
class EmployeeProfileAdmin(admin.ModelAdmin):
    list_display = (
        "employee_id",
        "user",
        "department",
        "designation",
        "employment_status",
    )
    list_filter = ("department", "employment_status")
    search_fields = ("employee_id", "user__username", "user__email")
    autocomplete_fields = ("user",)
