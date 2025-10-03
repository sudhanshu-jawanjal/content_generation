import { NextResponse } from 'next/server';
import { generateScript, improveScript } from '@/lib/ai/anthropic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { topic, tone, duration, platform, action, script, feedback } = body;
    
    let result;
    
    if (action === 'improve') {
      result = await improveScript(script, feedback);
    } else {
      result = await generateScript(topic, tone, duration, platform);
    }
    
    return NextResponse.json({ 
      success: true,
      script: result 
    });
  } catch (error) {
    console.error('Script API error:', error);
    return NextResponse.json({ 
      success: false,
      error: 'Failed to generate script' 
    }, { status: 500 });
  }
}