import { useState } from 'react'
import { Wand2, Image, Music, Box, Settings, Download, Eye, Loader2 } from 'lucide-react'
import { AssetType } from '@/types/api'
import { generationApi } from '@/lib/api'
import { useTheme } from '@/contexts/ThemeContext'
import { toast } from 'react-hot-toast'
import { cn } from '@/lib/utils'

type GenerationStep = 'select' | 'configure' | 'generate' | 'result'

interface GenerationJob {
  job_id: string
  status: string
  progress: number
  message?: string
  result_url?: string
  asset_type: AssetType
  prompt: string
}

const assetTypes = [
  {
    type: AssetType.IMAGE,
    icon: Image,
    title: 'Images & Sprites',
    description: 'Generate 2D sprites, textures, backgrounds, and UI elements',
    examples: ['Character sprites', 'Environment textures', 'UI icons', 'Backgrounds']
  },
  {
    type: AssetType.AUDIO,
    icon: Music,
    title: 'Audio & Music',
    description: 'Create sound effects, ambient sounds, and background music',
    examples: ['Sound effects', 'Background music', 'Ambient sounds', 'Voice samples']
  },
  {
    type: AssetType.THREE_D_MODEL,
    icon: Box,
    title: '3D Models',
    description: 'Generate simple 3D objects and characters',
    examples: ['Simple objects', 'Low-poly characters', 'Props', 'Vehicles']
  }
]

