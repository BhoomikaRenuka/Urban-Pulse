import React, { createContext, useContext } from 'react';
import { translations } from '../utils/translations';

// Create the language context
const LanguageContext = createContext();

// Custom hook to use the language context
export const useLanguage = () => useContext(LanguageContext);

// Language provider component that only provides English translations
export const LanguageProvider = ({ children }) => {
  // Always use English
  const currentLanguage = 'en';
  const textDirection = 'ltr';

  // Function to translate text - always returns English
  const t = (key) => {
    return translations.en[key] || key;
  };

  // Value to be provided by the context
  const value = {
    currentLanguage,
    textDirection,
    changeLanguage: () => {}, // No-op function
    t,
    language: 'en',
    languages: [
      { code: 'en', name: 'English' }
    ]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
