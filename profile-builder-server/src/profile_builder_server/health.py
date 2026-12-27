import logging
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, Response, status
from pydantic import BaseModel
from sqlalchemy import Engine, text
from sqlalchemy.exc import SQLAlchemyError

from profile_builder_server.database import get_engine

logger = logging.getLogger(__name__)

router = APIRouter()


class Health(BaseModel):
    database: Literal["up", "down"]


@router.get("/health", responses={503: {"model": Health}})
def health(response: Response, engine: Annotated[Engine, Depends(get_engine)]) -> Health:
    """Report whether the database answers a query."""
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
    except SQLAlchemyError as error:
        # The reason goes to the backend's own log, never into the response.
        logger.warning("Database check failed: %s", error)
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
        return Health(database="down")
    return Health(database="up")
