import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import ContactMultiChannelEngagementSystem from './pages/contact-multi-channel-engagement-system';
import AboutCompanyUniverseStory from './pages/about-company-universe-story';
import ServicesPage from './pages/services-solutions-showcase-hub';
import Homepage from './pages/homepage-corporate-digital-headquarters';
import ClientPortalDashboard from './pages/client-portal-success-dashboard-resources';
import CaseStudiesPage from './pages/case-studies-success-stories-results';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AboutCompanyUniverseStory />} />
        <Route path="/contact-multi-channel-engagement-system" element={<ContactMultiChannelEngagementSystem />} />
        <Route path="/about-company-universe-story" element={<AboutCompanyUniverseStory />} />
        <Route path="/services-solutions-showcase-hub" element={<ServicesPage />} />
        <Route path="/homepage-corporate-digital-headquarters" element={<Homepage />} />
        <Route path="/client-portal-success-dashboard-resources" element={<ClientPortalDashboard />} />
        <Route path="/case-studies-success-stories-results" element={<CaseStudiesPage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
