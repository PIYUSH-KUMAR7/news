import React, { useState } from 'react';
import { useNews } from '@/context/NewsContext';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Edit, Trash2, LogOut, LayoutDashboard, Search, Eye 
} from 'lucide-react';
import NewsForm from '@/components/admin/NewsForm';
import { Helmet } from 'react-helmet';

const AdminDashboard = () => {
  const { news, deleteNews, addNews, updateNews, logout } = useNews();
  const navigate = useNavigate();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      deleteNews(id);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data) => {
    if (editingItem) {
      updateNews(editingItem.id, data);
    } else {
      addNews(data);
    }
  };

  const filteredNews = news.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      <Helmet>
        <title>Admin Dashboard - News Channel CMS</title>
      </Helmet>

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 fixed h-full hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <div className="text-2xl font-bold text-red-500 tracking-tighter">NEWS<span className="text-white">CMS</span></div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button className="flex items-center gap-3 w-full px-4 py-3 bg-red-600/10 text-red-500 rounded-lg border border-red-600/20">
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-semibold">Dashboard</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-x-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex justify-between items-center mb-6">
           <div className="text-xl font-bold text-red-500">NEWS<span className="text-white">CMS</span></div>
           <button onClick={handleLogout}><LogOut className="w-5 h-5" /></button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Content Overview</h1>
            <p className="text-slate-400 mt-1">Manage your news articles and publications.</p>
          </div>
          
          <button 
            onClick={handleAddNew}
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-lg shadow-red-600/20"
          >
            <Plus className="w-5 h-5" />
            Add New Article
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
             <div className="text-slate-400 text-sm font-medium">Total Articles</div>
             <div className="text-2xl font-bold text-white mt-1">{news.length}</div>
          </div>
           <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
             <div className="text-slate-400 text-sm font-medium">Breaking News</div>
             <div className="text-2xl font-bold text-white mt-1">{news.filter(n => n.isBreaking).length}</div>
          </div>
           <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
             <div className="text-slate-400 text-sm font-medium">Trending</div>
             <div className="text-2xl font-bold text-white mt-1">{news.filter(n => n.isTrending).length}</div>
          </div>
           <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
             <div className="text-slate-400 text-sm font-medium">Featured</div>
             <div className="text-2xl font-bold text-white mt-1">{news.filter(n => n.isFeatured).length}</div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-red-600 outline-none"
          />
        </div>

        {/* Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 text-sm uppercase tracking-wider">
                  <th className="p-4 font-semibold">Article</th>
                  <th className="p-4 font-semibold">Category</th>
                  <th className="p-4 font-semibold">Author</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredNews.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                         <div className="w-12 h-12 rounded bg-slate-800 overflow-hidden flex-shrink-0">
                           <img src={item.image} alt="" className="w-full h-full object-cover" />
                         </div>
                         <div>
                            <div className="font-semibold text-white line-clamp-1 max-w-[200px] md:max-w-md">{item.title}</div>
                            <div className="text-xs text-slate-500 mt-1 flex gap-2">
                              <span>{item.publishDate}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1"><Eye className="w-3 h-3"/> {item.views}</span>
                            </div>
                         </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-block px-2 py-1 rounded bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-300 text-sm">{item.author}</td>
                    <td className="p-4">
                      <div className="flex gap-1">
                        {item.isBreaking && <span className="w-2 h-2 rounded-full bg-red-500" title="Breaking"></span>}
                        {item.isTrending && <span className="w-2 h-2 rounded-full bg-blue-500" title="Trending"></span>}
                        {item.isFeatured && <span className="w-2 h-2 rounded-full bg-yellow-500" title="Featured"></span>}
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleEdit(item)}
                          className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-400/10 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredNews.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              No articles found matching your search.
            </div>
          )}
        </div>
      </main>

      {/* Modal Form */}
      <NewsForm 
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingItem}
      />
    </div>
  );
};

export default AdminDashboard;