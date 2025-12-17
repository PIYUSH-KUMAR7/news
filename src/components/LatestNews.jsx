import React from "react";
import { motion } from "framer-motion";
import { Newspaper, Clock } from "lucide-react";
import { useNews } from "@/context/NewsContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const LatestNews = () => {
  const { t } = useTranslation();
  const { news } = useNews();
  const navigate = useNavigate();

  const latestNews = news.slice(0, 6);

  return (
    <section className="my-8">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-red-600">
        <Newspaper className="w-6 h-6 text-red-600" />
        <h2 className="text-2xl font-bold text-slate-900">
          {t("latestNews")}
        </h2>
      </div>

      <div className="space-y-4">
        {latestNews.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => navigate(`/news/${item.id}`)}
            className="group cursor-pointer bg-white rounded-lg shadow-md hover:shadow-xl transition-all flex gap-4 p-3 border border-slate-100"
          >
            <div className="w-32 h-24 flex-shrink-0 overflow-hidden rounded">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
              />
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-block bg-slate-900 text-white px-2 py-1 text-xs font-semibold rounded mb-2">
                  {t(item.category.toLowerCase())}
                </span>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 line-clamp-2">
                  {item.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 mt-2">
                <Clock className="w-3 h-3" />
                <span>{item.publishDate}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default LatestNews;
