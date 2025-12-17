import React, { createContext, useContext, useState, useEffect } from 'react';

const NewsContext = createContext();

export const useNews = () => {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
};

const INITIAL_DATA = [
  {
    id: '1',
    title: "Parliament passes major economic reform bill with unanimous support",
    description: "In a historic session, the parliament has cleared the way for new economic policies.",
    category: "Politics",
    author: "Rajesh Kumar",
    publishDate: "2024-03-15",
    image: "https://images.unsplash.com/photo-1595872018818-97555653a011",
    isBreaking: true,
    isTrending: false,
    isFeatured: false,
    views: "1.2M"
  },
  {
    id: '2',
    title: "Bihar government announces new education policy for rural areas",
    description: "Focusing on digital literacy, the new policy aims to transform rural education.",
    category: "Bihar",
    author: "Sneha Singh",
    publishDate: "2024-03-15",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    isBreaking: true,
    isTrending: true,
    isFeatured: false,
    views: "980K"
  },
  {
    id: '3',
    title: "Prime Minister Announces Major Policy Reforms for Economic Growth",
    description: "Comprehensive plan targets doubling GDP by 2030 with focus on manufacturing and digital infrastructure. The new initiative promises to create millions of jobs and position India as a global manufacturing hub.",
    category: "Politics",
    author: "Amit Shah",
    publishDate: "2024-03-14",
    image: "https://images.unsplash.com/photo-1595872018818-97555653a011",
    isBreaking: false,
    isTrending: true,
    isFeatured: true,
    views: "2.5M"
  },
  {
    id: '4',
    title: "Cricket World Cup: India's Historic Victory",
    description: "Team India lifts the cup after a thrilling final match.",
    category: "Sports",
    author: "Vikram Rathour",
    publishDate: "2024-03-13",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    isBreaking: true,
    isTrending: true,
    isFeatured: false,
    views: "5M"
  },
  {
    id: '5',
    title: "Tech giant announces revolutionary AI breakthrough",
    description: "The new AI model can predict weather patterns with 99% accuracy.",
    category: "Technology",
    author: "Sundar P.",
    publishDate: "2024-03-15",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
    isBreaking: true,
    isTrending: true,
    isFeatured: false,
    views: "1.4M"
  },
  {
    id: '6',
    title: "Patna Smart City Project Reaches 75% Completion Milestone",
    description: "Infrastructure development in the capital city sees rapid progress.",
    category: "Patna",
    author: "Local Correspondent",
    publishDate: "2024-03-14",
    image: "https://images.unsplash.com/photo-1449824913929-49aa7149c435",
    isBreaking: false,
    isTrending: true,
    isFeatured: false,
    views: "654K"
  },
  {
    id: '7',
    title: "Live: Parliament Session Debate on Economic Policies",
    description: "Watch live debate on the new finance bill.",
    category: "Politics",
    author: "Editor Desk",
    publishDate: "2024-03-15",
    image: "https://images.unsplash.com/photo-1529104661501-58711d9a8a43",
    isBreaking: false,
    isTrending: false,
    isFeatured: false,
    isVideo: true,
    videoDuration: "45:23",
    views: "125K"
  },
  {
    id: '8',
    title: "Stock Market Hits All-Time High Amid Economic Optimism",
    description: "Sensex crosses historic mark as foreign investors pump money.",
    category: "Business",
    author: "Finance Team",
    publishDate: "2024-03-14",
    image: "https://images.unsplash.com/photo-1611974765270-ca1258634369",
    isBreaking: false,
    isTrending: true,
    isFeatured: false,
    views: "1.8M"
  }
];

export const NewsProvider = ({ children }) => {
  const [news, setNews] = useState(() => {
    const saved = localStorage.getItem('newsData');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('newsData', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('isAdmin', isAdmin);
  }, [isAdmin]);

  const login = (email, password) => {
    // Dummy authentication
    if (email === 'admin@news.com' && password === 'admin123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
  };

  const addNews = (article) => {
    const newArticle = { ...article, id: Date.now().toString(), views: '0' };
    setNews([newArticle, ...news]);
  };

  const updateNews = (id, updatedData) => {
    setNews(news.map(item => item.id === id ? { ...item, ...updatedData } : item));
  };

  const deleteNews = (id) => {
    setNews(news.filter(item => item.id !== id));
  };

  return (
    <NewsContext.Provider value={{ 
      news, 
      isAdmin, 
      login, 
      logout, 
      addNews, 
      updateNews, 
      deleteNews 
    }}>
      {children}
    </NewsContext.Provider>
  );
};