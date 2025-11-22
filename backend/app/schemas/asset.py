from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from uuid import UUID
from datetime import datetime
from enum import Enum

class AssetType(str, Enum):
    IMAGE = "image"
    AUDIO = "audio"
    THREE_D_MODEL = "3d_model"
    ANIMATION = "animation"
    TEXTURE = "texture"

class GenerationStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"

class AssetBase(BaseModel):
    title: str
    description: Optional[str] = None
    type: AssetType
    prompt: str
    parameters: Optional[Dict[str, Any]] = None
    tags: Optional[List[str]] = None

class AssetCreate(AssetBase):
    pass

class AssetUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    tags: Optional[List[str]] = None

class AssetResponse(AssetBase):
    id: UUID
    status: GenerationStatus
    model_used: Optional[str] = None
    file_path: Optional[str] = None
    file_size: Optional[int] = None
    mime_type: Optional[str] = None
    width: Optional[int] = None
    height: Optional[int] = None
    duration: Optional[float] = None
    created_at: datetime
    updated_at: datetime
    completed_at: Optional[datetime] = None

    class Config:
        from_attributes = True
