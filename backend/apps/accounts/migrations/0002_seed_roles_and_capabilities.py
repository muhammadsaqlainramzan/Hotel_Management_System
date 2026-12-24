from django.db import migrations


CAPABILITIES = {
    "dashboard.view": "View the operations dashboard",
    "rooms.view": "View room information",
    "rooms.manage": "Create and update rooms",
    "guests.view": "View guest records",
    "guests.manage": "Create and update guest records",
    "reservations.view": "View reservations",
    "reservations.manage": "Create and update reservations",
    "payments.view": "View payment records",
    "payments.manage": "Record and update payments",
    "invoices.manage": "Create and manage invoices",
    "staff.view": "View employee records",
    "staff.manage": "Create and update employee records",
    "attendance.view": "View staff attendance",
    "attendance.manage": "Manage staff attendance",
    "housekeeping.view": "View housekeeping tasks",
    "housekeeping.update": "Update assigned housekeeping tasks",
    "housekeeping.manage": "Manage housekeeping schedules and inspections",
    "maintenance.view": "View maintenance requests",
    "maintenance.manage": "Manage maintenance requests",
    "reports.view": "View hotel reports",
    "payroll.view": "View payroll information",
    "payroll.manage": "Manage payroll information",
    "settings.manage": "Manage hotel configuration",
}

ROLE_CAPABILITIES = {
    "hotel_manager": (
        "dashboard.view",
        "rooms.view",
        "rooms.manage",
        "guests.view",
        "guests.manage",
        "reservations.view",
        "reservations.manage",
        "payments.view",
        "staff.view",
        "staff.manage",
        "attendance.view",
        "attendance.manage",
        "housekeeping.view",
        "housekeeping.update",
        "housekeeping.manage",
        "maintenance.view",
        "maintenance.manage",
        "reports.view",
    ),
    "receptionist": (
        "dashboard.view",
        "rooms.view",
        "guests.view",
        "guests.manage",
        "reservations.view",
        "reservations.manage",
        "payments.view",
        "payments.manage",
        "invoices.manage",
    ),
    "housekeeping_supervisor": (
        "dashboard.view",
        "rooms.view",
        "staff.view",
        "housekeeping.view",
        "housekeeping.update",
        "housekeeping.manage",
        "maintenance.view",
        "maintenance.manage",
    ),
    "housekeeping_employee": (
        "housekeeping.view",
        "housekeeping.update",
        "maintenance.view",
    ),
    "accounts_officer": (
        "dashboard.view",
        "payments.view",
        "payments.manage",
        "invoices.manage",
        "staff.view",
        "reports.view",
        "payroll.view",
        "payroll.manage",
    ),
}

ROLES = (
    (
        "main_administrator",
        "Main Administrator",
        "Full access to all hotel capabilities.",
        True,
    ),
    (
        "hotel_manager",
        "Hotel Manager",
        "Manages hotel operations, staff, and operational reports.",
        False,
    ),
    (
        "receptionist",
        "Receptionist",
        "Manages guest records, reservations, payments, and invoices.",
        False,
    ),
    (
        "housekeeping_supervisor",
        "Housekeeping Supervisor",
        "Schedules housekeeping, assigns staff, and inspects rooms.",
        False,
    ),
    (
        "housekeeping_employee",
        "Housekeeping Employee",
        "Views and updates assigned housekeeping work.",
        False,
    ),
    (
        "accounts_officer",
        "Accounts Officer",
        "Manages payments, invoices, reports, and payroll.",
        False,
    ),
)


def seed_access_control(apps, schema_editor):
    Capability = apps.get_model("accounts", "Capability")
    Role = apps.get_model("accounts", "Role")
    database = schema_editor.connection.alias

    capabilities = {}
    for code, name in CAPABILITIES.items():
        capability, _ = Capability.objects.using(database).update_or_create(
            code=code,
            defaults={"name": name},
        )
        capabilities[code] = capability

    for code, name, description, is_administrator in ROLES:
        role, _ = Role.objects.using(database).update_or_create(
            code=code,
            defaults={
                "name": name,
                "description": description,
                "is_administrator": is_administrator,
                "is_system": True,
            },
        )
        role.capabilities.set(
            capabilities.values()
            if is_administrator
            else [capabilities[key] for key in ROLE_CAPABILITIES[code]],
            through_defaults=None,
        )


def remove_seeded_access_control(apps, schema_editor):
    Capability = apps.get_model("accounts", "Capability")
    Role = apps.get_model("accounts", "Role")
    database = schema_editor.connection.alias
    Role.objects.using(database).filter(code__in=[role[0] for role in ROLES]).delete()
    Capability.objects.using(database).filter(code__in=CAPABILITIES).delete()


class Migration(migrations.Migration):
    dependencies = [
        ("accounts", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(seed_access_control, remove_seeded_access_control),
    ]
