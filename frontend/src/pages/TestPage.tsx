import { useState } from 'react';
import { generationApi } from '../lib/api';
import { AssetType } from '../types/api';
import { useTheme } from '../contexts/ThemeContext';
import { toast } from 'react-hot-toast';

interface Job {
  job_id: string;
  status: string;
  progress: number;
  message?: string;
  result_url?: string;
}

export default function TestPage() {
  const { theme } = useTheme();
  const [prompt, setPrompt] = useState('');
  const [selectedAssetType, setSelectedAssetType] = useState<AssetType>(AssetType.IMAGE);
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [pollingJobs, setPollingJobs] = useState<Set<string>>(new Set());

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setLoading(true);
    try {
      let response;

      switch (selectedAssetType) {
        case AssetType.IMAGE:
          response = await generationApi.generateImage({
            prompt: prompt.trim(),
            type: AssetType.IMAGE
          });
          toast.success('Image generation started!');
          break;
        case AssetType.AUDIO:
          response = await generationApi.generateAudio({
            prompt: prompt.trim(),
            type: AssetType.AUDIO
          });
          toast.success('Audio generation started!');
          break;
        case AssetType.THREE_D_MODEL:
          response = await generationApi.generate3DModel({
            prompt: prompt.trim(),
            type: AssetType.THREE_D_MODEL
          });
          toast.success('3D model generation started!');
          break;
        default:
          throw new Error('Unsupported asset type');
      }

      const newJob: Job = {
        job_id: response.data.job_id,
        status: response.data.status,
        progress: 0,
        message: response.data.message
      };

      setJobs(prev => [newJob, ...prev]);

      // Start polling for this job
      startPolling(response.data.job_id);

    } catch (error: any) {
      console.error('Failed to start generation:', error);
      toast.error(error.response?.data?.detail || 'Failed to start generation');
    } finally {
      setLoading(false);
    }
  };

  const startPolling = (jobId: string) => {
    if (pollingJobs.has(jobId)) return;

    setPollingJobs(prev => new Set([...prev, jobId]));

    const pollJob = async () => {
      try {
        const statusResponse = await generationApi.getJobStatus(jobId);
        const status = statusResponse.data;

        setJobs(prev => prev.map(job =>
          job.job_id === jobId ? {
            ...job,
            status: status.status,
            progress: status.progress,
            message: status.message,
            result_url: status.result_url
          } : job
        ));

        if (status.status === 'completed' || status.status === 'failed') {
          setPollingJobs(prev => {
            const newSet = new Set(prev);
            newSet.delete(jobId);
            return newSet;
          });

          if (status.status === 'completed') {
            toast.success('Image generation completed!');
          } else {
            toast.error('Image generation failed');
          }

          return;
        }

        // Continue polling if still processing
        setTimeout(pollJob, 2000);

      } catch (error) {
        console.error('Failed to check job status:', error);
        setPollingJobs(prev => {
          const newSet = new Set(prev);
          newSet.delete(jobId);
          return newSet;
        });
      }
    };

    // Start polling after a short delay
    setTimeout(pollJob, 1000);
  };

  const getAssetTypeEmoji = (message: string) => {
    if (message?.includes('Image') || message?.includes('image')) return '🖼️';
    if (message?.includes('Audio') || message?.includes('audio')) return '🎵';
    if (message?.includes('3D') || message?.includes('model')) return '🎲';
    return '⚡';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'failed': return 'text-red-400';
      case 'processing': return 'text-yellow-400';
      default: return theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    }
  };

  const getProgressBarColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'failed': return 'bg-red-500';
      case 'processing': return 'bg-yellow-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} py-8`}>
      <div className="max-w-4xl px-4 mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold">
            <span className="text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
              API Integration Test
            </span>
          </h1>
          <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Test the frontend-backend connection
          </p>
        </div>

        {/* Generation Form */}
        <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} rounded-xl p-6 mb-8`}>
          <h2 className="mb-4 text-xl font-semibold">Generate Test Image</h2>

          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-medium">
                Prompt
              </label>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your image prompt..."
                className={`w-full px-4 py-2 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                disabled={loading}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                loading || !prompt.trim()
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transform hover:scale-[1.02]'
              } text-white`}
            >
              {loading ? `Starting ${selectedAssetType} Generation...` : `Generate ${selectedAssetType}`}
            </button>
          </div>
        </div>

        {/* Jobs List */}
        {jobs.length > 0 && (
          <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} rounded-xl p-6`}>
            <h2 className="mb-4 text-xl font-semibold">Generation Jobs</h2>

            <div className="space-y-4">
              {jobs.map((job) => (
                <div
                  key={job.job_id}
                  className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-white'} rounded-lg p-4 border ${
                    theme === 'dark' ? 'border-gray-600' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                        {job.status.toUpperCase()}
                      </span>
                      <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                        Job ID: {job.job_id}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{job.progress}%</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className={`w-full ${theme === 'dark' ? 'bg-gray-600' : 'bg-gray-200'} rounded-full h-2 mb-2`}>
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor(job.status)}`}
                      style={{ width: `${job.progress}%` }}
                    />
                  </div>

                  {job.message && (
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      {getAssetTypeEmoji(job.message)} {job.message}
                    </p>
                  )}

                  {job.result_url && (
                    <div className="mt-2">
                      <span className="text-sm text-green-400">✓ Result available at: {job.result_url}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
