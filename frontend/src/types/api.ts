export interface Asset {
  id: string
  title: string
  description?: string
  type: AssetType
  prompt: string
  status: GenerationStatus
  model_used?: string
  file_path?: string
  file_size?: number
  mime_type?: string
  width?: number
  height?: number
  duration?: number
  parameters?: Record<string, any>
  tags?: string[]
  created_at: string
  updated_at: string
  completed_at?: string
}

export enum AssetType {
  IMAGE = 'image',
  AUDIO = 'audio',
  THREE_D_MODEL = '3d_model',
  ANIMATION = 'animation',
  TEXTURE = 'texture'
}

export enum GenerationStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed'
}

export interface GenerationRequest {
  prompt: string
  type: AssetType
  parameters?: Record<string, any>
}

export interface GenerationResponse {
  job_id: string
  status: string
  message: string
}

export interface JobStatus {
  job_id: string
  status: string
  progress: number
  message?: string
  result_url?: string
  asset_id?: string
  error_message?: string
  created_at?: string
  completed_at?: string
}
