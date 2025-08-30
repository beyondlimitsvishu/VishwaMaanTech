import SectionHeader from '../../components/SectionHeader';
import VideosSection from '../../components/VideosSection';

export default function Gaming() {
  const videos = [
    { title: 'How to change refresh rate in Moto G34 5G | VishwaMaan Tech', url: 'https://www.youtube.com/embed/zRXatAGGg1s' },
    { title: 'Best PC Builds for Gamers', url: 'https://www.youtube.com/embed/LsoLEjrDogU' },
    { title: 'Console Wars Explained', url: 'https://www.youtube.com/embed/IdneKLhsWOQ' },
    { title: 'Gaming Gear Reviews', url: 'https://www.youtube.com/embed/RqtgfjkB6Pg' },
    { title: 'Pro Gamer Tips', url: 'https://www.youtube.com/embed/JwYX52BP2Sk' },
    { title: 'VR Gaming Experience', url: 'https://www.youtube.com/embed/MkElfR_NPBI' },
  ];

  return (
    <div className="gaming-page min-h-screen bg-white text-gray-900 px-6 py-10">
      {/* Custom Advanced Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-4 animate-pulse bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">
        🎮 Gaming World 🎮
      </h1>
      <p className="text-lg md:text-xl text-center text-gray-600 mb-12">
        <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-semibold">
          Dive into the ultimate gaming universe and explore top tips, guides, and epic battles!
        </span>
      </p>

      {/* Section Header */}
      <SectionHeader title="🔥 Latest in Gaming 🔥" subtitle="From consoles to VR, everything gamers love" />

      {/* Videos Section */}
      <VideosSection videos={videos} />
    </div>
  );
}
