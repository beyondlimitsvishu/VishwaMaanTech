'use client';

import PropTypes from 'prop-types';
import { memo } from 'react';

// Extracts videoId from any YouTube link
function extractYouTubeId(url) {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

function VideoCard({ title, channel, views, url }) {
  const videoId = extractYouTubeId(url);

  return (
    <article
      className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-[1.01] transition-transform duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {/* Embedded YouTube Player */}
      <div className="relative w-full aspect-video">
        {videoId ? (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title}
            className="w-full h-full rounded-t-2xl"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        ) : (
          <p className="text-center text-gray-500 py-8">Invalid video link</p>
        )}
      </div>

      {/* Metadata */}
      <div className="p-4">
        <h3
          className="text-lg font-semibold text-gray-900 line-clamp-2"
          title={title}
        >
          {title}
        </h3>
        <p className="text-gray-600 text-sm mt-1 truncate">{channel}</p>
        <p className="text-gray-500 text-xs mt-1">
          {typeof views === 'number'
            ? views.toLocaleString()
            : views || 'N/A'}{' '}
          views
        </p>
      </div>
    </article>
  );
}

// Memoized for performance
const MemoizedVideoCard = memo(VideoCard);

export default function VideosSection({ videos = [] }) {
  if (!videos.length) {
    return (
      <p className="text-center text-gray-500 py-8">
        No videos available at the moment.
      </p>
    );
  }

  return (
    <section aria-label="Videos list">
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {videos.slice(0, 10).map((video, index) => (
          <MemoizedVideoCard key={video.id || index} {...video} />
        ))}
      </div>
    </section>
  );
}

// PropTypes for runtime validation
VideosSection.propTypes = {
  videos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string.isRequired,
      channel: PropTypes.string.isRequired,
      views: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      url: PropTypes.string.isRequired, // 👈 YouTube link
    })
  ),
};
