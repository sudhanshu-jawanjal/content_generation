import axios from 'axios';

export interface Trend {
  id: string;
  title: string;
  description: string;
  views?: string;
  engagement?: string;
  thumbnail?: string;
  category?: string;
}

export async function fetchYouTubeTrends(): Promise<Trend[]> {
  try {
    const response = await axios.get(
      'https://www.googleapis.com/youtube/v3/videos',
      {
        params: {
          part: 'snippet,statistics',
          chart: 'mostPopular',
          regionCode: 'US',
          maxResults: 20,
          key: process.env.YOUTUBE_API_KEY
        }
      }
    );
    
    return response.data.items.map((item: any) => ({
      id: item.id,
      title: item.snippet.title,
      description: item.snippet.description,
      views: formatNumber(item.statistics.viewCount),
      engagement: formatNumber(item.statistics.likeCount),
      thumbnail: item.snippet.thumbnails.medium.url,
      category: item.snippet.categoryId
    }));
  } catch (error) {
    console.error('YouTube trends error:', error);
    return getMockTrends();
  }
}

export async function fetchGoogleTrends(): Promise<Trend[]> {
  // Mock implementation - integrate with Google Trends API or scraping
  return getMockTrends();
}

function formatNumber(num: string): string {
  const n = parseInt(num);
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

function getMockTrends(): Trend[] {
  return [
    {
      id: '1',
      title: 'AI Revolution in 2025',
      description: 'How artificial intelligence is changing everything',
      views: '2.5M',
      engagement: '150K',
      category: 'Technology'
    },
    {
      id: '2',
      title: 'Productivity Hacks for Developers',
      description: 'Top 10 tools every developer should use',
      views: '1.8M',
      engagement: '95K',
      category: 'Education'
    },
    {
      id: '3',
      title: 'Future of Remote Work',
      description: 'What companies are getting wrong about remote work',
      views: '3.2M',
      engagement: '200K',
      category: 'Business'
    },
    {
      id: '4',
      title: 'Sustainable Living Tips',
      description: 'Easy ways to reduce your carbon footprint',
      views: '890K',
      engagement: '45K',
      category: 'Lifestyle'
    },
    {
      id: '5',
      title: 'Crypto Market Update',
      description: 'Bitcoin and Ethereum analysis for October',
      views: '1.5M',
      engagement: '80K',
      category: 'Finance'
    }
  ];
}