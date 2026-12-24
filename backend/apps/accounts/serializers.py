from rest_framework import serializers

from .models import HotelUser


class CurrentUserSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source="get_full_name", read_only=True)
    roles = serializers.SerializerMethodField()
    capabilities = serializers.SerializerMethodField()
    employee_id = serializers.SerializerMethodField()

    class Meta:
        model = HotelUser
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "full_name",
            "roles",
            "capabilities",
            "employee_id",
        ]
        read_only_fields = fields

    def get_roles(self, user):
        return list(user.roles.values_list("code", flat=True))

    def get_capabilities(self, user):
        if user.is_superuser or user.roles.filter(is_administrator=True).exists():
            return ["*"]
        return list(
            user.roles.values_list("capabilities__code", flat=True)
            .exclude(capabilities__code__isnull=True)
            .distinct()
        )

    def get_employee_id(self, user):
        profile = getattr(user, "employee_profile", None)
        return profile.employee_id if profile else None
