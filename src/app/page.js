'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// Sparkles for hero section
const Sparkles = ({ opacity = 0.15 }) => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-white rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity,
            animation: `sparkle 6s linear infinite`,
            animationDelay: `${Math.random() * 6}s`,
          }}
        ></div>
      ))}
      <style>{`
        @keyframes sparkle {
          0%, 100% { transform: translateY(0px) scale(1); opacity: ${opacity}; }
          50% { transform: translateY(-15px) scale(1.3); opacity: ${opacity * 0.5}; }
        }
      `}</style>
    </div>
  );
};

// Format views
const formatViews = (num) => {
  if (num >= 1_00_00_00_000) return (num / 1_00_00_00_000).toFixed(1) + 'B';
  if (num >= 1_00_00_000) return (num / 1_00_00_000).toFixed(1) + 'Cr';
  if (num >= 1_00_000) return (num / 1_00_000).toFixed(1) + 'L';
  if (num >= 1_000) return (num / 1_000).toFixed(1) + 'k';
  return num;
};

export default function Home() {
  const data = [
    { name: 'May', views: 554297 },
    { name: 'June', views: 465030 },
    { name: 'July', views: 364056 },
    { name: 'August', views: 1125278 },
  ];

  const features = [
    { title: 'Latest Tech', desc: 'Stay updated with the newest gadgets.' },
    { title: 'Quick Shorts', desc: 'Fun and viral tech shorts daily.' },
    { title: 'In-depth Reviews', desc: 'Expert opinions before you buy.' },
  ];

  const shortsVideos = [
    { title: 'Moto Edge 60 Fusion Vs Vivo T4', url: 'https://www.youtube.com/embed/MGje1sdY_H0' },
    { title: 'Quick Gadget Tips 2025', url: 'https://www.youtube.com/embed/yl3Cciyitxs' },
    { title: 'Moto G34 5G', url: 'https://www.youtube.com/embed/zRXatAGGg1s' },
    { title: 'Mobile Gaming Highlights', url: 'https://www.youtube.com/embed/21fbFGyEwmk' },
    { title: 'How to change display colours on CMF', url: 'https://www.youtube.com/embed/nP4aWl8iLxY' },
  ];

  const [hoveredShort, setHoveredShort] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-violet-200 to-violet-400 text-white py-32 text-center overflow-hidden">
        <Sparkles opacity={0.1} />

        <motion.h1
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 60, damping: 15 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 text-gray-900"
        >
          Welcome to VishwaMaan Tech 🚀
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-2xl max-w-3xl mx-auto mb-8 text-gray-800"
        >
          Your ultimate destination for trending Shorts, Tech Tips, and Gadgets!
        </motion.p>

        <motion.a
          href="#shorts"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 0.5,
            type: 'spring',
            stiffness: 90,
            damping: 12,
          }}
          whileHover={{ scale: 1.1 }}
          className="inline-block px-8 py-4 bg-violet-700 hover:bg-violet-600 rounded-full font-semibold shadow-lg text-white text-lg"
        >
          Explore Shorts
        </motion.a>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
          🌟 Why Choose Us
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Shorts Section */}
      <section id="shorts" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          ⚡ Popular Shorts
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {shortsVideos.map((video, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow transform hover:scale-105 cursor-pointer overflow-hidden"
              onMouseEnter={() => setHoveredShort(i)}
              onMouseLeave={() => setHoveredShort(null)}
            >
              <div className="relative w-full" style={{ paddingBottom: '177.78%' }}>
                <iframe
                  src={hoveredShort === i ? `${video.url}?autoplay=1&mute=1` : video.url}
                  title={video.title}
                  className="absolute top-0 left-0 w-full h-full rounded-t-2xl"
                  allowFullScreen
                  allow="autoplay"
                ></iframe>
              </div>
              <div className="p-2">
                <h4 className="font-semibold text-gray-800 text-sm text-center">
                  {video.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Analytics Section */}
      <section className="bg-white py-16 shadow-inner">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          📊 Channel Analytics From May 2025
        </h2>
        <div className="max-w-4xl mx-auto h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis tickFormatter={formatViews} />
              <Tooltip formatter={(value) => formatViews(value)} />
              <Bar dataKey="views" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
