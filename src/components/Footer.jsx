import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-red-600 px-3 py-2 font-bold text-xl">
                {t("brandNews")}
              </div>
              <div className="font-bold text-xl">
                {t("brandChannel")}
              </div>
            </div>
            <p className="text-slate-400 text-sm">
              {t("footerDescription")}
            </p>
          </div>

          <div>
            <span className="text-lg font-bold block border-b-2 border-red-600 pb-2 mb-4">
              {t("quickLinks")}
            </span>
            <nav className="space-y-2 text-sm text-slate-400">
              <span>{t("aboutUs")}</span>
              <span>{t("contactUs")}</span>
              <span>{t("advertise")}</span>
              <span>{t("privacyPolicy")}</span>
              <span>{t("terms")}</span>
            </nav>
          </div>

          <div>
            <span className="text-lg font-bold block border-b-2 border-red-600 pb-2 mb-4">
              {t("categories")}
            </span>
            <nav className="space-y-2 text-sm text-slate-400">
              <span>{t("national")}</span>
              <span>{t("bihar")}</span>
              <span>{t("patna")}</span>
              <span>{t("politics")}</span>
              <span>{t("business")}</span>
            </nav>
          </div>

          <div>
            <span className="text-lg font-bold block border-b-2 border-red-600 pb-2 mb-4">
              {t("contactInfo")}
            </span>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex gap-2">
                <MapPin className="w-4 h-4" />
                <span>{t("address")}</span>
              </div>
              <div className="flex gap-2">
                <Phone className="w-4 h-4" />
                <span>{t("phone")}</span>
              </div>
              <div className="flex gap-2">
                <Mail className="w-4 h-4" />
                <span>{t("email")}</span>
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <Facebook />
              <Twitter />
              <Instagram />
              <Youtube />
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center">
          <p className="text-slate-400 text-sm">
            © {currentYear} {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
