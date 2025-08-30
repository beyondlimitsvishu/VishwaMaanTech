'use client'

import { motion } from 'framer-motion';
import SectionHeader from '../../components/SectionHeader';

export default function Shorts() {
  const videos = [
    { title: 'Moto G34 5G Refresh Rate Change | VishwaMaan Tech', url: 'https://www.youtube.com/embed/zRXatAGGg1s' },
    { title: 'Fastest Charging Phone 2025', url: 'https://www.youtube.com/embed/YykjpeuMNEk' },
    { title: 'Cool Tech Hack', url: 'https://www.youtube.com/embed/hLQl3WQQoQ0' },
    { title: 'AI Robot Dance 😂', url: 'https://www.youtube.com/embed/CevxZvSJLk8' },
    { title: 'Gadget Fails Compilation', url: 'https://www.youtube.com/embed/pRpeEdMmmQ0' },
    { title: 'Epic Smartphone Drop Test', url: 'https://www.youtube.com/embed/F57P9C4SAW4' },
  ];

  return (
    <div className="shorts-page min-h-screen bg-white text-gray-900 px-6 py-10">
      {/* Page Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-4 animate-pulse bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">
        🎬 Shorts 🎬
      </h1>
      <p className="text-lg md:text-xl text-center text-gray-600 mb-12">
        <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-semibold">
          Quick, fun, and viral tech shorts just for you!
        </span>
      </p>

      {/* Section Header */}
      <SectionHeader
        title="⚡ Trending Shorts ⚡"
        subtitle="Vertical videos that keep you hooked"
      />

      {/* Shorts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 justify-items-center">
        {videos.map((video, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="relative w-full max-w-[220px] aspect-[9/16] bg-black rounded-xl overflow-hidden shadow-lg"
          >
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={video.url}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
