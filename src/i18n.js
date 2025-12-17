import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      /* ===== COMMON ===== */
      home: "Home",
      searchPlaceholder: "Search news...",
      views: "views",
      articles: "articles",

      /* ===== BRAND ===== */
      brandAaj: "Aaj",
      brandBharat: "Bharat",
      brandNews: "NEWS",
      brandChannel: "CHANNEL",

      /* ===== HEADINGS ===== */
      latestNews: "Latest News",
      breakingNews: "BREAKING NEWS",
      trendingNow: "Trending Now",
      browseByCategory: "Browse by Category",
      noTrendingNews: "No trending news at the moment.",

      /* ===== CATEGORIES ===== */
      national: "National",
      bihar: "Bihar",
      patna: "Patna",
      politics: "Politics",
      business: "Business",
      technology: "Technology",
      sports: "Sports",
      entertainment: "Entertainment",

      /* ===== FOOTER ===== */
      footerDescription:
        "Your trusted source for breaking news, latest updates, and in-depth analysis.",
      quickLinks: "Quick Links",
      aboutUs: "About Us",
      contactUs: "Contact Us",
      advertise: "Advertise",
      privacyPolicy: "Privacy Policy",
      terms: "Terms of Service",
      categories: "Categories",
      contactInfo: "Contact Info",
      address: "123 News Plaza, Patna, Bihar - 800001",
      phone: "+91 612 123 4567",
      email: "contact@newschannel.com",
      copyright: "News Channel. All rights reserved.",
    },
  },

  hi: {
    translation: {
      home: "होम",
      searchPlaceholder: "खबर खोजें...",
      views: "दृश्य",
      articles: "खबरें",

      brandAaj: "आज",
      brandBharat: "भारत",
      brandNews: "समाचार",
      brandChannel: "चैनल",

      latestNews: "ताज़ा खबरें",
      breakingNews: "ब्रेकिंग न्यूज़",
      trendingNow: "ट्रेंडिंग खबरें",
      browseByCategory: "श्रेणी के अनुसार ब्राउज़ करें",
      noTrendingNews: "फिलहाल कोई ट्रेंडिंग खबर नहीं है।",

      national: "राष्ट्रीय",
      bihar: "बिहार",
      patna: "पटना",
      politics: "राजनीति",
      business: "व्यापार",
      technology: "तकनीक",
      sports: "खेल",
      entertainment: "मनोरंजन",

      footerDescription:
        "देश और दुनिया की ताज़ा और भरोसेमंद खबरों का विश्वसनीय स्रोत।",
      quickLinks: "त्वरित लिंक",
      aboutUs: "हमारे बारे में",
      contactUs: "संपर्क करें",
      advertise: "विज्ञापन",
      privacyPolicy: "गोपनीयता नीति",
      terms: "सेवा की शर्तें",
      categories: "श्रेणियाँ",
      contactInfo: "संपर्क जानकारी",
      address: "123 न्यूज़ प्लाज़ा, पटना, बिहार - 800001",
      phone: "+91 612 123 4567",
      email: "contact@newschannel.com",
      copyright: "सभी अधिकार सुरक्षित।",
    },
  },

  mr: {
    translation: {
      home: "मुख्यपृष्ठ",
      latestNews: "ताज्या बातम्या",
      breakingNews: "ब्रेकिंग बातम्या",
      trendingNow: "ट्रेंडिंग बातम्या",
      browseByCategory: "वर्गानुसार बातम्या",
      articles: "बातम्या",
      views: "पाहण्या",
    },
  },

  pa: {
    translation: {
      home: "ਮੁੱਖ ਪੰਨਾ",
      latestNews: "ਤਾਜ਼ਾ ਖ਼ਬਰਾਂ",
      breakingNews: "ਬ੍ਰੇਕਿੰਗ ਨਿਊਜ਼",
      trendingNow: "ਟ੍ਰੈਂਡਿੰਗ ਖ਼ਬਰਾਂ",
      browseByCategory: "ਸ਼੍ਰੇਣੀ ਅਨੁਸਾਰ",
      articles: "ਖ਼ਬਰਾਂ",
      views: "ਵੇਖਣਾਂ",
    },
  },

  bn: {
    translation: {
      home: "হোম",
      latestNews: "সর্বশেষ সংবাদ",
      breakingNews: "ব্রেকিং নিউজ",
      trendingNow: "ট্রেন্ডিং সংবাদ",
      browseByCategory: "বিভাগ অনুযায়ী",
      articles: "সংবাদ",
      views: "দেখা",
    },
  },

  gu: {
    translation: {
      home: "હોમ",
      latestNews: "તાજા સમાચાર",
      breakingNews: "બ્રેકિંગ સમાચાર",
      trendingNow: "ટ્રેન્ડિંગ સમાચાર",
      browseByCategory: "શ્રેણી મુજબ",
      articles: "સમાચાર",
      views: "દૃશ્યો",
    },
  },

  ta: {
    translation: {
      home: "முகப்பு",
      latestNews: "சமீபத்திய செய்திகள்",
      breakingNews: "பிரேக்கிங் செய்திகள்",
      trendingNow: "பிரபல செய்திகள்",
      browseByCategory: "வகைப்படி",
      articles: "செய்திகள்",
      views: "பார்வைகள்",
    },
  },

  te: {
    translation: {
      home: "హోమ్",
      latestNews: "తాజా వార్తలు",
      breakingNews: "బ్రేకింగ్ న్యూస్",
      trendingNow: "ట్రెండింగ్ వార్తలు",
      browseByCategory: "వర్గాల వారీగా",
      articles: "వార్తలు",
      views: "వీక్షణలు",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
