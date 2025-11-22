import { useState } from 'react'
import { Settings, User, Shield, Bell, Palette, Database, Download, Trash2, Save } from 'lucide-react'

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    general: {
      username: 'GameDev User',
      email: 'gamedev@example.com',
      defaultAssetFormat: 'png',
      autoSave: true,
      notifications: true
    },
    ai: {
      imageModel: 'stable-diffusion-xl',
      audioModel: 'musicgen',
      modelProvider: 'huggingface',
      maxGenerationTime: 60,
      defaultImageSize: '512x512',
      defaultAudioDuration: 30
    },
    storage: {
      maxStorage: 1024, // MB
      autoCleanup: true,
      retentionDays: 30,
      compressionLevel: 'medium'
    },
    privacy: {
      shareUsageData: false,
      publicProfile: false,
      allowIndexing: false
    }
  })

  const tabs = [
    { id: 'general', name: 'General', icon: Settings },
    { id: 'ai', name: 'AI Models', icon: Palette },
    { id: 'storage', name: 'Storage', icon: Database },
    { id: 'privacy', name: 'Privacy', icon: Shield },
  ]

  const handleSave = () => {
    // TODO: Implement settings save
    console.log('Saving settings:', settings)
  }

  const handleExportData = () => {
    // TODO: Implement data export
    console.log('Exporting user data')
  }

  const handleClearCache = () => {
    // TODO: Implement cache clearing
    console.log('Clearing cache')
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100">Settings</h1>
          <p className="text-lg text-secondary-600 dark:text-secondary-400">
            Customize your AI Asset Generator experience
          </p>
        </div>
        <button
          onClick={handleSave}
          className="btn-primary px-6 py-2"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-50 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 border-l-4 border-primary-600'
                    : 'text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-700 hover:text-secondary-900 dark:hover:text-secondary-100'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="card p-6">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100">General Settings</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={settings.general.username}
                      onChange={(e) => setSettings({
                        ...settings,
                        general: { ...settings.general, username: e.target.value }
                      })}
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={settings.general.email}
                      onChange={(e) => setSettings({
                        ...settings,
                        general: { ...settings.general, email: e.target.value }
                      })}
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Default Asset Format
                    </label>
                    <select
                      value={settings.general.defaultAssetFormat}
                      onChange={(e) => setSettings({
                        ...settings,
                        general: { ...settings.general, defaultAssetFormat: e.target.value }
                      })}
                      className="input"
                    >
                      <option value="png">PNG</option>
                      <option value="jpg">JPG</option>
                      <option value="webp">WebP</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-secondary-100">Auto-save Generated Assets</h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">Automatically save assets to your library</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.general.autoSave}
                        onChange={(e) => setSettings({
                          ...settings,
                          general: { ...settings.general, autoSave: e.target.checked }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-secondary-200 dark:bg-secondary-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-secondary-100">Enable Notifications</h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">Get notified when assets finish generating</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.general.notifications}
                        onChange={(e) => setSettings({
                          ...settings,
                          general: { ...settings.general, notifications: e.target.checked }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-secondary-200 dark:bg-secondary-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100">AI Model Settings</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Image Generation Model
                    </label>
                    <select
                      value={settings.ai.imageModel}
                      onChange={(e) => setSettings({
                        ...settings,
                        ai: { ...settings.ai, imageModel: e.target.value }
                      })}
                      className="input"
                    >
                      <option value="stable-diffusion-xl">Stable Diffusion XL</option>
                      <option value="stable-diffusion-v1.5">Stable Diffusion v1.5</option>
                      <option value="dalle-mini">DALLE Mini</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Audio Generation Model
                    </label>
                    <select
                      value={settings.ai.audioModel}
                      onChange={(e) => setSettings({
                        ...settings,
                        ai: { ...settings.ai, audioModel: e.target.value }
                      })}
                      className="input"
                    >
                      <option value="musicgen">MusicGen</option>
                      <option value="audiocraft">AudioCraft</option>
                      <option value="jukebox">Jukebox</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Default Image Size
                    </label>
                    <select
                      value={settings.ai.defaultImageSize}
                      onChange={(e) => setSettings({
                        ...settings,
                        ai: { ...settings.ai, defaultImageSize: e.target.value }
                      })}
                      className="input"
                    >
                      <option value="256x256">256 × 256</option>
                      <option value="512x512">512 × 512</option>
                      <option value="768x768">768 × 768</option>
                      <option value="1024x1024">1024 × 1024</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Max Generation Time (seconds)
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="300"
                      value={settings.ai.maxGenerationTime}
                      onChange={(e) => setSettings({
                        ...settings,
                        ai: { ...settings.ai, maxGenerationTime: parseInt(e.target.value) }
                      })}
                      className="input"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'storage' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100">Storage Settings</h2>

                <div className="bg-secondary-50 dark:bg-secondary-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Storage Used</span>
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">250 MB / 1 GB</span>
                  </div>
                  <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Asset Retention (days)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="365"
                      value={settings.storage.retentionDays}
                      onChange={(e) => setSettings({
                        ...settings,
                        storage: { ...settings.storage, retentionDays: parseInt(e.target.value) }
                      })}
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      Compression Level
                    </label>
                    <select
                      value={settings.storage.compressionLevel}
                      onChange={(e) => setSettings({
                        ...settings,
                        storage: { ...settings.storage, compressionLevel: e.target.value }
                      })}
                      className="input"
                    >
                      <option value="low">Low (Better Quality)</option>
                      <option value="medium">Medium</option>
                      <option value="high">High (Smaller Files)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-secondary-100">Auto Cleanup</h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">Automatically delete old assets to free up space</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.storage.autoCleanup}
                        onChange={(e) => setSettings({
                          ...settings,
                          storage: { ...settings.storage, autoCleanup: e.target.checked }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-secondary-200 dark:bg-secondary-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>

                <div className="border-t border-secondary-200 dark:border-secondary-700 pt-6">
                  <h3 className="font-medium text-secondary-900 dark:text-secondary-100 mb-4">Storage Actions</h3>
                  <div className="flex gap-4">
                    <button
                      onClick={handleExportData}
                      className="btn-secondary px-4 py-2"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </button>
                    <button
                      onClick={handleClearCache}
                      className="btn-secondary px-4 py-2"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Clear Cache
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100">Privacy Settings</h2>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-secondary-100">Share Usage Data</h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">Help improve our services by sharing anonymous usage data</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.privacy.shareUsageData}
                        onChange={(e) => setSettings({
                          ...settings,
                          privacy: { ...settings.privacy, shareUsageData: e.target.checked }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-secondary-200 dark:bg-secondary-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-secondary-100">Public Profile</h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">Make your profile and generated assets visible to other users</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.privacy.publicProfile}
                        onChange={(e) => setSettings({
                          ...settings,
                          privacy: { ...settings.privacy, publicProfile: e.target.checked }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-secondary-200 dark:bg-secondary-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-secondary-100">Allow Search Indexing</h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">Let search engines index your public content</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.privacy.allowIndexing}
                        onChange={(e) => setSettings({
                          ...settings,
                          privacy: { ...settings.privacy, allowIndexing: e.target.checked }
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-secondary-200 dark:bg-secondary-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Shield className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                        Privacy Notice
                      </h3>
                      <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                        <p>
                          We take your privacy seriously. All AI processing is done locally or through secure APIs.
                          Your prompts and generated assets are never shared without your explicit consent.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
