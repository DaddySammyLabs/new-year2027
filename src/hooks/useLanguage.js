import { useState } from "react";
import texts from "../locales/texts";

export const useLanguage = () => {
  const [language, setLanguage] = useState("ru");

  const changeLanguage = (lang) => {
    if (!texts[lang]) return;
    setLanguage(lang);
  };

  return {
    language,
    changeLanguage,
    t: texts[language],
  };
};
