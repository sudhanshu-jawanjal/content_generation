'use client';

import { useState, useEffect } from 'react';
import { FiFileText, FiZap, FiClock } from 'react-icons/fi';

interface Props {
  trend: any;
  onScriptGenerated: (script: string) => void;
}

export default function ScriptGenerator({ trend, onScriptGenerated }: Props) {
  const [script, setScript] = useState('');
  const [loading, setLoading] = useState(false);
  const [tone, setTone] = useState('professional');
  const [duration, setDuration] = useState(30);
  const [platform, setPlatform] = useState('youtube');

  const generateScript = async () => {
    if (!trend) {
      alert('Please select a trend first!');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: trend.title,
          tone,
          duration,
          platform
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setScript(data.script);
        onScriptGenerated(data.script);
      }
    } catch (error) {
      console.error('Error generating script:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-[600px] flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <FiFileText className="text-blue-600 text-2xl" />
        <h2 className="text-2xl font-bold text-gray-800">Step 2: Generate Script</h2>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tone
          </label>
          <select 
            value={tone} 
            onChange={(e) => setTone(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="professional">Professional</option>
            <option value="casual">Casual</option>
            <option value="humorous">Humorous</option>
            <option value="educational">Educational</option>
            <option value="motivational">Motivational</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <FiClock className="inline mr-1" />
              Duration (seconds)
            </label>
            <input 
              type="number" 
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              min="15"
              max="300"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Platform
            </label>
            <select 
              value={platform} 
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="youtube">YouTube</option>
              <option value="tiktok">TikTok</option>
              <option value="instagram">Instagram</option>
            </select>
          </div>
        </div>

        <button 
          onClick={generateScript}
          disabled={loading || !trend}
          className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <FiZap className={loading ? 'animate-pulse' : ''} />
          {loading ? 'Generating Script...' : 'Generate AI Script'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {!trend && (
          <div className="text-center text-gray-500 mt-10">
            <FiFileText className="mx-auto text-4xl mb-2 opacity-30" />
            <p>Select a trend to generate a script</p>
          </div>
        )}

        {trend && !script && !loading && (
          <div className="text-center text-gray-500 mt-10">
            <p className="mb-2">Ready to generate script for:</p>
            <p className="font-semibold text-gray-700">{trend.title}</p>
          </div>
        )}

        {script && (
          <div className="bg-gray-50 rounded-lg p-4">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono">
              {script}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}