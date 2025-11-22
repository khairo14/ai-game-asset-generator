import axios from 'axios'
import { Asset, GenerationRequest, GenerationResponse, JobStatus } from '@/types/api'

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
})

// API Error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

// Health check
export const healthApi = {
  getStatus: () => api.get('/health/status'),
  getModels: () => api.get('/health/models'),
}

// Assets API
export const assetsApi = {
  getAssets: (params?: { skip?: number; limit?: number; asset_type?: string }) =>
    api.get<Asset[]>('/assets', { params }),

  getAsset: (id: string) =>
    api.get<Asset>(`/assets/${id}`),

  createAsset: (asset: Partial<Asset>) =>
    api.post<Asset>('/assets', asset),

  updateAsset: (id: string, asset: Partial<Asset>) =>
    api.put<Asset>(`/assets/${id}`, asset),

  deleteAsset: (id: string) =>
    api.delete(`/assets/${id}`),
}

// Generation API
export const generationApi = {
  generateImage: (request: GenerationRequest) =>
    api.post<GenerationResponse>('/generation/image', request),

  generateAudio: (request: GenerationRequest) =>
    api.post<GenerationResponse>('/generation/audio', request),

  generate3DModel: (request: GenerationRequest) =>
    api.post<GenerationResponse>('/generation/3d-model', request),

  getJobStatus: (jobId: string) =>
    api.get<JobStatus>(`/generation/job/${jobId}`),
}

export default api
