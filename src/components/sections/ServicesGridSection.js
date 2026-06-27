import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaBuilding, 
  FaLaptop, 
  FaIndustry, 
  FaGlobe, 
  FaChevronLeft, 
  FaChevronRight, 
  FaTimes,
  FaRocket,
  FaRecycle,
  FaCheckCircle,
  FaFileAlt,
  FaShieldAlt,
  FaSeedling,
  FaHome,
  FaTags,
  FaTrophy,
  FaUserCog,
  FaMobileAlt,
  FaDollarSign,
  FaTruck,
  FaBalanceScale,
  FaCog,
  FaHandshake
} from "react-icons/fa";

import { servicesData } from "../../data/servicesData.js";

// Helper para mapear nombres de iconos a componentes JSX (SRP)
const getIcon = (name, serviceKey) => {
  const colorClass = serviceKey === "pymes" ? "text-[#F6AB00]" : (serviceKey === "exportacion" ? "text-slate-400" : "text-[#00E676]");
  const mainColorClass = serviceKey === "pymes" ? "text-[#F6AB00]" : (serviceKey === "exportacion" ? "text-white" : "text-[#00E676]");
  switch (name) {
    case "building": return <FaBuilding size={40} className={mainColorClass} />;
    case "home": return <FaHome size={40} className={mainColorClass} />;
    case "industry": return <FaIndustry size={40} className={mainColorClass} />;
    case "globe": return <FaGlobe size={40} className={mainColorClass} />;
    
    case "recycle": return <FaRecycle size={24} className={colorClass} />;
    case "file": return <FaFileAlt size={24} className={colorClass} />;
    case "shield": return <FaShieldAlt size={24} className={colorClass} />;
    case "seedling": return <FaSeedling size={24} className={colorClass} />;
    
    case "truck": return <FaTruck size={24} className={colorClass} />;
    case "balance": return <FaBalanceScale size={24} className={colorClass} />;
    case "tags": return <FaTags size={24} className={colorClass} />;
    case "userCog": return <FaUserCog size={24} className={colorClass} />;
    
    case "dollar": return <FaDollarSign size={24} className={colorClass} />;
    case "check": return <FaCheckCircle size={24} className={colorClass} />;
    case "cog": return <FaCog size={24} className={colorClass} />;
    case "handshake": return <FaHandshake size={24} className={colorClass} />;
    default: return null;
  }
};

