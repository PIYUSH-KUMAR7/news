import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Eye } from "lucide-react";
import { useNews } from "@/context/NewsContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const TrendingNews = () => {
  const { t } = useTranslation();
  const { news } = useNews();
  const navigate = useNavigate();

  const trending = news.filter(item => item.isTrending).slice(0, 8);

  return (
    <aside className="sticky top-24">
      <div className="bg-gradient-to-br from-red-50 to-white rounded-lg shadow-lg p-4 border border-red-100">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-red-600">
          <TrendingUp className="w-5 h-5 text-red-600" />
          <h2 className="text-xl font-bold text-slate-900">
            {t("trendingNow")}
          </h2>
        </div>

        <div className="space-y-3">
          {trending.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => navigate(`/news/${item.id}`)}
              className="group cursor-pointer p-3 bg-white rounded-lg hover:shadow-md transition-all border border-slate-100"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl font-bold text-red-600 flex-shrink-0">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <span className="inline-block bg-slate-900 text-white px-2 py-0.5 text-xs font-semibold rounded mb-1">
                    {t(item.category.toLowerCase())}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-red-600 line-clamp-2 mb-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-slate-600">
                    <Eye className="w-3 h-3" />
                    <span>
                      {item.views} {t("views")}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          {trending.length === 0 && (
            <p className="text-slate-500 text-sm text-center">
              {t("noTrendingNews")}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
};

export default TrendingNews;
