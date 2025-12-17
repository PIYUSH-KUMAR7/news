import React from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { useNews } from "@/context/NewsContext";
import { useTranslation } from "react-i18next";

const Categories = () => {
  const { t } = useTranslation();
  const { news } = useNews();

  // Static category config (design stays same)
  const baseCategories = [
    { key: "national", name: "National", image: "https://images.unsplash.com/photo-1595872018818-97555653a011" },
    { key: "bihar", name: "Bihar", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7" },
    { key: "patna", name: "Patna", image: "https://images.unsplash.com/photo-1449824913929-49aa7149c435" },
    { key: "politics", name: "Politics", image: "https://images.unsplash.com/photo-1529104661501-58711d9a8a43" },
    { key: "business", name: "Business", image: "https://images.unsplash.com/photo-1611974765270-ca1258634369" },
    { key: "technology", name: "Technology", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e" },
    { key: "sports", name: "Sports", image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da" },
    { key: "entertainment", name: "Entertainment", image: "https://images.unsplash.com/photo-1499364615650-ec387c1479c6" },
  ];

  const categories = baseCategories.map((cat) => ({
    ...cat,
    count: news.filter((n) => n.category === cat.name).length,
  }));

  return (
    <section className="my-8">
      {/* Section Title */}
      <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-red-600">
        <Layers className="w-6 h-6 text-red-600" />
        <h2 className="text-2xl font-bold text-slate-900">
          {t("browseByCategory")}
        </h2>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.key}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group cursor-pointer relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all"
          >
            <div className="relative h-32">
              <img
                src={category.image}
                alt={t(category.key)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-white font-bold text-lg mb-1">
                  {t(category.key)}
                </h3>
                <span className="text-white/80 text-xs">
                  {category.count} {t("articles")}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
