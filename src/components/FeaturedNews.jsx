import React from 'react';
import { motion } from 'framer-motion';
import { Star, Clock } from 'lucide-react';
import { useNews } from '@/context/NewsContext';
import { useNavigate } from 'react-router-dom';

const FeaturedNews = () => {
  const { news } = useNews();
  const navigate = useNavigate();
  
  const featured = news.find(item => item.isFeatured) || news[0];

  if (!featured) return null;

  return (
    <section className="my-8">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-red-600">
        <Star className="w-6 h-6 text-red-600" />
        <h2 className="text-2xl font-bold text-slate-900">Featured Story</h2>
      </div>
      
      <motion.article
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        onClick={() => navigate(`/news/${featured.id}`)}
        className="group cursor-pointer bg-gradient-to-br from-slate-50 to-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
      >
        <div className="md:flex">
          <div className="md:w-3/5 relative overflow-hidden h-64 md:h-auto">
            <img 
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 font-bold rounded">
              {featured.category}
            </div>
          </div>
          <div className="md:w-2/5 p-6 flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 group-hover:text-red-600 transition-colors mb-3">
              {featured.title}
            </h3>
            <p className="text-slate-700 mb-4 leading-relaxed line-clamp-4">
              {featured.description}
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Clock className="w-4 h-4" />
              <span>{featured.publishDate}</span>
            </div>
          </div>
        </div>
      </motion.article>
    </section>
  );
};

export default FeaturedNews;