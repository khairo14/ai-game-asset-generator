import asyncio
import io
import uuid
from typing import Optional, Dict, Any
from PIL import Image
import torch
from diffusers.pipelines.stable_diffusion.pipeline_stable_diffusion import StableDiffusionPipeline
import logging

logger = logging.getLogger(__name__)

class AIImageGenerator:
    """AI Image Generation service using Stable Diffusion"""

    def __init__(self):
        self.pipeline: Optional[StableDiffusionPipeline] = None
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        logger.info(f"AI Image Generator initialized with device: {self.device}")

    async def initialize(self):
        """Initialize the Stable Diffusion pipeline"""
        try:
            logger.info("Loading Stable Diffusion model...")
            # Use a smaller, faster model for development
            model_id = "runwayml/stable-diffusion-v1-5"

            # Run model loading in thread to avoid blocking
            loop = asyncio.get_event_loop()
            self.pipeline = await loop.run_in_executor(
                None,
                self._load_pipeline,
                model_id
            )

            logger.info("Stable Diffusion model loaded successfully")
        except Exception as e:
            logger.error(f"Failed to load Stable Diffusion model: {e}")
            raise

    def _load_pipeline(self, model_id: str) -> StableDiffusionPipeline:
        """Load the pipeline in a separate thread"""
        pipeline = StableDiffusionPipeline.from_pretrained(
            model_id,
            torch_dtype=torch.float16 if self.device == "cuda" else torch.float32,
            safety_checker=None,
            requires_safety_checker=False
        )
        pipeline = pipeline.to(self.device)

        # Enable memory efficient attention
        if hasattr(pipeline, 'enable_memory_efficient_attention'):
            pipeline.enable_memory_efficient_attention()

        return pipeline

    async def generate_image(
        self,
        prompt: str,
        negative_prompt: str = "",
        width: int = 512,
        height: int = 512,
        num_inference_steps: int = 20,
        guidance_scale: float = 7.5,
        seed: Optional[int] = None
    ) -> bytes:
        """Generate image from text prompt"""

        if not self.pipeline:
            await self.initialize()

        try:
            logger.info(f"Generating image with prompt: {prompt[:50]}...")

            # Set random seed for reproducibility
            if seed is not None:
                generator = torch.Generator(device=self.device).manual_seed(seed)
            else:
                generator = None

            # Run generation in thread to avoid blocking
            loop = asyncio.get_event_loop()
            image = await loop.run_in_executor(
                None,
                self._generate_image_sync,
                prompt,
                negative_prompt,
                width,
                height,
                num_inference_steps,
                guidance_scale,
                generator
            )

            # Convert PIL Image to bytes
            img_buffer = io.BytesIO()
            image.save(img_buffer, format='PNG')
            img_bytes = img_buffer.getvalue()

            logger.info("Image generated successfully")
            return img_bytes

        except Exception as e:
            logger.error(f"Error generating image: {e}")
            raise

    def _generate_image_sync(
        self,
        prompt: str,
        negative_prompt: str,
        width: int,
        height: int,
        num_inference_steps: int,
        guidance_scale: float,
        generator
    ) -> Image.Image:
        """Synchronous image generation"""

        if self.pipeline is None:
            raise RuntimeError("Pipeline not initialized")

        result = self.pipeline(
            prompt=prompt,
            negative_prompt=negative_prompt,
            width=width,
            height=height,
            num_inference_steps=num_inference_steps,
            guidance_scale=guidance_scale,
            generator=generator
        )

        # Handle pipeline result safely
        from typing import cast, Any

        try:
            # Cast to Any to bypass type checking
            result_dict = cast(Any, result)
            if hasattr(result_dict, 'images') and result_dict.images:
                return result_dict.images[0]
        except Exception:
            pass

        # Fallback handling
        if isinstance(result, (list, tuple)) and len(result) > 0:
            first_item = result[0]
            if isinstance(first_item, Image.Image):
                return first_item

        # Last resort - assume it's already an image
        if isinstance(result, Image.Image):
            return result

        raise RuntimeError("Could not extract PIL Image from pipeline result")


class AIAudioGenerator:
    """AI Audio Generation service using AudioCraft (placeholder)"""

    def __init__(self):
        logger.info("AI Audio Generator initialized")

    async def generate_audio(
        self,
        prompt: str,
        duration: int = 10,
        **kwargs
    ) -> bytes:
        """Generate audio from text prompt (placeholder)"""
        raise NotImplementedError("Audio generation not implemented yet")


class AI3DModelGenerator:
    """AI 3D Model Generation service using Point-E (placeholder)"""

    def __init__(self):
        logger.info("AI 3D Model Generator initialized")

    async def generate_3d_model(
        self,
        prompt: str,
        format: str = "gltf",
        **kwargs
    ) -> bytes:
        """Generate 3D model from text prompt (placeholder)"""
        raise NotImplementedError("3D model generation not implemented yet")


# Global instances
image_generator = AIImageGenerator()
audio_generator = AIAudioGenerator()
model_3d_generator = AI3DModelGenerator()
