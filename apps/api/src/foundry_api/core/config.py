from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="FOUNDRY_", env_file=".env", extra="ignore")

    env: str = "local"
    database_url: str = "postgresql+asyncpg://foundry:foundry@localhost:5432/foundry"
    redis_url: str = "redis://localhost:6379/0"
    jwt_secret: str = "change-me-in-dev"
    cors_origins: list[str] = ["http://localhost:5173"]


settings = Settings()