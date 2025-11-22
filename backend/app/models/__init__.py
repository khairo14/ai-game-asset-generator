# Import all models for proper registration
from .asset import Asset
from .user import User
from .collection import Collection
from .generation_job import GenerationJob

__all__ = ["Asset", "User", "Collection", "GenerationJob"]
