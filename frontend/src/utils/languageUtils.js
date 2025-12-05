/**
 * Utility functions for language and internationalization
 */

/**
 * Detects the user's preferred language from browser settings
 * @returns {string} Language code (e.g., 'en', 'hi', 'kn')
 */
export const detectBrowserLanguage = () => {
  // Get browser language
  const browserLang = navigator.language || navigator.userLanguage;
  
  // Extract the language code (e.g., 'en-US' -> 'en')
  const langCode = browserLang.split('-')[0];
  
  // List of supported languages
  const supportedLanguages = ['en', 'hi', 'kn', 'ta', 'te', 'ml'];
  
  // Check if the detected language is supported
  if (supportedLanguages.includes(langCode)) {
    return langCode;
  }
  
  // Default to English if the detected language is not supported
  return 'en';
};

/**
 * Updates the document title based on the current language and page
 * @param {string} pageKey - Key for the page title in translations
 * @param {Function} t - Translation function
 */
export const updateDocumentTitle = (pageKey, t) => {
  // Get the app name and page title from translations
  const appName = t('appName');
  const pageTitle = pageKey ? t(pageKey) : '';
  
  // Set the document title
  if (pageTitle) {
    document.title = `${pageTitle} | ${appName}`;
  } else {
    document.title = appName;
  }
};

/**
 * Checks if a language requires RTL (Right-to-Left) text direction
 * @param {string} langCode - Language code
 * @returns {boolean} True if the language is RTL
 */
export const isRTLLanguage = (langCode) => {
  // List of RTL languages (none in our current supported languages, but added for future support)
  const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
  return rtlLanguages.includes(langCode);
};

/**
 * Gets the text direction for a language
 * @param {string} langCode - Language code
 * @returns {string} 'rtl' or 'ltr'
 */
export const getTextDirection = (langCode) => {
  return isRTLLanguage(langCode) ? 'rtl' : 'ltr';
};
