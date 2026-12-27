from functools import lru_cache

from sqlalchemy import URL, Engine, create_engine

from profile_builder_server.settings import Settings

# Shorter than the frontend's health check timeout, so a database that does not
# accept connections is reported as the database's failure, not the backend's.
CONNECT_TIMEOUT_SECONDS = 2


def build_engine(settings: Settings) -> Engine:
    url = URL.create(
        "postgresql+psycopg",
        username=settings.postgres_user,
        password=settings.postgres_password.get_secret_value(),
        host=settings.postgres_host,
        port=settings.postgres_port,
        database=settings.postgres_db,
    )
    return create_engine(
        url,
        # Replaces connections that were lost when the database restarted.
        pool_pre_ping=True,
        connect_args={"connect_timeout": CONNECT_TIMEOUT_SECONDS},
    )


@lru_cache
def get_engine() -> Engine:
    """Return the engine shared by the whole app."""
    return build_engine(Settings())
