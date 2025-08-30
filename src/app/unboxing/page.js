'use client'

import { motion } from 'framer-motion';
import SectionHeader from '../../components/SectionHeader';

export default function Unboxing() {
  const videos = [
    { title: 'Unboxing the Latest iPhone', url: 'https://www.youtube.com/embed/60ItHLz5WEA' },
    { title: 'Samsung Galaxy Unboxing', url: 'https://www.youtube.com/embed/papuvlVeZg8' },
    { title: 'Gaming Laptop Unbox', url: 'https://www.youtube.com/embed/JGwWNGJdvx8' },
    { title: 'VR Headset Unboxing', url: 'https://www.youtube.com/embed/OPf0YbXqDm0' },
    { title: 'Smartwatch First Look', url: 'https://www.youtube.com/embed/fRh_vgS2dFE' },
    { title: 'Unboxing Mystery Tech Box', url: 'https://www.youtube.com/embed/flexY5yD1uY' },
  ];

  return (
    <div className="unboxing-page min-h-screen bg-white text-gray-900 px-6 py-10">
      {/* Page Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-4 animate-pulse bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-lg">
        📦 Unboxing 📦
      </h1>
      <p className="text-lg md:text-xl text-center text-gray-600 mb-12">
        <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent font-semibold">
          Explore the latest gadgets and tech before anyone else!
        </span>
      </p>

      {/* Section Header */}
      <SectionHeader
        title="✨ Trending Unboxings ✨"
        subtitle="See what’s inside the latest tech products"
      />

      {/* Unboxing Videos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 justify-items-center">
        {videos.map((video, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="relative w-full max-w-[360px] aspect-video bg-black rounded-xl overflow-hidden shadow-lg"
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
