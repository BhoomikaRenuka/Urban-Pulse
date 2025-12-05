import React, { useState } from 'react';
import { Button, Offcanvas } from 'react-bootstrap';
import { FaGlobe, FaCheck, FaTimes } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';

/**
 * A floating language switcher that appears at the bottom of the screen on mobile devices
 * @returns {JSX.Element} Floating language switcher
 */
const FloatingLanguageSwitcher = () => {
  const { currentLanguage, changeLanguage, languages, t } = useLanguage();
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleLanguageChange = (langCode) => {
    changeLanguage(langCode);
    handleClose();
  };

  return (
    <>
      {/* Floating button */}
      <Button
        variant="primary"
        className="floating-language-btn d-md-none"
        onClick={handleShow}
        aria-label={t('language')}
      >
        <FaGlobe />
      </Button>

      {/* Offcanvas for language selection */}
      <Offcanvas 
        show={show} 
        onHide={handleClose} 
        placement="bottom" 
        className="language-offcanvas"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>{t('language')}</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="language-list">
            {languages.map(lang => (
              <Button
                key={lang.code}
                variant={currentLanguage === lang.code ? 'primary' : 'outline-secondary'}
                className="language-item mb-2"
                onClick={() => handleLanguageChange(lang.code)}
              >
                {lang.name}
                {currentLanguage === lang.code && <FaCheck className="ms-2" />}
              </Button>
            ))}
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      <style jsx="true">{`
        .floating-language-btn {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
          z-index: 1030;
        }

        .language-offcanvas {
          border-top-left-radius: 16px;
          border-top-right-radius: 16px;
          max-height: 60vh;
        }

        .language-list {
          display: flex;
          flex-direction: column;
        }

        .language-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          font-size: 1rem;
        }
      `}</style>
    </>
  );
};

export default FloatingLanguageSwitcher;
