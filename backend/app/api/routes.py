from fastapi import APIRouter
from app.api.endpoints import assets, generation, health

router = APIRouter()

router.include_router(health.router, prefix="/health", tags=["health"])
router.include_router(assets.router, prefix="/assets", tags=["assets"])
router.include_router(generation.router, prefix="/generation", tags=["generation"])
