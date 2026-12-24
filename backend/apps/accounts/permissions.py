from rest_framework.permissions import BasePermission


class HasCapability(BasePermission):
    message = "You do not have permission to perform this action."

    def has_permission(self, request, view):
        capability = getattr(view, "required_capability", None)
        user = request.user
        return bool(
            capability
            and user
            and user.is_authenticated
            and user.has_capability(capability)
        )
