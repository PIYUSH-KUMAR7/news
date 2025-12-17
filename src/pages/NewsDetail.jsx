import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Clock, User, Calendar, Share2, ArrowLeft, Tag, Facebook, Twitter, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const NewsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { news } = useNews();
  
  const article = news.find(item => item.id === id);
  
  // If article not found, redirect or show error
  if (!article) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Article Not Found</h2>
        <button 
          onClick={() => navigate('/')}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  // Get related news (same category, excluding current article)
  const relatedNews = news
    .filter(item => item.category === article.category && item.id !== article.id)
    .slice(0, 3);

  const currentUrl = window.location.href;
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const shareLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      color: 'bg-blue-600'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      color: 'bg-sky-500'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: `https://wa.me/?text=${encodedTitle} - ${encodedUrl}`,
      color: 'bg-green-500'
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      <Helmet>
        <title>{article.title} - News Channel</title>
        <meta name="description" content={article.description.substring(0, 160)} />
      </Helmet>
      
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 hover:text-red-600 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to News</span>
        </button>

        <article className="max-w-4xl mx-auto">
          {/* Article Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-red-600 text-white px-3 py-1 text-sm font-bold rounded">
                {article.category}
              </span>
              {article.isBreaking && (
                <span className="bg-slate-900 text-white px-3 py-1 text-sm font-bold rounded animate-pulse">
                  Breaking News
                </span>
              )}
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-slate-500 border-b border-slate-200 pb-6 justify-between">
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-red-600" />
                  <span className="font-medium text-slate-700">{article.author || 'Editorial Team'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-red-600" />
                  <span>{article.publishDate}</span>
                </div>
                {article.videoDuration && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-red-600" />
                    <span>{article.videoDuration} Duration</span>
                  </div>
                )}
              </div>
              
              {/* Share Buttons */}
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-400 mr-2 hidden sm:inline">Share:</span>
                {shareLinks.map((share) => (
                  <a
                    key={share.name}
                    href={share.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${share.color} text-white p-2 rounded-full hover:opacity-90 transition-opacity`}
                    title={`Share on ${share.name}`}
                  >
                    <share.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="mb-10 rounded-xl overflow-hidden shadow-lg">
            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-auto max-h-[600px] object-cover"
            />
            <div className="bg-slate-50 p-3 text-sm text-slate-500 italic border-t border-slate-100">
              Image source: News Channel Archives
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none text-slate-800 mb-12">
            <p className="lead text-xl md:text-2xl font-medium text-slate-600 mb-8 leading-relaxed">
              {article.description}
            </p>
            {/* Since we don't have full body content in the data model yet, 
                we'll simulate it by repeating the description or adding placeholder text 
                to make the page look realistic */}
            <p className="mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <p className="mb-6">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
            <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Key Highlights</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Detailed analysis of the current situation regarding {article.category}.</li>
              <li>Expert opinions from leading industry specialists.</li>
              <li>Future projections and expected outcomes in the coming months.</li>
            </ul>
            <p>
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-12 pt-6 border-t border-slate-200">
            <Tag className="w-5 h-5 text-slate-400" />
            <span className="text-slate-500 mr-2">Tags:</span>
            {['News', article.category, 'Latest Updates', 'India'].map((tag, idx) => (
              <span key={idx} className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-full text-sm cursor-pointer transition-colors">
                #{tag}
              </span>
            ))}
          </div>

          {/* Related News */}
          {relatedNews.length > 0 && (
            <section className="bg-slate-50 rounded-xl p-6 md:p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 border-l-4 border-red-600 pl-4">
                Related News
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedNews.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => {
                      navigate(`/news/${item.id}`);
                      window.scrollTo(0, 0);
                    }}
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md cursor-pointer group"
                  >
                    <div className="h-40 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-xs font-bold text-red-600 uppercase mb-2 block">
                        {item.category}
                      </span>
                      <h4 className="font-bold text-slate-900 line-clamp-2 group-hover:text-red-600 transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-xs text-slate-400 mt-2 block">
                        {item.publishDate}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      
      <Footer />
    </div>
  );
};

export default NewsDetail;