from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Read from environment variables, or from `.env` in the current folder."""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
        # Without this, an error about one setting prints the others, password included.
        hide_input_in_errors=True,
    )

    postgres_host: str = "127.0.0.1"
    postgres_port: int = 5432
    postgres_user: str
    postgres_password: SecretStr
    postgres_db: str
