import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SmartImage } from '../common/SmartImage';

const img = (id) => `https://images.unsplash.com/photo-${id}?w=500&h=660&fit=crop&auto=format`;

const videos = [
  { title: "Tech School '23", length: '12:40', thumbnail: img('1516321318423-f06f85e504b3') },
  { title: 'Starting a farm business', length: '08:15', thumbnail: img('1464226184884-fa280b87c399') },
  { title: 'How I got into music production', length: '15:02', thumbnail: img('1511379938547-c1f69419868d') },
  { title: 'Portfolio tips for designers', length: '10:27', thumbnail: img('1452587925148-ce544e77e70d') },
];

export function RecommendedVideos() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Watch videos you may like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video) => (
            <Link key={video.title} to="/learning" className="relative rounded-xl overflow-hidden group block">
              <SmartImage src={video.thumbnail} alt={video.title}
                className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-5 flex flex-col justify-between">
                <span className="self-end text-xs bg-black/60 text-white px-2 py-1 rounded">{video.length}</span>
                <div className="self-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition">
                  <Play className="w-14 h-14 text-white fill-white/20" />
                </div>
                <h3 className="text-white font-semibold text-lg md:text-xl leading-snug">{video.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
