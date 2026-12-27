from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI

from profile_builder_server.database import get_engine
from profile_builder_server.health import router as health_router


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    # Creating the engine here stops startup if a setting is missing. It does
    # not connect, so the backend still starts when the database is off.
    engine = get_engine()
    yield
    engine.dispose()


app = FastAPI(title="Profile Builder", lifespan=lifespan)
app.include_router(health_router)
