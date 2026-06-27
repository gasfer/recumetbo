import React, { createContext, useContext, useState } from "react";

export const LanguageContext = createContext({
  lang: "es",
  toggleLanguage: () => {},
});

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("es");

  const toggleLanguage = () => {
    setLang((prev) => (prev === "es" ? "en" : "es"));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
