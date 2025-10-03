export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 900, // 30 seconds at 30fps
};

export const VIDEO_STYLES = {
  modern: {
    bgColor: '#000000',
    primaryColor: '#3B82F6',
    fontFamily: 'Inter, sans-serif',
    fontSize: 48
  },
  minimal: {
    bgColor: '#FFFFFF',
    primaryColor: '#1F2937',
    fontFamily: 'Helvetica, sans-serif',
    fontSize: 42
  },
  vibrant: {
    bgColor: '#7C3AED',
    primaryColor: '#FCD34D',
    fontFamily: 'Arial, sans-serif',
    fontSize: 52
  },
  professional: {
    bgColor: '#1E293B',
    primaryColor: '#60A5FA',
    fontFamily: 'Georgia, serif',
    fontSize: 44
  }
};

export type VideoStyle = keyof typeof VIDEO_STYLES; 