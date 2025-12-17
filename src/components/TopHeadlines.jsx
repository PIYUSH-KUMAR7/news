import React from 'react';
import { motion } from 'framer-motion';
import { Clock, TrendingUp } from 'lucide-react';
import { useNews } from '@/context/NewsContext';
import { useNavigate } from 'react-router-dom';

const TopHeadlines = () => {
  const { news } = useNews();
  const navigate = useNavigate();
  
  const headlines = news
    .filter(item => !item.isFeatured && !item.isVideo) 
    .slice(0, 4);

  return (
    <section>
      <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-red-600">
        <TrendingUp className="w-6 h-6 text-red-600" />
        <h2 className="text-2xl font-bold text-slate-900">Top Headlines</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {headlines.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => navigate(`/news/${item.id}`)}
            className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
          >
            <div className="relative overflow-hidden h-48">
              <img 
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 text-xs font-bold rounded">
                {item.category}
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 mb-2">
                {item.title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Clock className="w-4 h-4" />
                <span>{item.publishDate}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default TopHeadlines;