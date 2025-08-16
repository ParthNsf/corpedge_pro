import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import PathwayCards from './components/PathwayCards';
import TrustBar from './components/TrustBar';
import ServicesPreview from './components/ServicesPreview';
import ImpactDashboard from './components/ImpactDashboard';
import ThoughtLeadership from './components/ThoughtLeadership';
import SocialProof from './components/SocialProof';
import FloatingCTA from './components/FloatingCTA';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        <PathwayCards />
        <TrustBar />
        <ServicesPreview />
        <ImpactDashboard />
        <ThoughtLeadership />
        <SocialProof />
      </main>

      <FloatingCTA />
    </div>
  );
};

export default Homepage;