export default function VideosSection({ title, videos }) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4">
            <iframe
              className="w-full h-64 rounded"
              src={video.url}
              title={video.title}
              frameBorder="0"
              allowFullScreen
            ></iframe>
            <h3 className="mt-2 text-lg font-semibold">{video.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
