import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CATEGORIES = ["National", "Bihar", "Patna", "Politics", "Business", "Technology", "Sports", "Entertainment"];

const NewsForm = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'National',
    image: '',
    author: '',
    publishDate: new Date().toISOString().split('T')[0],
    isBreaking: false,
    isTrending: false,
    isFeatured: false,
    isVideo: false,
    videoDuration: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'National',
        image: '',
        author: '',
        publishDate: new Date().toISOString().split('T')[0],
        isBreaking: false,
        isTrending: false,
        isFeatured: false,
        isVideo: false,
        videoDuration: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-lg shadow-2xl overflow-y-auto max-h-[90vh]">
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold text-white">
            {initialData ? 'Edit News Article' : 'Add New Article'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Headline</label>
            <input
              required
              type="text"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="Enter engaging headline"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
                className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-red-500 outline-none"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Author</label>
              <input
                required
                type="text"
                value={formData.author}
                onChange={e => setFormData({...formData, author: e.target.value})}
                className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="Author Name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Description</label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="Article summary or content"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Image URL</label>
            <input
              type="url"
              required
              value={formData.image}
              onChange={e => setFormData({...formData, image: e.target.value})}
              className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
               <label className="text-sm font-medium text-slate-300">Publish Date</label>
               <input
                type="date"
                required
                value={formData.publishDate}
                onChange={e => setFormData({...formData, publishDate: e.target.value})}
                className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
             <div className="space-y-2">
               {formData.isVideo && (
                 <>
                    <label className="text-sm font-medium text-slate-300">Video Duration</label>
                    <input
                      type="text"
                      value={formData.videoDuration}
                      onChange={e => setFormData({...formData, videoDuration: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-red-500 outline-none"
                      placeholder="e.g. 10:25"
                    />
                 </>
               )}
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={formData.isBreaking}
                onChange={e => setFormData({...formData, isBreaking: e.target.checked})}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-red-600 focus:ring-red-500"
              />
              <span className="text-slate-300 group-hover:text-white">Breaking News</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={formData.isTrending}
                onChange={e => setFormData({...formData, isTrending: e.target.checked})}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-red-600 focus:ring-red-500"
              />
              <span className="text-slate-300 group-hover:text-white">Trending</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={e => setFormData({...formData, isFeatured: e.target.checked})}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-red-600 focus:ring-red-500"
              />
              <span className="text-slate-300 group-hover:text-white">Featured Story</span>
            </label>

             <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={formData.isVideo}
                onChange={e => setFormData({...formData, isVideo: e.target.checked})}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-red-600 focus:ring-red-500"
              />
              <span className="text-slate-300 group-hover:text-white">Video Post</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-md transition-colors"
            >
              {initialData ? 'Update Article' : 'Publish Article'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewsForm;