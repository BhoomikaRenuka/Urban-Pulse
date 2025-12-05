import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Container } from 'react-bootstrap';

// Layout Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Hooks and Utilities
import { useLanguage } from './contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from './utils/simplifiedLanguageUtils';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import UserDashboardPage from './pages/UserDashboardPage';
import CarbonFootprintPage from './pages/CarbonFootprintPage';
import SimpleGreenSpacePage from './pages/SimpleGreenSpacePage';
import IssueReportingPage from './pages/IssueReportingPage';
import IssuesMapPage from './pages/IssuesMapPage';
import TransportFeedbackPage from './pages/TransportFeedbackPage';
import StandaloneDashboardPage from './pages/StandaloneDashboardPage';
import PublicServiceReviewPage from './pages/PublicServiceReviewPage';
import ResourceSharingPage from './pages/ResourceSharingPage';
import ItemDetailPage from './pages/ItemDetailPage';
import ShareItemPage from './pages/ShareItemPage';
import LearningHubPage from './pages/LearningHubPage';
import AIAssistantPage from './pages/AIAssistantPage';

// EcoEnergy Hub Components
import CarbonReductionPage from './components/EcoEnergyHub/CarbonReduction/CarbonReductionPage';
import EcoTipsPage from './components/EcoEnergyHub/EcoTips/EcoTipsPage';
import EnergyQuizPage from './components/EcoEnergyHub/EnergyQuiz/EnergyQuizPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminLoginPage from './pages/AdminLoginPage';
import VolunteerLoginPage from './pages/VolunteerLoginPage';
import VolunteerDashboardPage from './pages/VolunteerDashboardPage';
import TestPage from './pages/TestPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const { t, textDirection } = useLanguage();
  const location = useLocation();

  // Update document title when language or location changes
  useEffect(() => {
    // Default to home page title
    updateDocumentTitle('home', t);
  }, [t]);

  return (
    <div className="app-container d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1 py-4">
        <Container>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/admin-login" element={<AdminLoginPage />} />
            <Route path="/volunteer-login" element={<VolunteerLoginPage />} />
            <Route path="/test" element={<TestPage />} />

            {/* Feature Routes - Public Access */}
            <Route path="/green-spaces" element={<CarbonFootprintPage />} />
            <Route path="/simple-green-spaces" element={<SimpleGreenSpacePage />} />
            <Route path="/issue-reporting" element={<IssueReportingPage />} />
            <Route path="/issues-map" element={<IssuesMapPage />} />
            <Route path="/transport-feedback" element={<TransportFeedbackPage />} />
            <Route path="/sustainable-living" element={<StandaloneDashboardPage />} />
            <Route path="/public-services" element={<PublicServiceReviewPage />} />
            <Route path="/resource-sharing" element={<ResourceSharingPage />} />
            <Route path="/resource-sharing/items/:id" element={<ItemDetailPage />} />
            <Route path="/resource-sharing/share-item" element={<ShareItemPage />} />
            <Route path="/learning-hub" element={<LearningHubPage />} />
            <Route path="/ai-assistant" element={<AIAssistantPage />} />

            {/* EcoEnergy Hub Routes */}
            <Route path="/carbon-reduction" element={<CarbonReductionPage />} />
            <Route path="/eco-tips" element={<EcoTipsPage />} />
            <Route path="/energy-quiz" element={<EnergyQuizPage />} />

            {/* User Routes - Protected for regular users only */}
            <Route path="/user/user" element={<ProtectedRoute userOnly={true}><UserDashboardPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute userOnly={true}><ProfilePage /></ProtectedRoute>} />

            {/* Legacy route - redirect to new user dashboard */}
            <Route path="/dashboard" element={<ProtectedRoute userOnly={true}><UserDashboardPage /></ProtectedRoute>} />

            {/* Admin Routes - Protected for admins only */}
            <Route path="/admin/admindashboard" element={<ProtectedRoute adminOnly={true}><AdminDashboardPage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboardPage /></ProtectedRoute>} />
            <Route path="/admin/*" element={<ProtectedRoute adminOnly={true}><AdminDashboardPage /></ProtectedRoute>} />

            {/* Volunteer Routes - Protected for volunteers only */}
            <Route path="/volunteer/dashboard" element={<ProtectedRoute volunteerOnly={true}><VolunteerDashboardPage /></ProtectedRoute>} />
            <Route path="/volunteer" element={<ProtectedRoute volunteerOnly={true}><VolunteerDashboardPage /></ProtectedRoute>} />
            <Route path="/volunteer/*" element={<ProtectedRoute volunteerOnly={true}><VolunteerDashboardPage /></ProtectedRoute>} />

            {/* 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

export default App;
