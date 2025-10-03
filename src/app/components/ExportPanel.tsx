'use client';

import { useState } from 'react';
import { FiDownload, FiCheck } from 'react-icons/fi';

interface Props {
  videoData: any;
  script: string;
}

export default function ExportPanel({ videoData, script }: Props) {
  const [format, setFormat] = useState('mp4');
  const [quality, setQuality] = useState('1080p');
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);

  const handleExport = async () => {
    if (!videoData) {
      alert('Please generate a video first!');
      return;
    }

    setExporting(true);
    setExported(false);

    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format,
          quality,
          videoData
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setExported(true);
        // Simulate download
        setTimeout(() => {
          alert(`Video exported successfully!\nFormat: ${format}\nQuality: ${quality}`);
        }, 500);
      }
    } catch (error) {
      console.error('Error exporting:', error);
    } finally {
      setExporting(false);
    }
  };

  const downloadScript = () => {
    const blob = new Blob([script], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'script.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-[600px] flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <FiDownload className="text-orange-600 text-2xl" />
        <h2 className="text-2xl font-bold text-gray-800">Step 4: Export Content</h2>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Export Format
          </label>
          <select 
            value={format} 
            onChange={(e) => setFormat(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
          >
            <option value="mp4">MP4 (Universal)</option>
            <option value="mov">MOV (High Quality)</option>
            <option value="webm">WebM (Web Optimized)</option>
            <option value="gif">GIF (Animation)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Quality
          </label>
          <select 
            value={quality} 
            onChange={(e) => setQuality(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
          >
            <option value="4k">4K (3840x2160)</option>
            <option value="1080p">1080p (1920x1080)</option>
            <option value="720p">720p (1280x720)</option>
            <option value="480p">480p (854x480)</option>
          </select>
        </div>

        <button 
          onClick={handleExport}
          disabled={exporting || !videoData}
          className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {exported ? (
            <>
              <FiCheck />
              Exported Successfully!
            </>
          ) : (
            <>
              <FiDownload className={exporting ? 'animate-bounce' : ''} />
              {exporting ? 'Exporting...' : 'Export Video'}
            </>
          )}
        </button>
      </div>

      <div className="flex-1 bg-gray-50 rounded-lg p-4 overflow-y-auto">
        <h3 className="font-semibold text-gray-800 mb-3">Export Details</h3>
        
        {!videoData ? (
          <div className="text-center text-gray-500 py-10">
            <FiDownload className="mx-auto text-4xl mb-2 opacity-30" />
            <p>Generate a video to see export options</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="bg-white p-3 rounded border border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Video Resolution</p>
              <p className="font-medium">{quality}</p>
            </div>

            <div className="bg-white p-3 rounded border border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Format</p>
              <p className="font-medium">{format.toUpperCase()}</p>
            </div>

            <div className="bg-white p-3 rounded border border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Estimated Size</p>
              <p className="font-medium">
                {quality === '4k' ? '~150 MB' : quality === '1080p' ? '~50 MB' : '~25 MB'}
              </p>
            </div>

            {script && (
              <button 
                onClick={downloadScript}
                className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Download Script
              </button>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
              <p className="text-xs text-blue-800">
                💡 <strong>Pro Tip:</strong> MP4 format at 1080p offers the best balance between quality and file size for social media uploads.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}