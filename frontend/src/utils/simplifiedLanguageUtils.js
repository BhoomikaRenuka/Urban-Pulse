/**
 * Simplified utility functions for language - English only
 */

/**
 * Always returns English
 * @returns {string} Language code 'en'
 */
export const detectBrowserLanguage = () => {
  return 'en';
};

/**
 * Updates the document title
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
 * Always returns LTR (Left-to-Right)
 * @returns {string} 'ltr'
 */
export const getTextDirection = () => {
  return 'ltr';
};
