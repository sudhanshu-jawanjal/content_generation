'use client';

import { useState } from 'react';
import { FiVideo, FiPlay, FiPause } from 'react-icons/fi';

interface Props {
  script: string;
  onVideoGenerated: (videoData: any) => void;
}

export default function VideoPreview({ script, onVideoGenerated }: Props) {
  const [loading, setLoading] = useState(false);
  const [videoData, setVideoData] = useState<any>(null);
  const [style, setStyle] = useState('modern');
  const [isPlaying, setIsPlaying] = useState(false);

  const generateVideo = async () => {
    if (!script) {
      alert('Please generate a script first!');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          script,
          style,
          music: true
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setVideoData(data.video);
        onVideoGenerated(data.video);
      }
    } catch (error) {
      console.error('Error generating video:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-[600px] flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <FiVideo className="text-green-600 text-2xl" />
        <h2 className="text-2xl font-bold text-gray-800">Step 3: Generate Video</h2>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Video Style
          </label>
          <select 
            value={style} 
            onChange={(e) => setStyle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
          >
            <option value="modern">Modern</option>
            <option value="minimal">Minimal</option>
            <option value="vibrant">Vibrant</option>
            <option value="professional">Professional</option>
          </select>
        </div>

        <button 
          onClick={generateVideo}
          disabled={loading || !script}
          className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <FiVideo className={loading ? 'animate-pulse' : ''} />
          {loading ? 'Generating Video...' : 'Generate Video'}
        </button>
      </div>

      <div className="flex-1 bg-gray-900 rounded-lg overflow-hidden flex items-center justify-center relative">
        {!script && (
          <div className="text-center text-gray-400">
            <FiVideo className="mx-auto text-4xl mb-2 opacity-30" />
            <p>Generate a script to create video</p>
          </div>
        )}

        {script && !videoData && !loading && (
          <div className="text-center text-gray-400">
            <FiPlay className="mx-auto text-4xl mb-2" />
            <p>Ready to generate video</p>
          </div>
        )}

        {loading && (
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
            <p>Creating your video...</p>
          </div>
        )}

        {videoData && (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900 to-blue-900 relative">
            <div className="text-white text-center">
              <FiPlay className="mx-auto text-6xl mb-4" />
              <p className="text-xl font-semibold">Video Generated!</p>
              <p className="text-sm opacity-75 mt-2">{videoData.resolution} • {videoData.duration}s</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}