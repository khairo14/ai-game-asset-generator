from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
from uuid import UUID
from app.schemas.asset import AssetType

class GenerationRequest(BaseModel):
    prompt: str = Field(..., description="Text prompt for generation")
    type: AssetType = Field(..., description="Type of asset to generate")
    parameters: Optional[Dict[str, Any]] = Field(None, description="Generation parameters")

    class Config:
        schema_extra = {
            "example": {
                "prompt": "A medieval sword with glowing runes",
                "type": "image",
                "parameters": {
                    "width": 512,
                    "height": 512,
                    "num_inference_steps": 20,
                    "guidance_scale": 7.5
                }
            }
        }

class GenerationResponse(BaseModel):
    job_id: UUID
    status: str
    message: str

class JobStatus(BaseModel):
    job_id: UUID
    status: str
    progress: int = Field(..., ge=0, le=100)
    message: Optional[str] = None
    asset_id: Optional[UUID] = None
    error_message: Optional[str] = None
