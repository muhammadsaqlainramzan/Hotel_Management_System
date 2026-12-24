from datetime import date

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase
from rest_framework.test import APIClient, APIRequestFactory

from .models import Capability, EmployeeProfile, Role
from .permissions import HasCapability


HotelUser = get_user_model()


class HotelRoleTests(TestCase):
    def setUp(self):
        self.manager_role = Role.objects.get(code="hotel_manager")
        self.receptionist_role = Role.objects.get(code="receptionist")
        self.accounts_role = Role.objects.get(code="accounts_officer")
        self.housekeeping_role = Role.objects.get(code="housekeeping_employee")

    def create_user(self, username, role=None, is_active=True, is_superuser=False):
        user = HotelUser.objects.create_user(
            username=username,
            password="Correct-Horse-Battery-42",
            is_active=is_active,
            is_superuser=is_superuser,
        )
        if role:
            user.roles.add(role)
        return user

    def test_seeded_roles_grant_only_assigned_capabilities(self):
        manager = self.create_user("manager", self.manager_role)
        accountant = self.create_user("accountant", self.accounts_role)

        self.assertTrue(manager.has_capability("reservations.manage"))
        self.assertFalse(manager.has_capability("payroll.view"))
        self.assertTrue(accountant.has_capability("payroll.view"))
        self.assertFalse(accountant.has_capability("reservations.manage"))

    def test_administrator_and_inactive_accounts_are_handled_safely(self):
        administrator = self.create_user(
            "administrator",
            Role.objects.get(code="main_administrator"),
        )
        inactive = self.create_user(
            "inactive",
            Role.objects.get(code="main_administrator"),
            is_active=False,
        )

        self.assertTrue(administrator.has_capability("payroll.manage"))
        self.assertFalse(inactive.has_capability("payroll.manage"))

    def test_permission_class_denies_missing_capability_and_grants_assigned_role(self):
        user = self.create_user("housekeeper", self.housekeeping_role)
        view = type("ProtectedView", (), {"required_capability": "payroll.view"})()
        request = APIRequestFactory().get("/api/auth/me/")
        request.user = user

        self.assertFalse(HasCapability().has_permission(request, view))
        view.required_capability = "housekeeping.update"
        self.assertTrue(HasCapability().has_permission(request, view))

    def test_employee_profile_has_unique_generated_identifier(self):
        user = self.create_user("employee")
        profile = EmployeeProfile.objects.create(
            user=user,
            department=EmployeeProfile.Department.HOUSEKEEPING,
            designation="Room Attendant",
            joining_date=date(2025, 1, 15),
        )

        self.assertRegex(profile.employee_id, r"^VSH-[A-F0-9]{8}$")
        self.assertEqual(profile.employment_status, EmployeeProfile.EmploymentStatus.ACTIVE)

    def test_capability_code_must_be_namespaced(self):
        capability = Capability(code="not valid", name="Invalid capability")
        with self.assertRaises(ValidationError):
            capability.full_clean()


class AuthenticationApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = HotelUser.objects.create_user(
            username="frontdesk",
            email="frontdesk@example.test",
            first_name="Front",
            last_name="Desk",
            password="Correct-Horse-Battery-42",
        )
        self.user.roles.add(Role.objects.get(code="receptionist"))

    def test_user_profile_requires_authentication(self):
        response = self.client.get("/api/auth/me/")
        self.assertEqual(response.status_code, 401)

    def test_dashboard_requires_authentication(self):
        response = self.client.get("/api/admin/dashboard/overview/")
        self.assertEqual(response.status_code, 401)

    def test_login_token_and_current_user_expose_role_capabilities(self):
        response = self.client.post(
            "/api/auth/token/",
            {"username": "frontdesk", "password": "Correct-Horse-Battery-42"},
            format="json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")
        profile_response = self.client.get("/api/auth/me/")

        self.assertEqual(profile_response.status_code, 200)
        self.assertEqual(profile_response.data["roles"], ["receptionist"])
        self.assertIn("reservations.manage", profile_response.data["capabilities"])
        self.assertNotIn("payroll.view", profile_response.data["capabilities"])

    def test_dashboard_returns_database_count_and_marks_missing_data_unavailable(self):
        self.user.is_staff = True
        self.user.save(update_fields=["is_staff"])
        EmployeeProfile.objects.create(
            user=self.user,
            department=EmployeeProfile.Department.RECEPTION,
            designation="Front Desk Agent",
            joining_date=date(2025, 1, 15),
        )
        self.user.roles.add(Role.objects.get(code="receptionist"))
        token = self.client.post(
            "/api/auth/token/",
            {"username": "frontdesk", "password": "Correct-Horse-Battery-42"},
            format="json",
        ).data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")

        response = self.client.get("/api/admin/dashboard/overview/")

        self.assertEqual(response.status_code, 200)
        metrics = {metric["key"]: metric for metric in response.data["metrics"]}
        self.assertEqual(metrics["total_employees"]["value"], 1)
        self.assertEqual(metrics["total_employees"]["status"], "available")
        self.assertIsNone(metrics["total_rooms"]["value"])
        self.assertEqual(metrics["total_rooms"]["status"], "not_configured")
        self.assertEqual(response.data["recent_activity"], [])
        self.assertEqual(len(response.data["charts"]), 9)

    def test_dashboard_denies_authenticated_role_without_dashboard_capability(self):
        housekeeper = HotelUser.objects.create_user(
            username="housekeeper",
            password="Correct-Horse-Battery-42",
        )
        housekeeper.roles.add(Role.objects.get(code="housekeeping_employee"))
        token = self.client.post(
            "/api/auth/token/",
            {"username": "housekeeper", "password": "Correct-Horse-Battery-42"},
            format="json",
        ).data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")

        response = self.client.get("/api/admin/dashboard/overview/")

        self.assertEqual(response.status_code, 403)
