import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ContactHero from './components/ContactHero';
import ContactMethods from './components/ContactMethods';
import ConsultationForm from './components/ConsultationForm';
import QuickChat from './components/QuickChat';
import FAQ from './components/FAQ';
import SocialProof from './components/SocialProof';

const ContactMultiChannelEngagementSystem = () => {
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact Us - Multi-Channel Engagement System | CorpEdge Pro</title>
        <meta 
          name="description" 
          content="Connect with CorpEdge Pro through your preferred channel. Schedule consultations, get instant support, or visit our offices. Expert business solutions with guaranteed response times under 2 hours." 
        />
        <meta name="keywords" content="contact CorpEdge Pro, business consultation, expert support, schedule meeting, multi-channel support, business solutions" />
        <meta property="og:title" content="Contact Us - Multi-Channel Engagement System | CorpEdge Pro" />
        <meta property="og:description" content="Connect with CorpEdge Pro through your preferred channel. Schedule consultations, get instant support, or visit our offices." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/contact-multi-channel-engagement-system" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Main Content */}
        <main className="pt-16">
          {/* Hero Section */}
          <ContactHero />

          {/* Contact Methods */}
          <ContactMethods />

          {/* Social Proof */}
          <SocialProof />

          {/* Consultation Form */}
          <div id="consultation-form">
            <ConsultationForm />
          </div>

          {/* FAQ Section */}
          <FAQ />

          {/* Quick Chat Widget */}
          <QuickChat />
        </main>

        {/* Footer */}
        <footer className="bg-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="lg:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">C</span>
                  </div>
                  <div>
                    <div className="text-xl font-bold">CorpEdge Pro</div>
                    <div className="text-white/80 text-sm">Professional Excellence Catalyst</div>
                  </div>
                </div>
                
                <p className="text-white/90 mb-6 max-w-md">
                  Transforming businesses through strategic consulting, innovative technology solutions, and expert guidance. Your success is our mission.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-white/20 rounded flex items-center justify-center">
                      <span className="text-xs">📞</span>
                    </div>
                    <span className="text-white/90">(555) 123-4567</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-white/20 rounded flex items-center justify-center">
                      <span className="text-xs">✉️</span>
                    </div>
                    <span className="text-white/90">hello@corpedgepro.com</span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="/homepage-corporate-digital-headquarters" className="text-white/80 hover:text-white transition-colors">Home</a></li>
                  <li><a href="/about-company-universe-story" className="text-white/80 hover:text-white transition-colors">About</a></li>
                  <li><a href="/services-solutions-showcase-hub" className="text-white/80 hover:text-white transition-colors">Services</a></li>
                  <li><a href="/case-studies-success-stories-results" className="text-white/80 hover:text-white transition-colors">Case Studies</a></li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="font-semibold mb-4">Support</h4>
                <ul className="space-y-2">
                  <li><span className="text-white/80">24/7 Emergency Line</span></li>
                  <li><span className="text-white/80">Live Chat Support</span></li>
                  <li><span className="text-white/80">Client Portal Access</span></li>
                  <li><span className="text-white/80">Resource Library</span></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/20 mt-12 pt-8 text-center">
              <p className="text-white/80">
                © {new Date()?.getFullYear()} CorpEdge Pro. All rights reserved. | Privacy Policy | Terms of Service
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ContactMultiChannelEngagementSystem;