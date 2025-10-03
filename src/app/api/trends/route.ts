import { NextResponse } from 'next/server';
import { fetchYouTubeTrends, fetchGoogleTrends } from '@/lib/trends/trend-scraper';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const platform = searchParams.get('platform') || 'youtube';
  
  try {
    let trends;
    
    if (platform === 'youtube') {
      trends = await fetchYouTubeTrends();
    } else if (platform === 'google') {
      trends = await fetchGoogleTrends();
    } else {
      trends = await fetchYouTubeTrends();
    }
    
    return NextResponse.json({ 
      success: true,
      trends,
      platform 
    });
  } catch (error) {
    console.error('Trends API error:', error);
    return NextResponse.json({ 
      success: false,
      error: 'Failed to fetch trends' 
    }, { status: 500 });
  }
}