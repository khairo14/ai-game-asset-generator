import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft, Download, Eye, Share2, Edit, Trash2, Copy,
  Calendar, User, Tag, Settings, Image, Music, Box
} from 'lucide-react'
import { AssetType } from '@/types/api'

// Mock asset data
const mockAsset = {
  id: '1',
  title: 'Fantasy Sword',
  description: 'A beautifully crafted medieval sword with mystical blue runes',
  type: AssetType.IMAGE,
  prompt: 'A medieval knight sword with glowing blue runes, fantasy style, high detail, dark background',
  model_used: 'Stable Diffusion v1.5',
  status: 'completed',
  file_path: '/generated/sword_001.png',
  file_size: 1024000, // bytes
  mime_type: 'image/png',
  width: 512,
  height: 512,
  parameters: {
    steps: 20,
    guidance_scale: 7.5,
    seed: 42,
    negative_prompt: 'blurry, low quality'
  },
  tags: ['weapon', 'fantasy', 'medieval', 'sword', 'rpg'],
  created_at: '2024-11-22T10:30:00Z',
  updated_at: '2024-11-22T10:31:45Z',
  completed_at: '2024-11-22T10:31:45Z'
}

const assetTypeIcons = {
  [AssetType.IMAGE]: Image,
  [AssetType.AUDIO]: Music,
  [AssetType.THREE_D_MODEL]: Box,
  [AssetType.ANIMATION]: Image,
  [AssetType.TEXTURE]: Image
}

export function AssetDetailPage() {
  const { id } = useParams()
  const [isFullscreen, setIsFullscreen] = useState(false)

  // In real app, fetch asset by id
  const asset = mockAsset

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 B'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  const IconComponent = assetTypeIcons[asset.type]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-secondary-600">
        <Link to="/assets" className="hover:text-secondary-900 transition-colors">
          Assets
        </Link>
        <span>/</span>
        <span className="text-secondary-900 font-medium">{asset.title}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <Link
            to="/assets"
            className="p-2 hover:bg-secondary-100 rounded-md transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>

          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary-100 rounded-lg">
                <IconComponent className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-secondary-900">{asset.title}</h1>
                <p className="text-secondary-600 capitalize">{asset.type.replace('_', ' ')} Asset</p>
              </div>
            </div>
            {asset.description && (
              <p className="text-secondary-700 max-w-2xl">{asset.description}</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button className="btn-secondary p-2">
            <Share2 className="h-4 w-4" />
          </button>
          <button className="btn-secondary p-2">
            <Edit className="h-4 w-4" />
          </button>
          <button className="btn-primary px-4 py-2">
            <Download className="h-4 w-4 mr-2" />
            Download
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Preview */}
        <div className="lg:col-span-2 space-y-4">
          {/* Preview Card */}
          <div className="card overflow-hidden">
            <div className="aspect-square bg-secondary-50 relative">
              {asset.type === AssetType.IMAGE || asset.type === AssetType.THREE_D_MODEL ? (
                <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <Eye className="h-12 w-12 text-primary-600" />
                    </div>
                    <p className="text-lg font-medium text-primary-700">Asset Preview</p>
                    <p className="text-primary-600">{asset.width}×{asset.height}</p>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <p className="text-lg font-medium text-green-700">Audio Asset</p>
                    <p className="text-green-600">Duration: 45s</p>
                  </div>
                </div>
              )}

              {/* Fullscreen Button */}
              <button
                onClick={() => setIsFullscreen(true)}
                className="absolute top-4 right-4 p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-lg transition-all"
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Generation Details */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Generation Details</h3>

            <div className="space-y-4">
              {/* Prompt */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">Prompt</label>
                <div className="relative">
                  <div className="bg-secondary-50 border rounded-lg p-3 pr-12">
                    <p className="text-sm text-secondary-900">{asset.prompt}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(asset.prompt)}
                    className="absolute top-3 right-3 p-1 hover:bg-secondary-200 rounded transition-colors"
                  >
                    <Copy className="h-4 w-4 text-secondary-600" />
                  </button>
                </div>
              </div>

              {/* Parameters */}
              {asset.parameters && (
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">Parameters</label>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(asset.parameters).map(([key, value]) => (
                      <div key={key} className="bg-secondary-50 rounded-lg p-3">
                        <p className="text-xs text-secondary-600 uppercase tracking-wide">{key.replace('_', ' ')}</p>
                        <p className="text-sm font-medium text-secondary-900">{String(value)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Asset Information */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Asset Information</h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-secondary-600">Status</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-sm rounded-md">
                  Completed
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-secondary-600">File Size</span>
                <span className="font-medium">{formatFileSize(asset.file_size)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-secondary-600">Format</span>
                <span className="font-medium">{asset.mime_type.split('/')[1].toUpperCase()}</span>
              </div>

              {asset.width && asset.height && (
                <div className="flex justify-between">
                  <span className="text-secondary-600">Dimensions</span>
                  <span className="font-medium">{asset.width}×{asset.height}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-secondary-600">Model</span>
                <span className="font-medium">{asset.model_used}</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {asset.tags.map(tag => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary-100 text-secondary-700 rounded-md text-sm"
                >
                  <Tag className="h-3 w-3" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Timestamps */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Timeline</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Calendar className="h-4 w-4 text-secondary-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Created</p>
                  <p className="text-sm text-secondary-600">{formatDate(asset.created_at)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Settings className="h-4 w-4 text-secondary-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Completed</p>
                  <p className="text-sm text-secondary-600">{formatDate(asset.completed_at)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Actions</h3>
            <div className="space-y-2">
              <button className="w-full btn-secondary justify-start">
                <Download className="h-4 w-4 mr-2" />
                Download Original
              </button>
              <button className="w-full btn-secondary justify-start">
                <Copy className="h-4 w-4 mr-2" />
                Duplicate Asset
              </button>
              <button className="w-full btn-secondary justify-start">
                <Edit className="h-4 w-4 mr-2" />
                Edit Details
              </button>
              <button className="w-full btn-secondary justify-start text-red-600 hover:bg-red-50">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Asset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
