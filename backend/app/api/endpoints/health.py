from fastapi import APIRouter
from typing import Dict, Any

router = APIRouter()

@router.get("/status")
async def get_status() -> Dict[str, Any]:
    """Get API health status"""
    return {
        "status": "healthy",
        "service": "AI Game Asset Generator",
        "version": "1.0.0"
    }

@router.get("/models")
async def get_available_models() -> Dict[str, Any]:
    """Get available AI models status"""
    return {
        "models": {
            "stable_diffusion": {"status": "available", "version": "1.5"},
            "audiocraft": {"status": "loading", "version": "1.0"},
            "point_e": {"status": "loading", "version": "1.0"}
        }
    }
