import React from "react";
import { motion } from "framer-motion";
import { Radio } from "lucide-react";
import { useNews } from "@/context/NewsContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const BreakingNews = () => {
  const { t } = useTranslation();
  const { news } = useNews();
  const navigate = useNavigate();

  // Filter for breaking news
  const breakingNewsItems = news.filter((item) => item.isBreaking);

  // If no breaking news, fallback to latest 5
  const displayItems =
    breakingNewsItems.length > 0 ? breakingNewsItems : news.slice(0, 5);

  const handleNewsClick = (id) => {
    navigate(`/news/${id}`);
  };

  return (
    <div className="bg-red-600 text-white py-3 overflow-hidden relative z-40">
      <div className="container mx-auto px-4 flex items-center">
        {/* Label */}
        <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 font-bold whitespace-nowrap mr-4 shadow-md z-10">
          <Radio className="w-4 h-4 animate-pulse" />
          <span>{t("breakingNews")}</span>
        </div>

        {/* Scrolling News */}
        <div className="flex-1 overflow-hidden">
          <motion.div
            className="flex gap-12 whitespace-nowrap"
            animate={{ x: [0, -2000] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...displayItems, ...displayItems].map((item, index) => (
              <span
                key={`${item.id}-${index}`}
                className="font-medium cursor-pointer hover:underline hover:text-red-100 transition-colors"
                onClick={() => handleNewsClick(item.id)}
              >
                • {item.title}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BreakingNews;
