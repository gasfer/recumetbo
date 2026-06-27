import { useLanguage } from "../i18n/LanguageContext";
import translations from "../i18n/translations";

const useTranslation = () => {
  const { lang, toggleLanguage } = useLanguage();

  const t = (section, key) => {
    return translations[lang]?.[section]?.[key] ?? key;
  };

  return { t, lang, toggleLanguage };
};

export default useTranslation;
