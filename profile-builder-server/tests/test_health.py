from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import Engine, create_engine

from profile_builder_server.database import build_engine, get_engine
from profile_builder_server.main import app
from profile_builder_server.settings import Settings


@pytest.fixture
def client() -> Iterator[TestClient]:
    yield TestClient(app)
    app.dependency_overrides.clear()


def use_engine(engine: Engine) -> None:
    app.dependency_overrides[get_engine] = lambda: engine


def test_database_up(client: TestClient) -> None:
    # SQLite stands in for a working database, so the tests run without Docker.
    use_engine(create_engine("sqlite://"))

    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"database": "up"}


def test_database_down(client: TestClient) -> None:
    # The real PostgreSQL driver, pointed at a port where nothing listens.
    use_engine(
        build_engine(
            Settings(
                _env_file=None,
                postgres_host="127.0.0.1",
                postgres_port=1,
                postgres_user="someone",
                postgres_password="not-a-real-password",
                postgres_db="somewhere",
            )
        )
    )

    response = client.get("/health")

    assert response.status_code == 503
    # The whole body, so no error details or addresses can slip in.
    assert response.json() == {"database": "down"}
