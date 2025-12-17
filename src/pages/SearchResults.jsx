import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Clock, Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { news } = useNews();
  const navigate = useNavigate();

  const results = news.filter(item => {
    const searchTerm = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Helmet>
        <title>Search: {query} - News Channel</title>
      </Helmet>
      
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-sm mb-8 border border-slate-200">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <Search className="w-6 h-6 text-red-600" />
              Search Results for "{query}"
            </h1>
            <p className="text-slate-500 mt-2">
              Found {results.length} articles matching your query
            </p>
          </div>

          {results.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-lg border border-dashed border-slate-300">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">No results found</h2>
              <p className="text-slate-500 mb-6">Try searching with different keywords or browse our categories.</p>
              <button 
                onClick={() => navigate('/')}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Go Back Home
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => navigate(`/news/${item.id}`)}
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md border border-slate-200 cursor-pointer group transition-all"
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="w-full md:w-48 h-32 flex-shrink-0 rounded-md overflow-hidden bg-slate-100">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-red-600 uppercase bg-red-50 px-2 py-0.5 rounded">
                          {item.category}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {item.publishDate}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-red-600 transition-colors mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <div className="hidden md:flex items-center px-4">
                      <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default SearchResults;