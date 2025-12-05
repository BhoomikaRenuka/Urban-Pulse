import React, { useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useLanguage } from '../contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from '../utils/simplifiedLanguageUtils';

const TestPage = () => {
  const { t } = useLanguage();

  // Update document title when language changes
  useEffect(() => {
    updateDocumentTitle('testPageTitle', t);
  }, [t]);

  return (
    <Container>
      <Row className="justify-content-center mt-5">
        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Body className="p-5 text-center">
              <h1 className="mb-4">{t('testPageTitle')}</h1>
              <p className="lead">
                {t('testPageDescription')}
              </p>
              <p>
                {t('routingWorking')}
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default TestPage;
