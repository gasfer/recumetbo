import React from "react";
import { motion } from "framer-motion";
import { Globe, Sun, Moon } from "lucide-react";
import { FaFire } from "react-icons/fa";
import useTranslation from "../hooks/useTranslation";
import { useTheme } from "../i18n/ThemeContext";

const TopBar = () => {
  const { t, lang, toggleLanguage } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div
      className="fixed top-0 left-0 w-full z-[9999] bg-[#000000] text-white border-b border-white/5 py-1.5 sm:py-2"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 md:px-12 flex justify-between items-center text-xs md:text-sm font-semibold">

        {/* Left: Ver Casos Reales */}
        <a
          href="https://www.tiktok.com/@recumetbolivia"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1 hover:text-[#DFD600] transition"
        >
          <FaFire className="w-4 h-4 text-yellow-400 animate-pulse" />
          <span className="text-[#cccccc] hover:text-white">{t("topbar", "tiktok")}</span>
        </a>

        {/* Right Actions */}
        <div className="flex items-center space-x-3 md:space-x-5">

          {/* Language Toggle */}
          <motion.button
            onClick={toggleLanguage}
            className="flex items-center space-x-1.5 text-[#cccccc] hover:text-[#00B04E] transition-colors duration-200 border border-white/10 hover:border-[#00B04E]/40 px-2.5 py-1 rounded-full"
            whileTap={{ scale: 0.93 }}
            title={lang === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="font-bold tracking-wider text-[11px]">
              {lang === "es" ? "ES" : "EN"}
            </span>
            <span className="text-white/30">|</span>
            <span className="text-[10px] text-gray-500">
              {lang === "es" ? "EN" : "ES"}
            </span>
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            className="flex items-center space-x-1.5 text-[#cccccc] hover:text-[#DFD600] transition-colors duration-200 border border-white/10 hover:border-[#DFD600]/40 px-2.5 py-1 rounded-full"
            whileTap={{ scale: 0.93 }}
            title={theme === "dark" ? "Modo Claro" : "Modo Oscuro"}
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-3.5 h-3.5" />
                <span className="text-[11px] font-semibold">{t("topbar", "light")}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span className="text-[11px] font-semibold">{t("topbar", "dark")}</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default TopBar;
