import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useTranslation from "../../hooks/useTranslation";

// Cargar dinámicamente las imágenes
import image1 from "../../assets/images/slider/image1.jpg";
import image2 from "../../assets/images/slider/image2.jpg";
import image3 from "../../assets/images/slider/image3.jpg";
import image4 from "../../assets/images/slider/image4.jpg";
import image5 from "../../assets/images/slider/image5.jpg";
import image7 from "../../assets/images/slider/image7.jpg";
import image8 from "../../assets/images/slider/image8.jpg";
import image9 from "../../assets/images/slider/image9.jpg";

const images = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image7,
  image8,
  image9,
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const { t } = useTranslation();

  // Cambiar imagen cada 6 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [current]);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const handleSelect = (index) => {
    setCurrent(index);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Slider de imágenes */}
      <AnimatePresence mode="wait">
        {images.map((img, index) =>
          index === current ? (
            <motion.div
              key={index}
              className="absolute inset-0 z-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <img
                src={img}
                alt={`slider ${index + 1}`}
                className="w-full h-full object-cover"
              />
              {/* Tinte oscuro verde de alta calidad (un poco más claro para iluminar las imágenes) */}
              <div className="absolute inset-0 bg-[#011a0e]/45 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {/* Flechas navegación */}
      <div className="absolute inset-y-0 right-4 sm:right-8 flex flex-col justify-center gap-4 z-20">
        <button
          onClick={handlePrev}
          className="p-2 sm:p-3 bg-black/40 border border-white/10 hover:border-[#00B04E] rounded-full hover:bg-black/60 transition-colors"
          aria-label="Anterior"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={handleNext}
          className="p-2 sm:p-3 bg-black/40 border border-white/10 hover:border-[#00B04E] rounded-full hover:bg-black/60 transition-colors"
          aria-label="Siguiente"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Indicadores estilo barra horizontal en la parte inferior izquierda */}
      <div className="absolute bottom-8 left-4 sm:left-12 md:left-24 flex gap-1.5 z-20">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => handleSelect(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current ? "w-8 bg-[#00B04E]" : "w-2.5 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>

      {/* Contenido central alineado a la izquierda */}
      <div className="relative z-10 flex flex-col justify-center items-start text-left text-white min-h-screen px-4 sm:px-12 md:px-24 max-w-7xl mx-auto pt-28">
        
        {/* Píldora/Badge de orgullo boliviano */}
        <motion.div
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#00B04E]/30 bg-[#00B04E]/10 text-[#00B04E] text-xs font-bold tracking-wide mb-6 uppercase"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[10px]"></span>
          <span className="text-[11px] tracking-wider font-semibold">{t("hero", "badge")}</span>
        </motion.div>

        {/* Título adaptado a la captura de pantalla */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-left max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t("hero", "title1")} <br />
          {t("hero", "title2")} <br />
          {t("hero", "title3")} <span className="text-[#00B04E] font-extrabold">{t("hero", "titleGreen")}</span>
          <span className="font-signature text-[#DFD600] text-5xl sm:text-6xl md:text-7xl lg:text-8xl ml-3 font-normal inline-block transform rotate-[-2deg] select-none">
            {t("hero", "titleScript")}
          </span>
        </motion.h1>

        {/* Descripción */}
        <motion.p
          className="text-[#dddddd] text-sm sm:text-base md:text-lg max-w-xl mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {t("hero", "description")}
        </motion.p>

        {/* Botones de acción alineados a la izquierda */}
        <motion.div
          className="flex flex-wrap gap-4 items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Botón principal verde brillante */}
          <motion.button
            className="bg-[#00B04E] hover:bg-[#1E5B3A] text-white font-extrabold px-6 sm:px-8 py-3.5 rounded-full shadow-[0_0_20px_rgba(0,176,78,0.4)] transition-all duration-300 flex items-center space-x-1.5 hover:scale-105"
            whileTap={{ scale: 0.95 }}
          >
            <span>{t("hero", "cta1")}</span>
            <span className="font-semibold text-xs ml-1">&gt;</span>
          </motion.button>

          {/* Botón secundario outline */}
          <motion.button
            className="border border-white/20 hover:border-white text-white hover:bg-white/5 px-6 sm:px-8 py-3.5 rounded-full font-bold transition-colors duration-300 hover:scale-105"
            whileTap={{ scale: 0.95 }}
          >
            {t("hero", "cta2")}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

