import { newsData } from "../data/newsData.js";

class NewsService {
  /**
   * Obtiene la lista completa de noticias.
   * Cumple con DIP al desacoplar el origen de datos de los componentes React.
   */
  static getNews() {
    return newsData;
  }
}

export default NewsService;
