import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

import BlogFilters from "../../utils/BlogFilters";
import BlogCard from "./BlogCard"; // ajusta la ruta
import { imagesByFolder } from "../../utils/imagesByFolder.js"; // import actualizado
import useNews from "../../hooks/useNews.js";

const BlogContainer = () => {
  const {
    filters,
    filteredNews,
    handleFilterChange,
    clearFilters
  } = useNews();

  return (
    <section className="relative bg-[#000000] py-20 border-t border-[#1E5B3A]/20">
      {/* Encabezado */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-wide">
            Noticias y Actualidad
          </h2>
          <p className="mt-3 text-lg text-gray-400">
            Explora las últimas noticias filtrando por categorías, fechas o palabras clave.
          </p>
        </div>
      </div>

      {/* Contenedor de filtros */}
      <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-10">
        <BlogFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={clearFilters}
        />
      </div>

      {/* Grid de noticias */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {filteredNews.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredNews.map((news, idx) => {
                // 🔗 asignamos imágenes solo si existen en la carpeta correspondiente
                const folder = news.type?.toLowerCase();
                const images = folder ? imagesByFolder[folder] : [];
                const image = images?.[idx % images.length]; // undefined si no hay imágenes

                return (
                  <motion.div
                    key={news.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <BlogCard news={{ ...news, image }} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <p className="text-center text-gray-400 py-20 text-lg">
            No se encontraron resultados con los filtros aplicados.
          </p>
        )}
      </div>
    </section>
  );
};

export default BlogContainer;
