import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { assetsApi, generationApi } from '@/lib/api'
import { GenerationRequest, AssetType } from '@/types/api'
import toast from 'react-hot-toast'

// Assets hooks
export const useAssets = (params?: { skip?: number; limit?: number; asset_type?: AssetType }) => {
  return useQuery({
    queryKey: ['assets', params],
    queryFn: () => assetsApi.getAssets(params).then(res => res.data),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const useAsset = (id: string) => {
  return useQuery({
    queryKey: ['assets', id],
    queryFn: () => assetsApi.getAsset(id).then(res => res.data),
    enabled: !!id,
  })
}

export const useDeleteAsset = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => assetsApi.deleteAsset(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      toast.success('Asset deleted successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete asset')
    },
  })
}

// Generation hooks
export const useGenerateAsset = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (request: GenerationRequest) => {
      const { type } = request

      switch (type) {
        case AssetType.IMAGE:
          return generationApi.generateImage(request).then(res => res.data)
        case AssetType.AUDIO:
          return generationApi.generateAudio(request).then(res => res.data)
        case AssetType.THREE_D_MODEL:
          return generationApi.generate3DModel(request).then(res => res.data)
        default:
          throw new Error(`Unsupported asset type: ${type}`)
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      toast.success('Generation started successfully!')
      return data
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to start generation')
    },
  })
}

export const useJobStatus = (jobId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['job-status', jobId],
    queryFn: () => generationApi.getJobStatus(jobId).then(res => res.data),
    enabled: enabled && !!jobId,
    refetchInterval: (query) => {
      // Stop refetching if job is completed or failed
      if (query.state.data?.status === 'completed' || query.state.data?.status === 'failed') {
        return false
      }
      return 2000 // Refetch every 2 seconds
    },
  })
}
