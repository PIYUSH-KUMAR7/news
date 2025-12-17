import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  Clock, Calendar, Share2, ArrowLeft, Eye, ThumbsUp, 
  MessageSquare, MoreHorizontal, Play, Facebook, Twitter, MessageCircle, User
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';

const VideoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { news } = useNews();
  const { toast } = useToast();
  const [isPlaying, setIsPlaying] = useState(false);
  const [commentText, setCommentText] = useState('');
  
  const article = news.find(item => item.id === id);
  
  if (!article) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Video Not Found</h2>
        <button 
          onClick={() => navigate('/')}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  // Get related videos
  const relatedVideos = news
    .filter(item => item.isVideo && item.id !== article.id)
    .slice(0, 4);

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

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    toast({
      description: "🚧 Comments are not implemented yet. Your voice matters, stay tuned!",
    });
    setCommentText('');
  };

  const handleLike = () => {
    toast({
      description: "🚧 Liking videos isn't implemented yet!",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Helmet>
        <title>{article.title} - Video News</title>
        <meta name="description" content={article.description.substring(0, 160)} />
      </Helmet>
      
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 hover:text-red-600 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Video Player */}
            <div className="bg-black rounded-xl overflow-hidden shadow-xl aspect-video relative group mb-6">
              {!isPlaying ? (
                <>
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button 
                      onClick={() => setIsPlaying(true)}
                      className="w-20 h-20 bg-red-600/90 hover:bg-red-600 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                    >
                      <Play className="w-10 h-10 text-white ml-1" fill="white" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1 rounded text-sm font-medium">
                    {article.videoDuration || "05:00"}
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-900 text-white">
                  <div className="text-center">
                    <p className="mb-4 text-slate-400">Video simulation playing...</p>
                    <button 
                      onClick={() => setIsPlaying(false)}
                      className="px-4 py-2 border border-slate-600 rounded hover:bg-slate-800 transition-colors"
                    >
                      Stop Playback
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Video Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 leading-tight">
                {article.title}
              </h1>
              
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" /> {article.views} views
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> {article.publishDate}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleLike}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors font-medium text-sm"
                  >
                    <ThumbsUp className="w-4 h-4" /> Like
                  </button>
                  <button 
                    onClick={() => {}} 
                    className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
                  >
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-sm font-bold text-slate-700">Share:</span>
                {shareLinks.map((share) => (
                  <a
                    key={share.name}
                    href={share.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${share.color} text-white p-2 rounded-full hover:opacity-90 transition-opacity flex items-center gap-2 px-4`}
                    title={`Share on ${share.name}`}
                  >
                    <share.icon className="w-4 h-4" />
                    <span className="text-xs font-bold hidden sm:inline">{share.name}</span>
                  </a>
                ))}
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <h3 className="font-bold text-slate-900 mb-2">Description</h3>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {article.description}
                  {'\n\n'}
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>
            </div>

            {/* Comments Section */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="w-5 h-5 text-slate-400" />
                <h3 className="text-xl font-bold text-slate-900">Comments</h3>
                <span className="text-slate-400 text-sm">(0)</span>
              </div>
              
              <form onSubmit={handleCommentSubmit} className="flex gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center">
                  <User className="w-6 h-6 text-slate-400" />
                </div>
                <div className="flex-1">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment..."
                    className="w-full border-b-2 border-slate-200 focus:border-red-600 outline-none py-2 bg-transparent resize-none transition-colors"
                    rows={1}
                  />
                  <div className="flex justify-end mt-2">
                    <button 
                      type="submit"
                      disabled={!commentText.trim()}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Comment
                    </button>
                  </div>
                </div>
              </form>
              
              <div className="text-center py-8 text-slate-500 text-sm italic">
                Be the first to comment on this video!
              </div>
            </div>
          </div>

          {/* Sidebar - Related Videos */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Play className="w-4 h-4 text-red-600" fill="currentColor" />
                Related Videos
              </h3>
              
              <div className="space-y-4">
                {relatedVideos.length > 0 ? (
                  relatedVideos.map((video, index) => (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => {
                        navigate(`/video/${video.id}`);
                        window.scrollTo(0, 0);
                        setIsPlaying(false);
                      }}
                      className="flex gap-3 cursor-pointer group hover:bg-slate-50 p-2 rounded-lg transition-colors"
                    >
                      <div className="w-32 h-20 flex-shrink-0 relative rounded overflow-hidden">
                        <img 
                          src={video.image} 
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute bottom-1 right-1 bg-black/80 text-white px-1.5 py-0.5 text-[10px] font-medium rounded">
                          {video.videoDuration || "03:45"}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-1">
                          {video.title}
                        </h4>
                        <div className="flex flex-col text-xs text-slate-500">
                          <span>{video.category}</span>
                          <div className="flex items-center gap-2 mt-1">
                            <span>{video.views} views</span>
                            <span>•</span>
                            <span>{video.publishDate}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-slate-500 text-sm">No related videos found.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default VideoDetail;