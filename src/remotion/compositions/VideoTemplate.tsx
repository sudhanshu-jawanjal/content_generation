import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface VideoTemplateProps {
  script: string;
  style: {
    bgColor: string;
    primaryColor: string;
    fontFamily: string;
    fontSize: number;
  };
}

export const VideoTemplate: React.FC<VideoTemplateProps> = ({ script, style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Animation: Fade in
  const opacity = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 30,
  });

  // Animation: Scale
  const scale = spring({
    frame,
    fps,
    from: 0.8,
    to: 1,
    durationInFrames: 30,
  });

  // Parse script into sections
  const sections = script.split('\n\n');
  const currentSection = Math.floor((frame / durationInFrames) * sections.length);

  return (
    <AbsoluteFill style={{ backgroundColor: style.bgColor }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '80px',
          fontFamily: style.fontFamily,
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <h1
          style={{
            fontSize: style.fontSize,
            color: style.primaryColor,
            textAlign: 'center',
            marginBottom: '40px',
            fontWeight: 'bold',
          }}
        >
          {sections[0]}
        </h1>

        {currentSection > 0 && (
          <p
            style={{
              fontSize: style.fontSize * 0.6,
              color: '#ffffff',
              textAlign: 'center',
              lineHeight: 1.8,
              maxWidth: '80%',
            }}
          >
            {sections[currentSection]}
          </p>
        )}

        {/* Progress bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            left: '10%',
            right: '10%',
            height: 4,
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: 2,
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${(frame / durationInFrames) * 100}%`,
              backgroundColor: style.primaryColor,
              borderRadius: 2,
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};