const ServicesGridSection = () => {
  const [selected, setSelected] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true); // Estado para la animación de carga

  useEffect(() => {
    // Simular una carga de datos
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); // Simula 1 segundo de carga

    return () => clearTimeout(timer);
  }, []);

  const nextSlide = () => {
    if (selected) {
      setCurrentSlide((prev) => (prev + 1) % selected.slides.length);
    }
  };

  const prevSlide = () => {
    if (selected) {
      setCurrentSlide((prev) => (prev - 1 + selected.slides.length) % selected.slides.length);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleModalOpen = (service) => {
    setSelected(service);
    setCurrentSlide(0);
  };

  // Get primary color
  const getPrimaryColor = (serviceKey) => {
    switch (serviceKey) {
      case "empresas": return "#00E676";
      case "pymes": return "#F6AB00";
      case "acopiadores": return "#00E676";
      case "exportacion": return "#94A3B8";
      default: return "#00E676";
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-[#010905] via-[#050505] to-[#020d06] py-20 border-t border-white/5">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#00B04E]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#DFD600]/5 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Título */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <FaRecycle size={60} className="text-[#00B04E] mx-auto mb-5 drop-shadow-lg" />
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3 sm:mb-4 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Nuestros Servicios de Reciclaje y Gestión de Metales
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-gray-400 max-w-4xl mx-auto leading-relaxed font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Conectamos sostenibilidad con eficiencia en cada etapa: residuos
            industriales, electrónicos, compra local y comercio internacional.
          </motion.p>
        </motion.div>

        {/* Grid con animación de carga */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center items-center h-64"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-t-4 border-[#00B04E] border-t-transparent rounded-full"
              ></motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
            >
              {servicesData.map((item, index) => (
                <motion.div
                  key={item.key}
                  className="relative group bg-[#121212] rounded-2xl p-6 sm:p-8 border border-[#1E5B3A]/20 hover:border-[#00B04E]/30 flex flex-col items-center text-center transition-all duration-300 ease-in-out"
                  initial={{ opacity: 0, y: 50, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1, type: "spring", bounce: 0.3 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  viewport={{ once: true }}
                >
                  <div className="mb-4 sm:mb-6">{getIcon(item.iconName, item.key)}</div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm sm:text-base line-clamp-3 mb-4 sm:mb-6">{item.description}</p>
                  <motion.button
                    onClick={() => handleModalOpen(item)}
                    className="relative overflow-hidden bg-[#00B04E] hover:bg-[#1E5B3A] text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-extrabold text-sm sm:text-base shadow-md transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Ver beneficios
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="bg-[#121212] rounded-2xl shadow-2xl w-full max-w-md md:max-w-xl lg:max-w-3xl relative flex flex-col max-h-[90vh] overflow-hidden border border-white/10" 
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              style={{ borderTop: `8px solid ${getPrimaryColor(selected.key)}` }}
            >
              {/* Header */}
              <div className="text-white p-6 sm:p-8 relative flex-shrink-0" style={{ backgroundColor: `${getPrimaryColor(selected.key)}22` }}>
                <motion.button
                  onClick={() => setSelected(null)}
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 rounded-full p-2 sm:p-3 transition-all duration-200"
                >
                  <FaTimes size={18} className="text-white" />
                </motion.button>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div className="p-3 bg-white/5 rounded-xl">{getIcon(selected.iconName, selected.key)}</div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-2xl sm:text-3xl font-black mb-1 text-white">{selected.title}</h2>
                    <p className="text-gray-300 text-sm sm:text-base font-medium">{selected.description}</p>
                  </div>
                </div>

                {/* Paginador superior */}
                <div className="flex justify-center gap-2 mt-4">
                  {selected.slides.map((_, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? "w-6 bg-[#00B04E]" : "w-2 bg-white/30"}`}
                      whileHover={{ scale: 1.2 }}
                      animate={{ opacity: currentSlide === idx ? 1 : 0.6 }}
                    />
                  ))}
                </div>
              </div>

              {/* Contenido */}
              <div className="relative p-6 sm:p-8 flex-grow overflow-y-auto bg-slate-950"> 
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                    className="text-center"
                  >
                    <div className="flex justify-center mb-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center justify-center gap-2">
                        {getIcon(selected.slides[currentSlide].iconName, selected.key)}
                        {selected.slides[currentSlide].title}
                      </h3>
                    </div>
                    <ul className="space-y-3 max-w-md mx-auto">
                      {selected.slides[currentSlide].content.map((point, i) => (
                        <motion.li
                          key={i}
                          className="flex items-center gap-3 bg-slate-900/60 p-3 rounded-lg border border-white/5 text-left text-sm sm:text-base"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <span className="text-[#00B04E]"><FaCheckCircle size={24} /></span>
                          <span className="text-gray-300">{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                {/* Botones de navegación */}
                <motion.button
                  onClick={prevSlide}
                  className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-slate-800 hover:bg-slate-700 text-white rounded-full p-2 sm:p-3 shadow-md transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaChevronLeft size={20} className="text-white" />
                </motion.button>
                <motion.button
                  onClick={nextSlide}
                  className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-slate-800 hover:bg-slate-700 text-white rounded-full p-2 sm:p-3 shadow-md transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaChevronRight size={20} className="text-white" />
                </motion.button>
              </div>

              {/* Footer */}
              <div className="bg-slate-900 border-t border-white/5 px-6 py-4 sm:px-8 sm:py-6 flex flex-col sm:flex-row justify-between items-center gap-4 flex-shrink-0">
                <p className="text-sm sm:text-base font-semibold text-gray-300 text-center sm:text-left">{selected.finalMessage}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-[#00B04E] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl font-black text-sm sm:text-base shadow-md hover:bg-[#1E5B3A] transition-all duration-300"
                >
                  <FaRocket size={20} className="text-white" />
                  {selected.ctaText}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ServicesGridSection;