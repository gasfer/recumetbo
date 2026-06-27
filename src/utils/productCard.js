import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Download } from 'lucide-react';

const productCard = ({ product, index }) => {
  const categoryColors = {
    'Ferroso': { bg: 'bg-[#DFD600]', text: 'text-black font-bold' },
    'No Ferroso': { bg: 'bg-[#00B04E]', text: 'text-white font-bold' },
  };

  const colors = categoryColors[product.category] || { bg: 'bg-gray-700', text: 'text-white' };

  const handleDownload = () => {
    alert(`Descargando información de ${product.title}... ¡Imagina que ya lo tienes!`);
    // Aquí iría la lógica real para descargar el catálogo o la ficha técnica del producto
  };

  const handleViewDetails = () => {
    alert(`Mostrando detalles de ${product.title}: ${product.details || 'No hay detalles adicionales por ahora.'}`);
    // Aquí iría la lógica para abrir un modal o navegar a una página de detalles
  };

  return (
    <motion.div
      className="group relative bg-[#121212] rounded-2xl overflow-hidden border border-[#1E5B3A]/20 hover:border-[#00B04E]/30 shadow-2xl transition-all duration-500"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.5 }}
      whileHover={{ scale: 1.03 }}
    >
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex space-x-4">
            <motion.button 
              onClick={handleViewDetails}
              className="bg-white/90 text-[#272724] p-3 rounded-full hover:bg-white transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Ver detalles de ${product.title}`}
            >
              <Eye className="w-5 h-5" />
            </motion.button>
            <motion.button 
              onClick={handleDownload}
              className="bg-[#00B04E] text-white p-3 rounded-full hover:bg-[#1E5B3A] transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Descargar información de ${product.title}`}
            >
              <Download className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Category Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${colors.bg} ${colors.text}`}>
          {product.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00B04E] transition-colors duration-300">
          {product.title}
        </h3>
        <p className="text-gray-400 leading-relaxed text-sm">
          {product.description}
        </p>
      </div>
    </motion.div>
  );
};

export default productCard;