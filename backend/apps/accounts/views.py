from django.utils import timezone
from rest_framework.generics import RetrieveAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import EmployeeProfile
from .permissions import HasCapability
from .serializers import CurrentUserSerializer

METRIC_DEFINITIONS = (
    ("total_rooms", "Total rooms", "Rooms", "Room management has not been configured."),
    ("available_rooms", "Available rooms", "Rooms", "Room management has not been configured."),
    ("occupied_rooms", "Occupied rooms", "Rooms", "Room management has not been configured."),
    ("reserved_rooms", "Reserved rooms", "Reservations", "Reservation management has not been configured."),
    ("dirty_rooms", "Rooms under cleaning", "Housekeeping", "Housekeeping has not been configured."),
    ("maintenance_rooms", "Rooms under maintenance", "Maintenance", "Maintenance records are not available."),
    ("total_guests", "Total guests", "Guests", "Guest records are not available."),
    ("today_check_ins", "Today's check-ins", "Reservations", "Reservation records are not available."),
    ("today_check_outs", "Today's check-outs", "Reservations", "Reservation records are not available."),
    ("pending_reservations", "Pending reservations", "Reservations", "Reservation records are not available."),
    ("total_employees", "Total employees", "Employees", None),
    ("today_attendance", "Today's staff attendance", "Attendance", "Attendance records are not available."),
    ("monthly_revenue", "Monthly revenue", "Payments", "Payment records are not available."),
    ("outstanding_payments", "Outstanding payments", "Payments", "Payment records are not available."),
)

class CurrentUserView(RetrieveAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = CurrentUserSerializer

    def get_object(self):
        return self.request.user


class DashboardOverviewView(APIView):
    permission_classes = [IsAuthenticated, HasCapability]
    required_capability = "dashboard.view"

    def get(self, request):
        employee_count = EmployeeProfile.objects.count()
        metrics = []
        for key, label, source, unavailable_reason in METRIC_DEFINITIONS:
            is_available = key == "total_employees"
            metrics.append(
                {
                    "key": key,
                    "label": label,
                    "value": employee_count if is_available else None,
                    "status": "available" if is_available else "not_configured",
                    "source": source,
                    "detail": (
                        f"{employee_count} employee profiles in the database."
                        if is_available
                        else unavailable_reason
                    ),
                }
            )

        return Response(
            {
                "generated_at": timezone.now(),
                "metrics": metrics,
                "charts": [
                    {
                        "key": key,
                        "title": title,
                        "status": "not_configured",
                        "detail": detail,
                    }
                    for key, title, detail in CHART_DEFINITIONS
                ],
                "recent_activity": [],
                "activity_detail": (
                    "Recent activity will appear when hotel operations are implemented."
                ),
            }
        )


CHART_DEFINITIONS = (
    ("monthly_revenue", "Monthly revenue", "Payment data is not configured."),
    ("monthly_bookings", "Monthly bookings", "Reservation data is not configured."),
    ("room_occupancy", "Room occupancy", "Room and reservation data is not configured."),
    ("payment_methods", "Payment methods", "Payment data is not configured."),
    ("booking_sources", "Booking sources", "Reservation source data is not configured."),
    ("staff_attendance", "Staff attendance", "Attendance data is not configured."),
    ("room_category_performance", "Room category performance", "Room category data is not configured."),
    ("monthly_expenses", "Monthly expenses", "Expense data is not configured."),
    ("revenue_vs_expenses", "Revenue vs. expenses", "Payment and expense data are not configured."),
)
