from pydantic_settings import BaseSettings
from typing import List, Optional
import os

class Settings(BaseSettings):
    # Application
    APP_NAME: str = "AI Game Asset Generator"
    DEBUG: bool = False

    # API
    API_V1_STR: str = "/api/v1"
    ALLOWED_HOSTS: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]

    # Database
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres123@localhost:5432/ai_asset_generator"

    # Redis
    REDIS_URL: str = "redis://localhost:6379"

    # MinIO
    MINIO_ENDPOINT: str = "localhost:9000"
    MINIO_ACCESS_KEY: str = "minioadmin"
    MINIO_SECRET_KEY: str = "minioadmin123"
    MINIO_BUCKET_NAME: str = "ai-assets"
    MINIO_SECURE: bool = False

    # AI Models
    MODELS_PATH: str = "./models"
    GENERATED_ASSETS_PATH: str = "./generated_assets"

    # Stable Diffusion
    SD_MODEL_ID: str = "runwayml/stable-diffusion-v1-5"
    SD_DEVICE: str = "cuda" if os.getenv("CUDA_AVAILABLE") == "true" else "cpu"

    # Image Generation
    DEFAULT_IMAGE_WIDTH: int = 512
    DEFAULT_IMAGE_HEIGHT: int = 512
    MAX_IMAGE_WIDTH: int = 1024
    MAX_IMAGE_HEIGHT: int = 1024

    # Audio Generation
    AUDIO_SAMPLE_RATE: int = 32000
    MAX_AUDIO_DURATION: int = 30

    # 3D Models
    MAX_3D_VERTICES: int = 10000

    # Job Queue
    CELERY_BROKER_URL: str = "redis://localhost:6379"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379"

    # Security
    SECRET_KEY: str = "your-secret-key-here-change-in-production"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
