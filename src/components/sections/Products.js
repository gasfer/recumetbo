import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Download, Search } from "lucide-react";

import useProducts from "../../hooks/useProducts.js"; 
import ProductCard from "../../utils/productCard.js"; 
import ProductFilters from "../../utils/ProductFilters.js";

const Products = () => {
  const {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedMaterial,
    setSelectedMaterial,
    categories,
    materialTypes,
    filteredProducts,
    handleDownloadCatalog
  } = useProducts();

  return (
    <div className="min-h-screen bg-[#000000]">
      <section id="productos" className="relative bg-[#000000] py-20 border-t border-[#1E5B3A]/20">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Encabezado */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <h2 className="text-4xl font-black text-white mb-4">
              Nuestros Productos Brillantes
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Metales reciclados de la más alta calidad, listos para su
              reutilización en diversas industrias con certificación de
              sostenibilidad. ¡Pura joya!
            </p>
          </motion.div>

          {/* Filtros */}
          <ProductFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedMaterial={selectedMaterial}
            onMaterialChange={setSelectedMaterial}
            categories={categories}
            materialTypes={materialTypes}
          />

          {/* Resultados */}
          {filteredProducts.length === 0 ? (
            <motion.div
              className="bg-[#121212] border border-[#1E5B3A]/20 rounded-3xl p-12 text-center shadow-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-24 h-24 bg-gradient-to-br from-red-950/40 to-orange-950/40 border border-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                ¡Vaya, no encontramos ese metal!
              </h3>
              <p className="text-gray-400 font-medium">
                Intenta ajustar tus filtros o buscar otro nombre. ¡Seguro que
                tenemos lo que buscas!
              </p>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}

          {/* Botón de descarga */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <motion.button
              onClick={handleDownloadCatalog}
              className="bg-[#00B04E] hover:bg-[#1E5B3A] text-white px-8 py-4 rounded-full font-extrabold text-lg transition-colors duration-300 flex items-center justify-center mx-auto gap-3 shadow-[0_0_20px_rgba(0,176,78,0.4)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-6 h-6 text-white" />
              Descargar Catálogo Completo
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
