import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Clock, Eye, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CategoryPage = () => {
  const { category } = useParams();
  const { news } = useNews();
  const navigate = useNavigate();
  const [displayCount, setDisplayCount] = useState(6);
  
  // Reset pagination when category changes
  useEffect(() => {
    setDisplayCount(6);
    window.scrollTo(0, 0);
  }, [category]);

  const filteredNews = news.filter(item => 
    item.category.toLowerCase() === category.toLowerCase()
  );

  const displayedNews = filteredNews.slice(0, displayCount);
  const hasMore = displayCount < filteredNews.length;

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 6);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Helmet>
        <title>{category} News - News Channel</title>
      </Helmet>
      
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 border-l-4 border-red-600 pl-4">
          <h1 className="text-3xl font-bold text-slate-900 uppercase tracking-wide">
            {category} News
          </h1>
          <p className="text-slate-500 mt-1">
            Latest updates and stories from {category}
          </p>
        </div>

        {filteredNews.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-slate-400">No articles found in this category.</h2>
            <button 
              onClick={() => navigate('/')}
              className="mt-4 text-red-600 hover:underline"
            >
              Return to Home
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedNews.map((item, index) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => navigate(`/news/${item.id}`)}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/80 text-white text-xs px-2 py-1 rounded">
                      {item.category}
                    </div>
                  </div>
                  
                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="text-lg font-bold text-slate-900 leading-snug mb-3 group-hover:text-red-600 transition-colors line-clamp-2">
                      {item.title}
                    </h2>
                    <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-1">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-100 mt-auto">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {item.publishDate}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {item.views}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-red-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {hasMore && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={handleLoadMore}
                  className="bg-white border border-slate-300 text-slate-700 px-8 py-3 rounded-full hover:bg-red-600 hover:text-white hover:border-red-600 transition-all font-semibold shadow-sm"
                >
                  Load More Articles
                </button>
              </div>
            )}
          </>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default CategoryPage;