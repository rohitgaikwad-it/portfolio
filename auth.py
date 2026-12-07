from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
import config

_ph = PasswordHasher()
_serializer = URLSafeTimedSerializer(config.SECRET_KEY, salt="portfolio-admin-auth")


def hash_password(password: str) -> str:
    """Hash a plaintext password using Argon2."""
    return _ph.hash(password)


def verify_password(password_hash: str, password: str) -> bool:
    """Verify a plaintext password against an Argon2 hash."""
    try:
        return _ph.verify(password_hash, password)
    except VerifyMismatchError:
        return False


def create_access_token(username: str) -> str:
    """Create a signed, timed bearer token for an authenticated admin."""
    return _serializer.dumps({"sub": username, "role": "admin"})


def verify_access_token(token: str) -> dict | None:
    """Validate and decode a signed admin bearer token."""
    try:
        return _serializer.loads(token, max_age=config.TOKEN_MAX_AGE_SECONDS)
    except (BadSignature, SignatureExpired):
        return None
