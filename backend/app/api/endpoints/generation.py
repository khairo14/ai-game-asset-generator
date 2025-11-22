from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID, uuid4

from app.core.database import get_db
from app.schemas.generation import GenerationRequest, GenerationResponse, JobStatus

router = APIRouter()

@router.post("/image", response_model=GenerationResponse)
async def generate_image(
    request: GenerationRequest,
    db: AsyncSession = Depends(get_db)
):
    """Generate image using Stable Diffusion"""
    # For now, return a simple response - we'll implement AI generation next
    job_id = uuid4()

    return GenerationResponse(
        job_id=job_id,
        status="pending",
        message="Image generation job created (placeholder)"
    )

@router.post("/audio", response_model=GenerationResponse)
async def generate_audio(
    request: GenerationRequest,
    db: AsyncSession = Depends(get_db)
):
    """Generate audio using AudioCraft"""
    raise HTTPException(status_code=501, detail="Audio generation not implemented yet")

@router.post("/3d-model", response_model=GenerationResponse)
async def generate_3d_model(
    request: GenerationRequest,
    db: AsyncSession = Depends(get_db)
):
    """Generate 3D model using Point-E"""
    raise HTTPException(status_code=501, detail="3D model generation not implemented yet")

@router.get("/job/{job_id}", response_model=JobStatus)
async def get_job_status(
    job_id: UUID,
    db: AsyncSession = Depends(get_db)
):
    """Get generation job status"""
    return JobStatus(
        job_id=job_id,
        status="pending",
        progress=0,
        message="Status checking placeholder"
    )
