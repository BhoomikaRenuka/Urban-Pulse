import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations } from '../utils/translations';
import { detectBrowserLanguage, getTextDirection } from '../utils/languageUtils';

// Create the language context
const LanguageContext = createContext();

// Custom hook to use the language context
export const useLanguage = () => useContext(LanguageContext);

// Language provider component
export const LanguageProvider = ({ children }) => {
  // Get the language from localStorage, browser settings, or default to English
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) return savedLanguage;

    // If no saved language, detect from browser
    return detectBrowserLanguage();
  });

  // Track text direction (LTR or RTL)
  const [textDirection, setTextDirection] = useState(getTextDirection(currentLanguage));

  // Function to change the language
  const changeLanguage = (language) => {
    setCurrentLanguage(language);
    setTextDirection(getTextDirection(language));
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = getTextDirection(language);
  };

  // Function to translate text
  const t = (key) => {
    if (!translations[currentLanguage] || !translations[currentLanguage][key]) {
      // Fallback to English if translation is missing
      return translations.en[key] || key;
    }
    return translations[currentLanguage][key];
  };

  // Set the language and direction attributes on the HTML element when the language changes
  useEffect(() => {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = textDirection;
  }, [currentLanguage, textDirection]);

  // Value to be provided by the context
  const value = {
    currentLanguage,
    textDirection,
    changeLanguage,
    t,
    languages: [
      { code: 'en', name: 'English' },
      { code: 'hi', name: 'हिन्दी (Hindi)' },
      { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
      { code: 'ta', name: 'தமிழ் (Tamil)' },
      { code: 'te', name: 'తెలుగు (Telugu)' },
      { code: 'ml', name: 'മലയാളം (Malayalam)' }
    ]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
