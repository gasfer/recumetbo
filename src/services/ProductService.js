import productsData from "../data/productsData.js";

class ProductService {
  /**
   * Obtiene todos los productos disponibles.
   * Cumple con DIP al actuar como un intermediario; si cambiamos a una API,
   * solo modificamos este método.
   */
  static getProducts() {
    return productsData;
  }

  /**
   * Obtiene las categorías de productos únicas.
   */
  static getCategories() {
    return [...new Set(productsData.map((p) => p.category))];
  }

  /**
   * Obtiene los tipos de material únicos.
   */
  static getMaterialTypes() {
    return [...new Set(productsData.map((p) => p.materialType))];
  }
}

export default ProductService;
