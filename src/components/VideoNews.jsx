import React from 'react';
import { motion } from 'framer-motion';
import { Video, Play, Clock } from 'lucide-react';
import { useNews } from '@/context/NewsContext';
import { useNavigate } from 'react-router-dom';

const VideoNews = () => {
  const { news } = useNews();
  const navigate = useNavigate();
  
  const videos = news.filter(item => item.isVideo).slice(0, 3);

  if (videos.length === 0) return null;

  return (
    <section className="my-8">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-red-600">
        <Video className="w-6 h-6 text-red-600" />
        <h2 className="text-2xl font-bold text-slate-900">Video News</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {videos.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => navigate(`/video/${item.id}`)}
            className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
          >
            <div className="relative overflow-hidden h-48">
              <img 
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/60 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 bg-slate-900/80 text-white px-2 py-1 text-xs font-semibold rounded">
                {item.videoDuration || "05:00"}
              </div>
              <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 text-xs font-bold rounded">
                {item.category}
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 mb-2">
                {item.title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Clock className="w-4 h-4" />
                <span>{item.views} views</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default VideoNews;