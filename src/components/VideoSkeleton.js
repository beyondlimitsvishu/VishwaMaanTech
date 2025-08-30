import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function VideoSkeleton() {
  // Show a grid of video placeholder skeletons, e.g., 6 videos
  return (
    <div className="video-skeleton-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
      {Array(6).fill().map((_, index) => (
        <div key={index} style={{ borderRadius: '8px', overflow: 'hidden', background: '#222' }}>
          {/* Video thumbnail skeleton */}
          <Skeleton height={160} width="100%" />
          {/* Title skeleton */}
          <Skeleton height={20} width="80%" style={{ margin: '0.5rem 0' }} />
        </div>
      ))}
    </div>
  );
}
