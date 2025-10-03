'use client';

import { useState } from 'react';
import { FiTrendingUp, FiRefreshCw, FiEye } from 'react-icons/fi';

interface Trend {
  id: string;
  title: string;
  description: string;
  views?: string;
  engagement?: string;
  category?: string;
}

interface Props {
  onSelectTrend: (trend: Trend) => void;
}

export default function TrendFetcher({ onSelectTrend }: Props) {
  const [trends, setTrends] = useState<Trend[]>([]);
  const [loading, setLoading] = useState(false);
  const [platform, setPlatform] = useState('youtube');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const fetchTrends = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/trends?platform=${platform}`);
      const data = await response.json();
      
      if (data.success) {
        setTrends(data.trends);
      }
    } catch (error) {
      console.error('Error fetching trends:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTrend = (trend: Trend) => {
    setSelectedId(trend.id);
    onSelectTrend(trend);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-[600px] flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <FiTrendingUp className="text-purple-600 text-2xl" />
        <h2 className="text-2xl font-bold text-gray-800">Step 1: Fetch Trends</h2>
      </div>

      <div className="flex gap-3 mb-4">
        <select 
          value={platform} 
          onChange={(e) => setPlatform(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          <option value="youtube">YouTube Trends</option>
          <option value="google">Google Trends</option>
          <option value="twitter">Twitter/X Trends</option>
        </select>
        
        <button 
          onClick={fetchTrends}
          disabled={loading}
          className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
        >
          <FiRefreshCw className={loading ? 'animate-spin' : ''} />
          {loading ? 'Fetching...' : 'Fetch'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        {trends.length === 0 && !loading && (
          <div className="text-center text-gray-500 mt-10">
            <FiTrendingUp className="mx-auto text-4xl mb-2 opacity-30" />
            <p>Click "Fetch" to load trending topics</p>
          </div>
        )}

        {trends.map((trend) => (
          <div 
            key={trend.id}
            onClick={() => handleSelectTrend(trend)}
            className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
              selectedId === trend.id 
                ? 'border-purple-500 bg-purple-50' 
                : 'border-gray-200 hover:border-purple-300'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-800 flex-1 pr-2">
                {trend.title}
              </h3>
              {trend.category && (
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {trend.category}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 line-clamp-2 mb-2">
              {trend.description}
            </p>
            <div className="flex gap-4 text-sm text-gray-500">
              {trend.views && (
                <span className="flex items-center gap-1">
                  <FiEye /> {trend.views}
                </span>
              )}
              {trend.engagement && (
                <span>❤️ {trend.engagement}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}