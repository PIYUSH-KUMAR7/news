import React from "react";
import { useTranslation } from "react-i18next";

import Header from "@/components/Header";
import BreakingNews from "@/components/BreakingNews";
import TopHeadlines from "@/components/TopHeadlines";
import FeaturedNews from "@/components/FeaturedNews";
import LatestNews from "@/components/LatestNews";
import Categories from "@/components/Categories";
import TrendingNews from "@/components/TrendingNews";
import VideoNews from "@/components/VideoNews";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/LanguageSwitcher";

function Home() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Language Selector */}
      <div className="border-b bg-gray-50">
        <div className="container mx-auto px-4 py-2">
          <LanguageSwitcher />
        </div>
      </div>

      {/* Breaking News */}
      <BreakingNews />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Section Title */}
        <h2 className="text-2xl font-bold mb-6">
          {t("latestNews")}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Section */}
          <div className="lg:col-span-2 space-y-6">
            <TopHeadlines />
            <FeaturedNews />
            <Categories />
            <VideoNews />
            <LatestNews />
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1">
            <TrendingNews />
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
