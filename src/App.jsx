import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NewsProvider, useNews } from '@/context/NewsContext';
import Home from '@/pages/Home';
import AdminDashboard from '@/pages/AdminDashboard';
import AdminLogin from '@/pages/AdminLogin';
import NewsDetail from '@/pages/NewsDetail';
import VideoDetail from '@/pages/VideoDetail';
import CategoryPage from '@/pages/CategoryPage';
import SearchResults from '@/pages/SearchResults';
import { Toaster } from '@/components/ui/toaster';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAdmin } = useNews();
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

function App() {
  return (
    <NewsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/video/:id" element={<VideoDetail />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
      <Toaster />
    </NewsProvider>
  );
}

export default App;