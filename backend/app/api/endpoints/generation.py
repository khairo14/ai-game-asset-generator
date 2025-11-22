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

# AI service instances
image_generator = AIImageGenerator()

logger = logging.getLogger(__name__)

router = APIRouter()

# Initialize AI services on startup
@router.on_event("startup")
async def startup_ai_services():
    """Initialize AI services when the router starts"""
    try:
        await image_generator.initialize()
        logger.info("AI services initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize AI services: {e}")

async def process_image_generation(job_id: UUID, request: GenerationRequest):
    """Background task for real AI image generation"""
    try:
        # Update job status to processing
        jobs_storage[str(job_id)] = {
            "job_id": job_id,
            "status": "processing",
            "progress": 10,
            "created_at": datetime.utcnow(),
            "prompt": request.prompt
        }

        logger.info(f"Starting AI image generation for job {job_id}: {request.prompt}")

        # Update progress - model loading
        jobs_storage[str(job_id)]["progress"] = 25

        # Generate image using AI
        parameters = request.parameters or {}
        width = parameters.get('width', 512)
        height = parameters.get('height', 512)
        num_inference_steps = parameters.get('steps', 20)
        guidance_scale = parameters.get('guidance_scale', 7.5)

        # Progress update - starting generation
        jobs_storage[str(job_id)]["progress"] = 50

        # Generate the image
        image_data = await image_generator.generate_image(
            prompt=request.prompt,
            width=width,
            height=height,
            num_inference_steps=num_inference_steps,
            guidance_scale=guidance_scale
        )

        # Progress update - post-processing
        jobs_storage[str(job_id)]["progress"] = 90

        # For now, we'll create a mock file path (later integrate with MinIO)
        image_filename = f"generated_{job_id}.png"
        result_url = f"/api/v1/assets/{image_filename}"

        # Complete the job
        jobs_storage[str(job_id)].update({
            "status": "completed",
            "progress": 100,
            "result_url": result_url,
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

async def process_audio_generation(job_id: UUID, request: GenerationRequest):
    """Background task for AI audio generation"""
    try:
        # Update job status to processing
        jobs_storage[str(job_id)] = {
            "job_id": job_id,
            "status": "processing",
            "progress": 10,
            "created_at": datetime.utcnow(),
            "prompt": request.prompt
        }

        logger.info(f"Starting AI audio generation for job {job_id}: {request.prompt}")

        # Simulate audio generation steps (will be replaced with real AudioCraft)
        for progress in [25, 50, 75, 90]:
            await asyncio.sleep(3)  # Audio generation takes longer
            jobs_storage[str(job_id)]["progress"] = progress
            logger.info(f"Audio job {job_id} progress: {progress}%")

        # Complete the job
        audio_filename = f"generated_audio_{job_id}.wav"
        result_url = f"/api/v1/assets/{audio_filename}"

        jobs_storage[str(job_id)].update({
            "status": "completed",
            "progress": 100,
            "result_url": result_url,
            "completed_at": datetime.utcnow()
        })

        logger.info(f"Audio job {job_id} completed successfully")

    except Exception as e:
        jobs_storage[str(job_id)] = {
            "job_id": job_id,
            "status": "failed",
            "progress": 0,
            "error": str(e),
            "created_at": datetime.utcnow()
        }
        logger.error(f"Audio job {job_id} failed: {str(e)}")

async def process_3d_generation(job_id: UUID, request: GenerationRequest):
    """Background task for AI 3D model generation"""
    try:
        # Update job status to processing
        jobs_storage[str(job_id)] = {
            "job_id": job_id,
            "status": "processing",
            "progress": 10,
            "created_at": datetime.utcnow(),
            "prompt": request.prompt
        }

        logger.info(f"Starting AI 3D generation for job {job_id}: {request.prompt}")

        # Simulate 3D generation steps (will be replaced with real Point-E)
        for progress in [20, 40, 60, 80, 95]:
            await asyncio.sleep(4)  # 3D generation takes the longest
            jobs_storage[str(job_id)]["progress"] = progress
            logger.info(f"3D job {job_id} progress: {progress}%")

        # Complete the job
        model_filename = f"generated_model_{job_id}.obj"
        result_url = f"/api/v1/assets/{model_filename}"

        jobs_storage[str(job_id)].update({
            "status": "completed",
            "progress": 100,
            "result_url": result_url,
            "completed_at": datetime.utcnow()
        })

        logger.info(f"3D job {job_id} completed successfully")

    except Exception as e:
        jobs_storage[str(job_id)] = {
            "job_id": job_id,
            "status": "failed",
            "progress": 0,
            "error": str(e),
            "created_at": datetime.utcnow()
        }
        logger.error(f"3D job {job_id} failed: {str(e)}")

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
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db)
):
    """Generate audio using AudioCraft"""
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
        background_tasks.add_task(process_audio_generation, job_id, request)

        logger.info(f"Created audio generation job {job_id} for prompt: {request.prompt}")

        return GenerationResponse(
            job_id=job_id,
            status="pending",
            message=f"Audio generation started for: '{request.prompt[:50]}...'"
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to create audio generation job: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to start audio generation")

@router.post("/3d-model", response_model=GenerationResponse)
async def generate_3d_model(
    request: GenerationRequest,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db)
):
    """Generate 3D model using Point-E"""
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
        background_tasks.add_task(process_3d_generation, job_id, request)

        logger.info(f"Created 3D generation job {job_id} for prompt: {request.prompt}")

        return GenerationResponse(
            job_id=job_id,
            status="pending",
            message=f"3D model generation started for: '{request.prompt[:50]}...'"
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to create 3D generation job: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to start 3D model generation")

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
