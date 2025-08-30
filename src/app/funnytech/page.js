"use client";

import { motion } from "framer-motion";
import SectionHeader from "../../components/SectionHeader";
import VideosSection from "../../components/VideosSection";

export default function FunnyTech() {
  const videos = [
    { 
      title: "How to change refresh rate in Moto G34 5G | VishwaMaan Tech", 
      url: "https://www.youtube.com/embed/zRXatAGGg1s",
      channel: "VishwaMaan Tech",
      views: "1,500",
    },
    { 
      title: "Tech Fails 2025", 
      url: "https://www.youtube.com/embed/YykjpeuMNEk",
      channel: "Tech Comedy Hub",
      views: "42,000",
    },
    { 
      title: "Funny AI Moments", 
      url: "https://www.youtube.com/embed/hLQl3WQQoQ0",
      channel: "AI Jokes",
      views: "88,300",
    },
    { 
      title: "Tech Jokes for Nerds", 
      url: "https://www.youtube.com/embed/CevxZvSJLk8",
      channel: "Geek Central",
      views: "23,700",
    },
    { 
      title: "Epic Tech Reactions", 
      url: "https://www.youtube.com/embed/pRpeEdMmmQ0",
      channel: "React Bros",
      views: "65,200",
    },
    { 
      title: "Comedy Gadgets Review", 
      url: "https://www.youtube.com/embed/F57P9C4SAW4",
      channel: "LOL Gadgets",
      views: "12,900",
    },
  ];

  return (
    <div className="funny-tech-page min-h-screen bg-white text-gray-900 px-6 py-10">
      
      {/* Animated Fancy Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl md:text-6xl font-extrabold text-center mb-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 bg-clip-text text-transparent drop-shadow-lg"
      >
        😂 Funny Tech Shorts 😂
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="text-lg md:text-xl text-center text-gray-600 mb-12"
      >
        <span className="font-semibold">
          Laugh out loud with the quirkiest, funniest, and most epic tech fails & jokes!
        </span>
      </motion.p>

      {/* Section Header */}
      <SectionHeader 
        title="🤣 Trending Tech Humor 🤣" 
        subtitle="From gadget fails to AI jokes — the lighter side of technology!" 
      />

      {/* Videos Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <VideosSection videos={videos} />
      </motion.div>
    </div>
  );
}
