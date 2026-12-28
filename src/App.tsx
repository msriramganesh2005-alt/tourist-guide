import React from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { TripProvider } from './context/TripContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { TemplesPage } from './pages/TemplesPage';
import { TempleDetailPage } from './pages/TempleDetailPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { ExperienceDetailPage } from './pages/ExperienceDetailPage';
import { FlightsPage } from './pages/FlightsPage';
import { GuidePage } from './pages/GuidePage';
import { VisaPage } from './pages/VisaPage';
import { PlannerPage } from './pages/PlannerPage';
import { MapPage } from './pages/MapPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

export function App() {
  return (
    <TripProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/destinations" element={<TemplesPage />} />
            <Route path="/destinations/:templeId" element={<TempleDetailPage />} />
            <Route path="/temples" element={<Navigate to="/destinations" replace />} />
            <Route path="/temples/:templeId" element={<TempleDetailPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/experiences/:slug" element={<ExperienceDetailPage />} />
            <Route path="/flights" element={<FlightsPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/visa" element={<VisaPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </TripProvider>
  );
}

export default App;
