import { Link } from 'react-router-dom'
import { Wand2, Image, Music, Box, Zap, ArrowRight, Sparkles, Users, Clock, CheckCircle } from 'lucide-react'

export function HomePage() {
  const features = [
    {
      icon: Image,
      title: 'Image Generation',
      description: 'Create sprites, textures, and backgrounds using Stable Diffusion',
      color: 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30'
    },
    {
      icon: Music,
      title: 'Audio Generation',
      description: 'Generate sound effects and music with AudioCraft',
      color: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30'
    },
    {
      icon: Box,
      title: '3D Models',
      description: 'Create simple 3D assets with Point-E',
      color: 'text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/30'
    },
    {
      icon: Zap,
      title: 'Batch Processing',
      description: 'Generate multiple variations efficiently',
      color: 'text-orange-600 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/30'
    }
  ]

  const stats = [
    { label: 'Assets Generated', value: '1,234', icon: Image },
    { label: 'Active Users', value: '456', icon: Users },
    { label: 'Avg. Generation Time', value: '15s', icon: Clock },
    { label: 'Success Rate', value: '98%', icon: CheckCircle }
  ]

  const recentAssets = [
    { title: 'Fantasy Sword', type: 'image', time: '2 min ago' },
    { title: 'Epic Battle Music', type: 'audio', time: '5 min ago' },
    { title: 'Low-poly Tree', type: '3d', time: '8 min ago' }
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl">
            <Wand2 className="h-12 w-12 text-primary-600" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-secondary-900 dark:text-secondary-100 mb-4">
          AI Game Asset Generator
        </h1>

        <p className="text-xl text-secondary-600 dark:text-secondary-400 mb-8 max-w-2xl mx-auto">
          Create stunning game assets using cutting-edge open-source AI models.
          Generate images, audio, 3D models, and animations with simple text prompts.
        </p>

        <div className="flex gap-4 justify-center mb-8">
          <Link
            to="/generate"
            className="btn-primary px-8 py-4 text-lg hover:scale-105 transition-transform"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            Start Generating
            <ArrowRight className="h-5 w-5 ml-2" />
          </Link>

          <Link
            to="/assets"
            className="btn-secondary px-8 py-4 text-lg"
          >
            View Gallery
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-2">
                <stat.icon className="h-6 w-6 text-primary-600" />
              </div>
              <div className="text-2xl font-bold text-secondary-900 dark:text-secondary-100">{stat.value}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div>
        <h2 className="text-2xl font-bold text-center mb-8 text-secondary-900 dark:text-secondary-100">Powerful AI-Driven Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="card p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${feature.color} flex-shrink-0`}>
                  <feature.icon className="h-6 w-6" />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400 mb-3">
                    {feature.description}
                  </p>
                  <Link
                    to="/generate"
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium inline-flex items-center"
                  >
                    Try it now <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity & Quick Start */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentAssets.map((asset, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    asset.type === 'image' ? 'bg-blue-100 dark:bg-blue-900/30' :
                    asset.type === 'audio' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-purple-100 dark:bg-purple-900/30'
                  }`}>
                    {asset.type === 'image' && <Image className="h-4 w-4 text-blue-600 dark:text-blue-400" />}
                    {asset.type === 'audio' && <Music className="h-4 w-4 text-green-600 dark:text-green-400" />}
                    {asset.type === '3d' && <Box className="h-4 w-4 text-purple-600 dark:text-purple-400" />}
                  </div>
                  <div>
                    <p className="font-medium text-secondary-900 dark:text-secondary-100">{asset.title}</p>
                    <p className="text-sm text-secondary-500 dark:text-secondary-400">{asset.time}</p>
                  </div>
                </div>
                <button className="text-secondary-400 dark:text-secondary-500 hover:text-secondary-600 dark:hover:text-secondary-300">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <Link
            to="/assets"
            className="block text-center text-primary-600 hover:text-primary-700 font-medium mt-4 pt-4 border-t border-secondary-100 dark:border-secondary-700"
          >
            View all assets
          </Link>
        </div>

        {/* Quick Start Guide */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100 mb-4">
            Quick Start Guide
          </h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary-600 font-bold text-sm">1</span>
              </div>
              <div>
                <h4 className="font-medium text-secondary-900 dark:text-secondary-100">Choose Asset Type</h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Select from images, audio, 3D models, or animations
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary-600 font-bold text-sm">2</span>
              </div>
              <div>
                <h4 className="font-medium text-secondary-900 dark:text-secondary-100">Write Your Prompt</h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Describe what you want to generate in natural language
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary-600 font-bold text-sm">3</span>
              </div>
              <div>
                <h4 className="font-medium text-secondary-900 dark:text-secondary-100">Generate & Download</h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Watch AI create your asset and download when ready
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/generate"
            className="btn-primary w-full mt-6"
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* Call to Action */}
      <div className="card p-8 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/30 border-primary-200 dark:border-primary-700">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-secondary-900 dark:text-secondary-100 mb-4">
            Ready to Create Amazing Game Assets?
          </h3>
          <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-6">
            Join thousands of game developers using AI to accelerate their creative workflow.
          </p>
          <Link
            to="/generate"
            className="btn-primary px-8 py-4 text-lg"
          >
            <Wand2 className="h-5 w-5 mr-2" />
            Start Creating Now
          </Link>
        </div>
      </div>
    </div>
  )
}
