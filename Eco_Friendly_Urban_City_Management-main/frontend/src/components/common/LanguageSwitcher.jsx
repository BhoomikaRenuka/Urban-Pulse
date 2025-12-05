import React from 'react';
import { Dropdown } from 'react-bootstrap';
import { FaGlobe, FaCheck } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';

/**
 * A reusable language switcher component that can be used anywhere in the application
 * @param {Object} props - Component props
 * @param {string} [props.variant='default'] - Variant of the dropdown ('default', 'button', 'icon-only')
 * @param {string} [props.size='md'] - Size of the dropdown ('sm', 'md', 'lg')
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {JSX.Element} Language switcher dropdown
 */
const LanguageSwitcher = ({ variant = 'default', size = 'md', className = '' }) => {
  const { currentLanguage, changeLanguage, languages, t } = useLanguage();

  // Get the current language name
  const currentLanguageName = languages.find(lang => lang.code === currentLanguage)?.name || 'Language';

  // Handle language change
  const handleLanguageChange = (langCode) => {
    changeLanguage(langCode);
  };

  // Determine dropdown button content based on variant
  const renderToggle = () => {
    switch (variant) {
      case 'button':
        return (
          <span>
            <FaGlobe className="me-2" />
            {currentLanguageName}
          </span>
        );
      case 'icon-only':
        return <FaGlobe />;
      default:
        return (
          <span>
            <FaGlobe className="me-1" /> {currentLanguageName}
          </span>
        );
    }
  };

  // Determine dropdown size class
  const sizeClass = size === 'sm' ? 'dropdown-menu-sm' : size === 'lg' ? 'dropdown-menu-lg' : '';

  return (
    <Dropdown className={`language-switcher ${className}`}>
      <Dropdown.Toggle 
        variant="outline-secondary" 
        id="language-dropdown"
        size={size}
        className="d-flex align-items-center"
      >
        {renderToggle()}
      </Dropdown.Toggle>

      <Dropdown.Menu className={sizeClass}>
        <Dropdown.Header>{t('language')}</Dropdown.Header>
        {languages.map(lang => (
          <Dropdown.Item 
            key={lang.code} 
            onClick={() => handleLanguageChange(lang.code)}
            active={currentLanguage === lang.code}
            className="d-flex justify-content-between align-items-center"
          >
            {lang.name}
            {currentLanguage === lang.code && <FaCheck className="ms-2" />}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default LanguageSwitcher;
