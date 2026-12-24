import React from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { TripProvider } from './context/TripContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { TemplesPage } from './pages/TemplesPage';
import { TempleDetailPage } from './pages/TempleDetailPage';
import { HotelsPage } from './pages/HotelsPage';
import { FlightsPage } from './pages/FlightsPage';
import { VisaPage } from './pages/VisaPage';
import { PlannerPage } from './pages/PlannerPage';
import { MapPage } from './pages/MapPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <TripProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/temples" element={<TemplesPage />} />
            <Route path="/temples/:templeId" element={<TempleDetailPage />} />
            <Route path="/hotels" element={<HotelsPage />} />
            <Route path="/flights" element={<FlightsPage />} />
            <Route path="/visa" element={<VisaPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TripProvider>
  );
}

export default App;
