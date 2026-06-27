import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Eye, Recycle, X, Award } from "lucide-react";
import useTranslation from "../../hooks/useTranslation";

import image1 from "../../assets/images/about/history-2002.jpg";
import image2 from "../../assets/images/about/history-2006.jpg";
import image3 from "../../assets/images/about/history-2018.jpg";
import image4 from "../../assets/images/about/history-2021.jpg";

const timeline = [
  {
    year: "2001",
    date: "21 May",
    title: "Nace RECUMET",
    text: "En Cochabamba comienza un emprendimiento familiar impulsado por el trabajo, la perseverancia y la visión de transformar materiales en nuevas oportunidades.",
     img: image1,
  },
  {
    year: "2002",
    title: "Formalización RECUMET SRL",
    text: "La empresa consolida su estructura legal, iniciando una etapa de crecimiento sostenido y profesionalización.",
    img: image1,
  },
  {
    year: "2004",
    title: "Primer camión propio",
    text: "Se incorpora el primer camión a la flota, ampliando el alcance de recolección y servicio a clientes industriales.",
  },
  {
    year: "2007",
    title: "Primera maquinaria industrial",
    text: "Se incorpora maquinaria especializada para el procesamiento de metales ferrosos y no ferrosos.",
    img: image2,
  },
  {
    year: "2010",
    title: "Balanza para camiones",
    text: "Se implementa una balanza industrial que aporta precisión, transparencia y confianza a cada operación.",
  },
  {
    year: "2012",
    title: "Proyecto Estadio Bolívar",
    text: "Participamos en el desmantelamiento del antiguo Estadio Bolívar, uno de los proyectos de recuperación de materiales más relevantes del país.",
  },
  {
    year: "2015",
    title: "Expansión a Santa Cruz",
    text: "Abrimos operaciones en Santa Cruz, acercando nuestros servicios a nuevas industrias y clientes del oriente boliviano.",
  },
  {
    year: "2018",
    title: "Certificaciones ICAM & Swisscontact",
    text: "Alianzas y certificaciones estratégicas respaldan el compromiso con la calidad, la sostenibilidad y las buenas prácticas.",
  },
  {
    year: "2019",
    title: "Primera exportación de RAEE",
    text: "Realizamos la primera exportación de Residuos de Aparatos Eléctricos y Electrónicos, consolidando nuestra especialización ambiental.",
    img: image3,
  },
  {
    year: "2020",
    title: "Continuidad en pandemia",
    text: "Frente al COVID-19 mantuvimos operaciones, protegimos las fuentes de trabajo y demostramos resiliencia en un año desafiante.",
  },
  {
    year: "2021",
    title: "Exportación directa no ferrosos",
    text: "Iniciamos la exportación directa de cobre, aluminio y otros no ferrosos, conectando el valor recuperado en Bolivia con mercados internacionales.",
    img: image4,
  },
  {
    year: "Hoy",
    title: "Más de 20 años construyendo valor",
    text: "Operaciones en Cochabamba y Santa Cruz, exportaciones internacionales, gestión RAEE y un equipo comprometido con el desarrollo sostenible de Bolivia. Y la historia continúa…",
  },
];

const AboutUs = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const { t } = useTranslation();

  return (
    <section className="text-white relative bg-[#000000] py-20 border-t border-[#1E5B3A]/20">
      {/* Hero / Header */}
      <div className="max-w-5xl mx-auto px-6 pt-16 pb-12 text-center flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs sm:text-sm font-bold tracking-widest text-[#00B04E] uppercase mb-4"
        >
          {t("about", "label")}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6"
        >
          {t("about", "title1")}{" "}
          <span className="font-signature text-[#DFD600] text-5xl sm:text-6xl md:text-7xl font-normal inline-block transform rotate-[-2deg] select-none ml-2">
            {t("about", "titleScript")}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-lg md:text-xl text-gray-300 leading-relaxed font-medium max-w-3xl"
        >
          {t("about", "subtitle")}
        </motion.p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-7xl mx-auto px-4 md:px-12 py-16">
        {/* Badge superior de hitos */}
        <div className="flex flex-col items-center mb-16 relative z-10">
          <span className="bg-[#1E5B3A]/30 border border-[#00B04E]/30 text-[#DFD600] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-2">
            {t("about", "badge")}
          </span>
          <span className="text-gray-400 text-sm font-semibold">{t("about", "hitos")}</span>
        </div>

        {/* Tronco central */}
        <motion.div
          className="absolute left-1/2 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#00B04E] via-[#1E5B3A] to-[#DFD600] rounded-full z-0"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative flex flex-col gap-20">
          {timeline.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -150 : 150 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`flex relative w-full 
                  justify-center 
                  md:${isLeft ? "justify-end pr-[52%]" : "justify-start pl-[52%]"}`}
              >
                {/* Nodo */}
                <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-slate-950 border-4 border-[#00B04E] shadow-lg z-20"></div>

                {/* Bloque flotante */}
                <motion.div
                  className="flex flex-col md:flex-row md:items-center gap-6 bg-[#121212] rounded-2xl border border-[#1E5B3A]/20 p-6 w-full cursor-pointer hover:border-[#00B04E]/30 transition-all duration-300 z-10 shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Flex row container for icon and text content */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full bg-[#DFD600]/10 border border-[#DFD600]/30 flex items-center justify-center flex-shrink-0 mt-1">
                      <Award className="w-6 h-6 text-[#DFD600]" />
                    </div>

                    <div className="flex-1 text-left">
                      <span className="text-3xl font-black text-[#DFD600] block mb-1">
                        {item.year}{item.date ? ` (${item.date})` : ""}
                      </span>
                      <h4 className="text-lg font-bold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-450 leading-snug">
                        {item.text}
                      </p>
                    </div>
                  </div>

                  {/* Imagen condicional */}
                  {item.img && (
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-28 h-20 object-cover rounded-lg shadow-md border border-[#DFD600]/20 mx-auto md:mx-0 flex-shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage(item.img);
                      }}
                    />
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Final badge */}
      <motion.div
        className="relative mt-14 flex justify-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <span className="rounded-full border border-[#1E5B3A]/40 bg-white/5 backdrop-blur-sm px-6 py-2.5 text-xs uppercase tracking-[0.25em] text-gray-400 shadow-lg">
          {t("about", "continua")}
        </span>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              key={selectedImage}
              src={selectedImage}
              alt="preview"
              className="max-w-4xl w-[90%] max-h-[90%] rounded-lg shadow-lg border border-white/10"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 bg-[#00B04E] text-white p-2 rounded-full hover:bg-[#1E5B3A] transition"
            >
              <X size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Misión y Visión */}
      <div className="mt-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border border-[#1E5B3A]/20 bg-[#121212] hover:border-[#00B04E]/30 transition duration-300 shadow-2xl"
          >
            <Eye className="w-10 h-10 text-[#00B04E] mb-4" />
            <h3 className="text-2xl font-bold mb-3 text-white">{t("about", "vision")}</h3>
            <p className="text-gray-300 leading-relaxed">{t("about", "visionText")}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border border-[#1E5B3A]/20 bg-[#121212] hover:border-[#DFD600]/30 transition duration-300 shadow-2xl"
          >
            <Target className="w-10 h-10 text-[#DFD600] mb-4" />
            <h3 className="text-2xl font-bold mb-3 text-white">{t("about", "mision")}</h3>
            <p className="text-gray-300 leading-relaxed">{t("about", "misionText")}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
