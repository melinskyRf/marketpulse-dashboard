import React from 'react';

interface SplineBackgroundProps {
  className?: string;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'spline-viewer': {
        url: string;
        className?: string;
        style?: React.CSSProperties;
      };
    }
  }
}

export function SplineBackground({ className = "" }: SplineBackgroundProps) {
  return (
    <div className={`fixed inset-0 -z-10 ${className}`}>
      <spline-viewer 
        url="https://prod.spline.design/0F7HlrDeHYAaTfFf/scene.splinecode"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      />
      {/* Optional overlay to improve readability */}
      <div className="absolute inset-0 bg-background/30 backdrop-blur-[1px]" />
    </div>
  );
}