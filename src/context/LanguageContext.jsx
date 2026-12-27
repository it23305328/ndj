import React, { createContext, useContext, useState } from "react";

const LanguageContext = createContext({
  lang: "en",
  toggleLang: () => {},
  setLang: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "si" : "en"));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
