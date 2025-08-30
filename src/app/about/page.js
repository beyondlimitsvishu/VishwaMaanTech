import SectionHeader from "../../components/SectionHeader";

export default function About() {
  return (
    <div className="about-page min-h-screen bg-white px-6 py-16 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center">
        {/* Fancy Header */}
        <SectionHeader 
          title="✨ About Us ✨" 
          subtitle="Who we are and what we do" 
        />

        {/* Paragraph 1 */}
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Welcome to{" "}
          <span className="font-bold bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
            VishwaMaan Tech
          </span>
          , your go-to platform for the latest tech videos, gaming highlights, funny moments,
          and unboxing experiences. Our mission is to create a{" "}
          <span className="font-semibold text-blue-600">one-stop hub</span> 
          for tech enthusiasts and gamers to explore, learn, and enjoy tech content like never before.
        </p>

        {/* Paragraph 2 */}
        <p className="text-gray-600 text-lg">
          Whether you're here for{" "}
          <span className="font-semibold text-purple-600">quick tips</span>,{" "}
          <span className="font-semibold text-green-600">in-depth reviews</span>, 
          or just pure{" "}
          <span className="font-semibold text-orange-500">tech entertainment</span>, 
          we’ve got something for you.  
          <br />
          🎉 Join our growing community and{" "}
          <span className="font-bold text-indigo-600">stay ahead of the tech curve!</span>
        </p>
      </div>
    </div>
  );
}
