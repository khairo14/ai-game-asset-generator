from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID, uuid4
import asyncio
import logging
from datetime import datetime

from app.core.database import get_db
from app.schemas.generation import GenerationRequest, GenerationResponse, JobStatus
from app.services.ai_service import AIImageGenerator

# In-memory job storage for testing (in production, use Redis or database)
jobs_storage = {}

logger = logging.getLogger(__name__)

router = APIRouter()

async def process_image_generation(job_id: UUID, request: GenerationRequest):
    """Background task to simulate image generation"""
    try:
        # Update job status to processing
        jobs_storage[str(job_id)] = {
            "job_id": job_id,
            "status": "processing",
            "progress": 10,
            "created_at": datetime.utcnow(),
            "prompt": request.prompt
        }

        # Simulate generation steps
        for progress in [25, 50, 75, 90]:
            await asyncio.sleep(2)  # Simulate processing time
            jobs_storage[str(job_id)]["progress"] = progress
            logger.info(f"Job {job_id} progress: {progress}%")

        # Complete the job
        jobs_storage[str(job_id)].update({
            "status": "completed",
            "progress": 100,
            "result_url": f"/api/v1/assets/generated_{job_id}.png",
            "completed_at": datetime.utcnow()
        })

        logger.info(f"Job {job_id} completed successfully")

    except Exception as e:
        jobs_storage[str(job_id)] = {
            "job_id": job_id,
            "status": "failed",
            "progress": 0,
            "error": str(e),
            "created_at": datetime.utcnow()
        }
        logger.error(f"Job {job_id} failed: {str(e)}")

@router.post("/image", response_model=GenerationResponse)
async def generate_image(
    request: GenerationRequest,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db)
):
    """Generate image using Stable Diffusion"""
    try:
        # Validate request
        if not request.prompt or len(request.prompt.strip()) < 3:
            raise HTTPException(status_code=400, detail="Prompt must be at least 3 characters long")

        # Create job
        job_id = uuid4()

        # Initialize job in storage
        jobs_storage[str(job_id)] = {
            "job_id": job_id,
            "status": "pending",
            "progress": 0,
            "created_at": datetime.utcnow(),
            "prompt": request.prompt
        }

        # Start background processing
        background_tasks.add_task(process_image_generation, job_id, request)

        logger.info(f"Created image generation job {job_id} for prompt: {request.prompt}")

        return GenerationResponse(
            job_id=job_id,
            status="pending",
            message=f"Image generation started for: '{request.prompt[:50]}...'"
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to create image generation job: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to start image generation")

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
    job_id_str = str(job_id)

    if job_id_str not in jobs_storage:
        raise HTTPException(status_code=404, detail="Job not found")

    job_data = jobs_storage[job_id_str]

    return JobStatus(
        job_id=job_id,
        status=job_data["status"],
        progress=job_data["progress"],
        message=job_data.get("error") or f"Processing: {job_data.get('prompt', 'N/A')}",
        result_url=job_data.get("result_url"),
        created_at=job_data["created_at"],
        completed_at=job_data.get("completed_at")
    )
