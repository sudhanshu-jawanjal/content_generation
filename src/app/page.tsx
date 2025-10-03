'use client';
import { useState } from 'react';

import TrendFetcher from './components/TrendFetcher';
import ScriptGenerator from './components/ScriptGenerator';
import VideoPreview from './components/VideoPreview';
import ExportPanel from './components/ExportPanel';

export default function Home() {
  const [selectedTrend, setSelectedTrend] = useState(null);
  const [script, setScript] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">AI Content Generator</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TrendFetcher onSelectTrend={setSelectedTrend} />
        
        <ScriptGenerator 
          trend={selectedTrend} 
          onScriptGenerated={setScript} 
        />
        <VideoPreview 
          script={script} 
          onVideoGenerated={setVideoUrl} 
        />
        <ExportPanel videoUrl={videoUrl} script={script} />
      </div>
    </div>
  );
}