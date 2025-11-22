import { useState } from 'react'
import { Search, Filter, Grid, List, Download, Eye, Trash2, Tag, Calendar } from 'lucide-react'
import { AssetType } from '@/types/api'
import { cn } from '@/lib/utils'

type ViewMode = 'grid' | 'list'
type FilterType = 'all' | AssetType

// Mock data for development
const mockAssets = [
  {
    id: '1',
    title: 'Fantasy Sword',
    type: AssetType.IMAGE,
    prompt: 'A medieval knight sword with glowing blue runes, fantasy style',
    thumbnail: '/api/placeholder/300/300',
    created_at: '2024-11-22T10:30:00Z',
    tags: ['weapon', 'fantasy', 'medieval'],
    size: '512x512',
    format: 'PNG'
  },
  {
    id: '2',
    title: 'Epic Battle Music',
    type: AssetType.AUDIO,
    prompt: 'Epic orchestral battle music, dramatic, heroic',
    duration: 45,
    created_at: '2024-11-22T09:15:00Z',
    tags: ['music', 'battle', 'orchestral'],
    format: 'MP3'
  },
  {
    id: '3',
    title: 'Low-poly Tree',
    type: AssetType.THREE_D_MODEL,
    prompt: 'Simple low-poly tree model, cartoon style',
    thumbnail: '/api/placeholder/300/300',
    created_at: '2024-11-21T16:45:00Z',
    tags: ['nature', 'low-poly', 'environment'],
    format: 'GLB'
  }
]

const assetTypeColors = {
  [AssetType.IMAGE]: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  [AssetType.AUDIO]: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  [AssetType.THREE_D_MODEL]: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
  [AssetType.ANIMATION]: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
  [AssetType.TEXTURE]: 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300'
}

export function AssetsPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [filterType, setFilterType] = useState<FilterType>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredAssets = mockAssets.filter(asset => {
    const matchesFilter = filterType === 'all' || asset.type === filterType
    const matchesSearch = asset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100">Asset Gallery</h1>
          <p className="text-lg text-secondary-600 dark:text-secondary-400">
            Browse and manage your generated game assets
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-secondary-500 dark:text-secondary-400">Total Assets</p>
          <p className="text-2xl font-bold text-primary-600">{mockAssets.length}</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400 dark:text-secondary-500" />
            <input
              type="text"
              placeholder="Search assets, prompts, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-secondary-100 rounded-lg p-1">
              <button
                onClick={() => setFilterType('all')}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
                  filterType === 'all'
                    ? 'bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100 shadow-sm'
                    : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-secondary-100'
                )}
              >
                All
              </button>
              {Object.values(AssetType).map(type => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={cn(
                    'px-3 py-1.5 text-sm font-medium rounded-md transition-colors capitalize',
                    filterType === type
                      ? 'bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100 shadow-sm'
                      : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-secondary-100'
                  )}
                >
                  {type === AssetType.THREE_D_MODEL ? '3D' : type}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-secondary-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100 shadow-sm'
                    : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-secondary-100'
                )}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  viewMode === 'list'
                    ? 'bg-white dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100 shadow-sm'
                    : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-secondary-100'
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Assets Grid/List */}
      <div className={cn(
        'grid gap-6',
        viewMode === 'grid'
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          : 'grid-cols-1'
      )}>
        {filteredAssets.map(asset => (
          <div key={asset.id} className="card overflow-hidden">
            {viewMode === 'grid' ? (
              // Grid View
              <div>
                {/* Preview */}
                <div className="aspect-square bg-secondary-100 relative">
                  {asset.type === AssetType.IMAGE || asset.type === AssetType.THREE_D_MODEL ? (
                    <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-2">
                          <Eye className="h-8 w-8 text-primary-600" />
                        </div>
                        <p className="text-sm text-primary-700">Preview</p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-2">
                          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                          </div>
                        </div>
                        <p className="text-sm text-green-700">{asset.duration}s</p>
                      </div>
                    </div>
                  )}

                  {/* Type Badge */}
                  <div className={cn(
                    'absolute top-3 right-3 px-2 py-1 rounded-md text-xs font-medium',
                    assetTypeColors[asset.type]
                  )}>
                    {asset.type === AssetType.THREE_D_MODEL ? '3D' : asset.type}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-secondary-900 dark:text-secondary-100 mb-2">{asset.title}</h3>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-3 line-clamp-2">{asset.prompt}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {asset.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded text-xs"
                      >
                        <Tag className="h-3 w-3" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-secondary-100">
                    <span className="text-xs text-secondary-500 dark:text-secondary-400 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(asset.created_at)}
                    </span>

                    <div className="flex items-center gap-1">
                      <button className="p-2 hover:bg-secondary-100 rounded-md transition-colors">
                        <Eye className="h-4 w-4 text-secondary-600" />
                      </button>
                      <button className="p-2 hover:bg-secondary-100 rounded-md transition-colors">
                        <Download className="h-4 w-4 text-secondary-600" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-md transition-colors">
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // List View
              <div className="p-4 flex items-center gap-4">
                {/* Thumbnail */}
                <div className="w-16 h-16 bg-secondary-100 rounded-lg flex-shrink-0 flex items-center justify-center">
                  {asset.type === AssetType.AUDIO ? (
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                    </div>
                  ) : (
                    <Eye className="h-6 w-6 text-secondary-400" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-secondary-900 dark:text-secondary-100 truncate">{asset.title}</h3>
                        <span className={cn(
                          'px-2 py-1 rounded text-xs font-medium flex-shrink-0',
                          assetTypeColors[asset.type]
                        )}>
                          {asset.type === AssetType.THREE_D_MODEL ? '3D' : asset.type}
                        </span>
                      </div>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400 truncate mb-2">{asset.prompt}</p>
                      <div className="flex items-center gap-4 text-xs text-secondary-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(asset.created_at)}
                        </span>
                        <span>{asset.format}</span>
                        {asset.size && <span>{asset.size}</span>}
                        {asset.duration && <span>{asset.duration}s</span>}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button className="p-2 hover:bg-secondary-100 rounded-md transition-colors">
                        <Eye className="h-4 w-4 text-secondary-600" />
                      </button>
                      <button className="p-2 hover:bg-secondary-100 rounded-md transition-colors">
                        <Download className="h-4 w-4 text-secondary-600" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-md transition-colors">
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAssets.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="h-12 w-12 text-secondary-400" />
          </div>
          <h3 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100 mb-2">No assets found</h3>
          <p className="text-secondary-600 dark:text-secondary-400 mb-6">
            {searchQuery || filterType !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Start by generating your first asset!'}
          </p>
          <button className="btn-primary px-6 py-3">
            Generate Your First Asset
          </button>
        </div>
      )}
    </div>
  )
}
