import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div className="flex gap-3 text-sm">
      <button onClick={() => i18n.changeLanguage("en")}>English</button>
      <button onClick={() => i18n.changeLanguage("hi")}>हिन्दी</button>
      <button onClick={() => i18n.changeLanguage("mr")}>मराठी</button>
      <button onClick={() => i18n.changeLanguage("pa")}>ਪੰਜਾਬੀ</button>
      <button onClick={() => i18n.changeLanguage("bn")}>বাংলা</button>
      <button onClick={() => i18n.changeLanguage("gu")}>ગુજરાતી</button>
      <button onClick={() => i18n.changeLanguage("ta")}>தமிழ்</button>
      <button onClick={() => i18n.changeLanguage("te")}>తెలుగు</button>
    </div>
  );
}