export function GeneratePage() {
  const { theme } = useTheme()
  const [currentStep, setCurrentStep] = useState<GenerationStep>('select')
  const [selectedType, setSelectedType] = useState<AssetType | null>(null)
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentJob, setCurrentJob] = useState<GenerationJob | null>(null)
  const [pollingInterval, setPollingInterval] = useState<NodeJS.Timeout | null>(null)

  const handleTypeSelect = (type: AssetType) => {
    setSelectedType(type)
    setCurrentStep('configure')
  }

  const handleGenerate = async () => {
    if (!selectedType || !prompt) return

    setIsGenerating(true)
    setCurrentStep('generate')

    try {
      let response

      // Call appropriate API endpoint based on asset type
      switch (selectedType) {
        case AssetType.IMAGE:
          response = await generationApi.generateImage({
            prompt: prompt.trim(),
            type: AssetType.IMAGE
          })
          break
        case AssetType.AUDIO:
          response = await generationApi.generateAudio({
            prompt: prompt.trim(),
            type: AssetType.AUDIO
          })
          break
        case AssetType.THREE_D_MODEL:
          response = await generationApi.generate3DModel({
            prompt: prompt.trim(),
            type: AssetType.THREE_D_MODEL
          })
          break
        default:
          throw new Error('Unsupported asset type')
      }

      // Create job tracking object
      const job: GenerationJob = {
        job_id: response.data.job_id,
        status: response.data.status,
        progress: 0,
        message: response.data.message,
        asset_type: selectedType,
        prompt: prompt
      }

      setCurrentJob(job)
      toast.success(`${getAssetTypeName(selectedType)} generation started!`)

      // Start polling for job status
      startJobPolling(response.data.job_id)

    } catch (error: any) {
      console.error('Failed to start generation:', error)
      toast.error(error.response?.data?.detail || 'Failed to start generation')
      setIsGenerating(false)
      setCurrentStep('configure')
    }
  }

  const startJobPolling = (jobId: string) => {
    const poll = async () => {
      try {
        const statusResponse = await generationApi.getJobStatus(jobId)
        const status = statusResponse.data

        setCurrentJob(prev => prev ? {
          ...prev,
          status: status.status,
          progress: status.progress,
          message: status.message,
          result_url: status.result_url
        } : null)

        if (status.status === 'completed') {
          setIsGenerating(false)
          setCurrentStep('result')
          toast.success('Generation completed!')
          if (pollingInterval) {
            clearInterval(pollingInterval)
            setPollingInterval(null)
          }
        } else if (status.status === 'failed') {
          setIsGenerating(false)
          setCurrentStep('configure')
          toast.error('Generation failed')
          if (pollingInterval) {
            clearInterval(pollingInterval)
            setPollingInterval(null)
          }
        }
      } catch (error) {
        console.error('Failed to check job status:', error)
      }
    }

    // Poll every 2 seconds
    const interval = setInterval(poll, 2000)
    setPollingInterval(interval)

    // Initial poll
    poll()
  }

  const getAssetTypeName = (type: AssetType): string => {
    switch (type) {
      case AssetType.IMAGE: return 'Image'
      case AssetType.AUDIO: return 'Audio'
      case AssetType.THREE_D_MODEL: return '3D Model'
      default: return 'Asset'
    }
  }

  const getAssetTypeEmoji = (type: AssetType): string => {
    switch (type) {
      case AssetType.IMAGE: return '🖼️'
      case AssetType.AUDIO: return '🎵'
      case AssetType.THREE_D_MODEL: return '🎲'
      default: return '⚡'
    }
  }

  const resetGeneration = () => {
    if (pollingInterval) {
      clearInterval(pollingInterval)
      setPollingInterval(null)
    }
    setCurrentStep('select')
    setSelectedType(null)
    setPrompt('')
    setCurrentJob(null)
    setIsGenerating(false)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center py-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Wand2 className="h-8 w-8 text-primary-600" />
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100">Generate Game Assets</h1>
        </div>
        <p className="text-lg text-secondary-600 dark:text-secondary-400">
          Create unique game assets using AI. Choose your asset type and describe what you want to generate.
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center space-x-4">
          {(['select', 'configure', 'generate', 'result'] as const).map((step, index) => (
            <div key={step} className="flex items-center">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                  currentStep === step
                    ? 'bg-primary-600 text-white'
                    : index < (['select', 'configure', 'generate', 'result'] as const).indexOf(currentStep)
                    ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300'
                    : 'bg-secondary-200 dark:bg-secondary-700 text-secondary-500 dark:text-secondary-400'
                )}
              >
                {index + 1}
              </div>
              {index < 3 && (
                <div
                  className={cn(
                    'w-12 h-0.5 mx-2',
                    index < (['select', 'configure', 'generate', 'result'] as const).indexOf(currentStep)
                      ? 'bg-primary-200 dark:bg-primary-800'
                      : 'bg-secondary-200 dark:bg-secondary-700'
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="card p-8">
        {/* Step 1: Select Asset Type */}
        {currentStep === 'select' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center mb-8 text-secondary-900 dark:text-secondary-100">Choose Asset Type</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {assetTypes.map((asset) => (
                <button
                  key={asset.type}
                  onClick={() => handleTypeSelect(asset.type)}
                  className="text-left p-6 border-2 border-secondary-200 dark:border-secondary-700 rounded-lg hover:border-primary-300 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-200"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                      <asset.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100">
                      {asset.title}
                    </h3>
                  </div>
                  <p className="text-secondary-600 dark:text-secondary-400 mb-4">{asset.description}</p>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Examples:</p>
                    {asset.examples.map((example, index) => (
                      <p key={index} className="text-sm text-secondary-500 dark:text-secondary-400">• {example}</p>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Configure Generation */}
        {currentStep === 'configure' && selectedType && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Configure Your {assetTypes.find(a => a.type === selectedType)?.title}</h2>
              <button
                onClick={() => setCurrentStep('select')}
                className="btn-secondary px-4 py-2"
              >
                Change Type
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Prompt Input */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                    Describe what you want to generate
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Example: A medieval knight sword with glowing blue runes, fantasy style, high detail"
                    className="textarea h-32 resize-none"
                  />
                </div>

                {/* Settings Panel */}
                <div className="card p-4">
                  <h4 className="flex items-center gap-2 font-medium mb-3">
                    <Settings className="h-4 w-4" />
                    Advanced Settings
                  </h4>

                  {selectedType === AssetType.IMAGE && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-secondary-600 dark:text-secondary-400 mb-1">Size</label>
                        <select className="input">
                          <option>512x512 (Square)</option>
                          <option>1024x1024 (HD Square)</option>
                          <option>1024x512 (Landscape)</option>
                          <option>512x1024 (Portrait)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-secondary-600 dark:text-secondary-400 mb-1">Style</label>
                        <select className="input">
                          <option>Realistic</option>
                          <option>Cartoon/Stylized</option>
                          <option>Pixel Art</option>
                          <option>Fantasy</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {selectedType === AssetType.AUDIO && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-secondary-600 dark:text-secondary-400 mb-1">Duration</label>
                        <select className="input">
                          <option>3 seconds</option>
                          <option>5 seconds</option>
                          <option>10 seconds</option>
                          <option>30 seconds</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-secondary-600 dark:text-secondary-400 mb-1">Type</label>
                        <select className="input">
                          <option>Sound Effect</option>
                          <option>Background Music</option>
                          <option>Ambient Sound</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!prompt.trim()}
                  className="btn-primary w-full py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Wand2 className="h-5 w-5 mr-2" />
                  Generate Asset
                </button>
              </div>

              {/* Preview/Example Panel */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-3">Examples & Tips</h4>
                  <div className="card p-4 bg-secondary-50">
                    <h5 className="font-medium mb-2">Good prompts include:</h5>
                    <ul className="text-sm text-secondary-600 dark:text-secondary-400 space-y-1">
                      <li>• Detailed descriptions</li>
                      <li>• Art style preferences</li>
                      <li>• Color schemes</li>
                      <li>• Mood or atmosphere</li>
                    </ul>
                  </div>
                </div>

                <div className="card p-4">
                  <h5 className="font-medium mb-2">Example prompts:</h5>
                  <div className="space-y-2 text-sm">
                    <button className="text-left p-2 hover:bg-secondary-50 rounded w-full">
                      "A glowing health potion bottle, red liquid, fantasy RPG style"
                    </button>
                    <button className="text-left p-2 hover:bg-secondary-50 rounded w-full">
                      "Pixel art treasure chest, golden, 16-bit style"
                    </button>
                    <button className="text-left p-2 hover:bg-secondary-50 rounded w-full">
                      "Futuristic laser gun sound effect, sci-fi"
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Generating */}
        {currentStep === 'generate' && currentJob && (
          <div className="text-center py-12">
            <div className="flex items-center justify-center mb-6">
              <Loader2 className="h-12 w-12 text-primary-600 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold mb-4">
              {getAssetTypeEmoji(currentJob.asset_type)} Generating Your {getAssetTypeName(currentJob.asset_type)}
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-400 mb-2">
              {currentJob.message || `AI is creating your ${assetTypes.find(a => a.type === selectedType)?.title.toLowerCase()}...`}
            </p>
            <p className="text-sm text-secondary-500 dark:text-secondary-400 mb-8">
              Job ID: {currentJob.job_id}
            </p>

            {/* Progress Bar */}
            <div className="max-w-md mx-auto mb-4">
              <div className="flex justify-between text-sm text-secondary-600 dark:text-secondary-400 mb-2">
                <span>Progress</span>
                <span>{currentJob.progress}%</span>
              </div>
              <div className="bg-secondary-200 dark:bg-secondary-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${currentJob.progress}%` }}
                ></div>
              </div>
            </div>

            <p className="text-sm text-secondary-500 dark:text-secondary-400">
              Status: <span className="capitalize font-medium">{currentJob.status}</span>
            </p>
          </div>
        )}

        {/* Step 4: Result */}
        {currentStep === 'result' && currentJob && (
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-bold">
              {getAssetTypeEmoji(currentJob.asset_type)} {getAssetTypeName(currentJob.asset_type)} Generated Successfully!
            </h2>

            {/* Preview Area */}
            <div className={`card p-8 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <div className="w-64 h-64 mx-auto bg-white dark:bg-gray-700 border-2 border-dashed border-secondary-300 dark:border-secondary-600 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  {currentJob.asset_type === AssetType.IMAGE && <Image className="h-12 w-12 text-secondary-400 dark:text-secondary-500 mx-auto mb-2" />}
                  {currentJob.asset_type === AssetType.AUDIO && <Music className="h-12 w-12 text-secondary-400 dark:text-secondary-500 mx-auto mb-2" />}
                  {currentJob.asset_type === AssetType.THREE_D_MODEL && <Box className="h-12 w-12 text-secondary-400 dark:text-secondary-500 mx-auto mb-2" />}
                  <p className="text-secondary-500 dark:text-secondary-400">Generated Asset Preview</p>
                  {currentJob.result_url && (
                    <p className="text-xs text-green-600 dark:text-green-400 mt-2">Ready for download</p>
                  )}
                </div>
              </div>
            </div>

            {/* Asset Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="card p-4">
                <h4 className="font-medium mb-2">Asset Info</h4>
                <div className="text-sm text-secondary-600 dark:text-secondary-400 space-y-1">
                  <p>Type: {getAssetTypeName(currentJob.asset_type)}</p>
                  <p>Job ID: {currentJob.job_id}</p>
                  <p>Status: <span className="capitalize text-green-600">{currentJob.status}</span></p>
                  {currentJob.result_url && <p>File: {currentJob.result_url.split('/').pop()}</p>}
                </div>
              </div>
              <div className="card p-4">
                <h4 className="font-medium mb-2">Prompt Used</h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">{currentJob.prompt}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              {currentJob.result_url ? (
                <button className="btn-primary px-6 py-3">
                  <Download className="h-4 w-4 mr-2" />
                  Download {getAssetTypeName(currentJob.asset_type)}
                </button>
              ) : (
                <button className="btn-secondary px-6 py-3" disabled>
                  <Download className="h-4 w-4 mr-2" />
                  Processing...
                </button>
              )}
              <button className="btn-secondary px-6 py-3">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </button>
              <button
                onClick={resetGeneration}
                className="btn-ghost px-6 py-3"
              >
                Generate Another
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
