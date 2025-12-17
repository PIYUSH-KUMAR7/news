import React, { useState } from "react";
import { Calendar, Menu, Search, User, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t } = useTranslation();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { key: "national", path: "/category/National" },
    { key: "bihar", path: "/category/Bihar" },
    { key: "politics", path: "/category/Politics" },
    { key: "business", path: "/category/Business" },
    { key: "sports", path: "/category/Sports" },
    { key: "technology", path: "/category/Technology" },
  ];

  return (
    <header className="bg-white border-b-4 border-red-600 sticky top-0 z-50 shadow-md">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4" />
            <span>{today}</span>
          </div>
          <Link to="/admin" className="hover:text-red-500 transition-colors">
            <User className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2"
            >
              <div className="bg-red-600 text-white px-4 py-2 font-bold text-2xl md:text-3xl">
                {t("brandAaj")}
              </div>
              <div className="text-slate-900 font-bold text-2xl md:text-3xl">
                {t("brandBharat")}
              </div>
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              to="/"
              className="text-slate-700 hover:text-red-600 font-semibold"
            >
              {t("home")}
            </Link>

            {navLinks.map((link) => (
              <Link
                key={link.key}
                to={link.path}
                className="text-slate-700 hover:text-red-600 font-semibold"
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          {/* Search + Mobile */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 300, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    onSubmit={handleSearch}
                    className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-white shadow-lg rounded-full overflow-hidden border"
                  >
                    <input
                      type="text"
                      placeholder={t("searchPlaceholder")}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-4 py-2 outline-none text-sm"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setIsSearchOpen(false)}
                      className="p-2 text-slate-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              <button
                onClick={() =>
                  isSearchOpen
                    ? handleSearch({ preventDefault: () => {} })
                    : setIsSearchOpen(true)
                }
                className={`p-2 rounded-full ${
                  isSearchOpen
                    ? "bg-red-600 text-white"
                    : "hover:bg-slate-100"
                }`}
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-full"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-slate-50 border-t"
          >
            <div className="container mx-auto px-4 py-4 space-y-4">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-semibold"
              >
                {t("home")}
              </Link>

              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-semibold"
                >
                  {t(link.key)}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
