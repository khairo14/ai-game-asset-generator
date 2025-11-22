# AI Game Asset Generator

A modern, open-source AI-powered tool for generating game assets including images, 3D models, audio, and animations.

## Features

- **Image Generation**: Create sprites, textures, backgrounds using Stable Diffusion
- **3D Model Generation**: Generate simple 3D assets with Point-E
- **Audio Generation**: Create sound effects and music with AudioCraft
- **Batch Processing**: Generate multiple variations efficiently
- **Modern UI**: React-based web interface with real-time previews

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Python FastAPI
- **AI Models**: Stable Diffusion, AudioCraft, Point-E
- **Database**: PostgreSQL
- **Cache**: Redis
- **Storage**: MinIO
- **Containerization**: Docker

## Quick Start

1. **Prerequisites**:
   - Docker & Docker Compose
   - NVIDIA GPU (recommended for AI models)
   - 16GB+ RAM

2. **Setup**:
   ```bash
   # Clone and navigate
   cd ai-game-asset-generator
   
   # Start services
   docker-compose up -d
   
   # Access the application
   # Frontend: http://localhost:3000
   # Backend API: http://localhost:8000
   ```

3. **Development**:
   ```bash
   # Frontend development
   cd frontend
   npm install
   npm run dev
   
   # Backend development
   cd backend
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```

## Project Structure

```
ai-game-asset-generator/
├── frontend/           # React web application
├── backend/           # FastAPI server
├── docker/           # Docker configurations
├── models/           # AI model storage
├── generated_assets/ # Output directory
└── docs/            # Documentation
```

## License

MIT License - see LICENSE file for details
