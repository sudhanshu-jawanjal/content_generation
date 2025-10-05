import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { script, style, music } = body;

    // Use script as prompt for Gemini video generation
    const prompt = script || 'Create a video based on the provided content';

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

    // Start video generation
    let operation = await ai.models.generateVideos({
      model: 'veo-3.0-generate-001',
      prompt: prompt,
    });

    // Poll for completion (with timeout)
    let attempts = 0;
    const maxAttempts = 60; // 10 minutes max
    const pollInterval = 10000; // 10 seconds

    while (!operation.done && attempts < maxAttempts) {
      console.log('Waiting for video generation to complete...');
      await new Promise(resolve => setTimeout(resolve, pollInterval));
      operation = await ai.operations.getVideosOperation({
        operation: operation,
      });
      attempts++;
    }

    if (!operation.done) {
      return NextResponse.json({
        success: false,
        error: 'Video generation is taking longer than expected'
      }, { status: 202 });
    }

    if (operation.error) {
      throw new Error(`Video generation failed: ${operation.error.message}`);
    }

    const videoFile = operation.response?.generatedVideos?.[0]?.video;
    if (!videoFile) {
      throw new Error('No video file in response');
    }

    // The file object should have a uri property
    const downloadUrl = videoFile.uri;
    if (!downloadUrl) {
      throw new Error('No download URL available');
    }

    // Return video data
    const videoData = {
      url: downloadUrl,
      thumbnail: null, // Gemini doesn't provide thumbnail
      duration: null, // Unknown
      format: 'mp4',
      resolution: null // Unknown
    };

    return NextResponse.json({
      success: true,
      video: videoData
    });

  } catch (error) {
    console.error('Video API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to generate video'
    }, { status: 500 });
  }
}