import { useState, useMemo } from "react";
import NewsService from "../services/NewsService";

export const useNews = () => {
  const [filters, setFilters] = useState({
    searchTerm: "",
    startDate: null,
    endDate: null,
    categories: { type: [], source: [] },
    years: [],
  });

  // Obtener las noticias del servicio (DIP)
  const newsList = useMemo(() => NewsService.getNews(), []);

  // Filtrado de noticias (SRP)
  const filteredNews = useMemo(() => {
    return newsList.filter((news) => {
      const matchesSearch =
        filters.searchTerm === "" ||
        news.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        news.description.toLowerCase().includes(filters.searchTerm.toLowerCase());

      const matchesDate =
        (!filters.startDate || news.date >= filters.startDate) &&
        (!filters.endDate || news.date <= filters.endDate);

      const matchesCategories =
        (filters.categories.type.length === 0 ||
          filters.categories.type.includes(news.type)) &&
        (filters.categories.source.length === 0 ||
          filters.categories.source.includes(news.source));

      const matchesYears =
        filters.years.length === 0 || filters.years.includes(news.date.getFullYear());

      return matchesSearch && matchesDate && matchesCategories && matchesYears;
    });
  }, [newsList, filters]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      searchTerm: "",
      startDate: null,
      endDate: null,
      categories: { type: [], source: [] },
      years: [],
    });
  };

  return {
    filters,
    filteredNews,
    handleFilterChange,
    clearFilters,
  };
};

export default useNews;
