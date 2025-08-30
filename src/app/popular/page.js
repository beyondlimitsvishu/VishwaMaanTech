import SectionHeader from '../../components/SectionHeader';
import VideosSection from '../../components/VideosSection';

export default function Popular() {
  const videos = [
    { title: 'iPhone 16 Pro Max Review | VishwaMaan Tech', url: 'https://www.youtube.com/embed/aqz-KE-bpKQ' },
    { title: 'Top 10 Tech Gadgets of 2025', url: 'https://www.youtube.com/embed/ysz5S6PUM-U' },
    { title: 'AI Revolution Explained', url: 'https://www.youtube.com/embed/scK1tqxXr1g' },
    { title: 'Best Budget Smartphones', url: 'https://www.youtube.com/embed/2Vv-BfVoq4g' },
    { title: 'Top Gaming Laptops 2025', url: 'https://www.youtube.com/embed/jNQXAC9IVRw' },
    { title: 'Future of Electric Cars', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ];

  return (
    <div className="popular-page min-h-screen bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white px-6 py-10">
      {/* Page Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-4 animate-pulse bg-gradient-to-r from-yellow-400 via-red-500 to-pink-600 bg-clip-text text-transparent drop-shadow-lg">
        🌟 Popular Tech Picks 🌟
      </h1>
      <p className="text-lg md:text-xl text-center text-gray-300 mb-12">
        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent font-semibold">
          Trending topics, viral gadgets, and the hottest tech right now!
        </span>
      </p>

      {/* Section Header */}
      <SectionHeader 
        title="🔥 Most Watched 🔥" 
        subtitle="Discover the videos everyone is talking about" 
      />

      {/* Videos */}
      <VideosSection videos={videos} />
    </div>
  );
}
