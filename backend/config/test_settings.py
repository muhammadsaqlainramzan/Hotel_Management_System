import os

os.environ.setdefault(
    "DJANGO_SECRET_KEY",
    "test-only-secret-key-with-at-least-32-bytes",
)

from .settings import *  # noqa: F403,E402

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": ":memory:",
    }
}
PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]
