import React from 'react';
import Header from '@/components/Header';
import BreakingNews from '@/components/BreakingNews';
import TopHeadlines from '@/components/TopHeadlines';
import FeaturedNews from '@/components/FeaturedNews';
import LatestNews from '@/components/LatestNews';
import Categories from '@/components/Categories';
import TrendingNews from '@/components/TrendingNews';
import VideoNews from '@/components/VideoNews';
import Footer from '@/components/Footer';

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <BreakingNews />
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TopHeadlines />
            <FeaturedNews />
            <Categories />
            <VideoNews />
            <LatestNews />
          </div>
          <div className="lg:col-span-1">
            <TrendingNews />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;