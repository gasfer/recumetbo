import { useState, useMemo } from "react";
import ProductService from "../services/ProductService";

export const useProducts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("");

  // Obtener los datos del servicio (DIP)
  const products = useMemo(() => ProductService.getProducts(), []);
  const categories = useMemo(() => ProductService.getCategories(), []);
  const materialTypes = useMemo(() => ProductService.getMaterialTypes(), []);

  // Filtrar productos (SRP)
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "" || product.category === selectedCategory;
      const matchesMaterial =
        selectedMaterial === "" || product.materialType === selectedMaterial;
      return matchesSearch && matchesCategory && matchesMaterial;
    });
  }, [products, searchTerm, selectedCategory, selectedMaterial]);

  // Descargar catálogo de productos filtrados (SRP)
  const handleDownloadCatalog = () => {
    const catalogText = filteredProducts
      .map(
        (p) =>
          `Producto: ${p.title}\nCategoría: ${p.category}\nMaterial: ${p.materialType}\nDescripción: ${p.description}\nDetalles: ${
            p.details || "N/A"
          }\n---`
      )
      .join("\n\n");

    const blob = new Blob([catalogText], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "catalogo_productos.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert(
      "¡Catálogo descargado! Ahora tienes todos los detalles de nuestros metales en tus manos. ¡Qué emoción!"
    );
  };

  return {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedMaterial,
    setSelectedMaterial,
    categories,
    materialTypes,
    filteredProducts,
    handleDownloadCatalog,
  };
};

export default useProducts;
