import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUp } from "lucide-react";
import useTranslation from "../hooks/useTranslation";

const Navigation = ({ activeSection, onSectionChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { t } = useTranslation();

  const menuItems = [
    { id: "inicio", label: t("nav", "inicio") },
    { id: "nosotros", label: t("nav", "nosotros") },
    { id: "servicios", label: t("nav", "servicios") },
    { id: "productos", label: t("nav", "productos") },
    { id: "galeria", label: t("nav", "galeria") },
    { id: "contacto", label: t("nav", "contacto") },
  ];

  // Detectar scroll para botón "Top" y opacidad
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        className="fixed top-[32px] sm:top-[38px] w-full z-40 bg-black/40 backdrop-blur-md border-b border-white/10 transition-all duration-300"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 80 }}
      >
        <div className="container mx-auto px-4 md:px-12">
          <div className="flex justify-between items-center py-3">
            
            {/* LOGO */}
            <motion.div
              className="flex items-center cursor-pointer space-x-2"
              whileHover={{ scale: 1.02 }}
              onClick={() => onSectionChange("inicio")}
            >
              <img
                src="recumet3.png"
                alt="RECUMET Logo"
                className="w-12 h-12 object-contain"
              />
              <div className="flex flex-col text-left">
                <span className="text-white font-extrabold text-xl tracking-tight leading-none">
                  RECUMET
                </span>
                <span className="text-[#00B04E] text-[10px] font-bold tracking-widest mt-0.5 uppercase">
                  {t("nav", "tagline")}
                </span>
              </div>
            </motion.div>

            {/* Menú Desktop */}
            <div className="hidden lg:flex items-center space-x-8">
              <div className="flex items-center space-x-6">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSectionChange(item.id)}
                    className={`relative font-semibold text-sm transition-all duration-300 px-1 py-2 ${
                      activeSection === item.id
                        ? "text-[#00B04E] border-b-2 border-[#00B04E]"
                        : "text-[#eeeeee] hover:text-[#00B04E]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Botón Cotizar / Vender */}
              <motion.button
                onClick={() => onSectionChange("contacto")}
                className="bg-[#00B04E] text-white hover:bg-[#1E5B3A] font-extrabold px-6 py-2.5 rounded-full shadow-[0_0_20px_rgba(0,176,78,0.4)] text-sm transition-all duration-300 flex items-center space-x-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{t("nav", "cta")}</span>
                <span className="font-light ml-1">&gt;</span>
              </motion.button>
            </div>

            {/* Botón Menú Hamburguesa (mobile) */}
            <motion.button
              className="lg:hidden text-white p-2 rounded-md hover:bg-white/10"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* MENU MOBILE */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center space-y-6 bg-black/95 backdrop-blur-lg lg:hidden"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3 }}
          >
            {/* Botón Cerrar en el menú móvil */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white p-2"
            >
              <X className="w-8 h-8" />
            </button>
            {menuItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => {
                  onSectionChange(item.id);
                  setIsOpen(false);
                }}
                className={`text-2xl font-bold px-6 py-3 transition-colors duration-300 ${
                  activeSection === item.id ? "text-[#00B04E]" : "text-white hover:text-[#00B04E]"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
            
            {/* Botón móvil Cotizar */}
            <motion.button
              onClick={() => {
                onSectionChange("contacto");
                setIsOpen(false);
              }}
              className="bg-[#00B04E] text-white hover:bg-[#1E5B3A] font-extrabold px-8 py-3 rounded-full text-base shadow-[0_0_15px_rgba(0,176,78,0.5)] mt-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t("nav", "cta")} &gt;
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTÓN FLOTANTE "TOP" */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            className="fixed bottom-6 right-6 bg-[#00B04E] text-white p-3 rounded-full shadow-lg hover:bg-[#1E5B3A] z-50 transition-colors"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp className="w-6 h-6 font-bold" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
