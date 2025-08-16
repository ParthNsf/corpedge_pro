import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import CompanyTimeline from './components/CompanyTimeline';
import LeadershipProfiles from './components/LeadershipProfiles';
import CultureShowcase from './components/CultureShowcase';
import ImpactMetrics from './components/ImpactMetrics';
import DayInTheLife from './components/DayInTheLife';
import VideoTestimonials from './components/VideoTestimonials';
import TrustIndicators from './components/TrustIndicators';
import Icon from '../../components/AppIcon';

const AboutCompanyUniverseStory = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About Us - Company Universe & Story | CorpEdge Pro</title>
        <meta name="description" content="Discover CorpEdge Pro's journey from startup vision to industry leader. Meet our team, explore our culture, and learn about our mission to transform businesses through innovative digital solutions." />
        <meta name="keywords" content="about CorpEdge Pro, company story, leadership team, company culture, digital transformation, business consulting" />
        <meta property="og:title" content="About Us - Company Universe & Story | CorpEdge Pro" />
        <meta property="og:description" content="Discover CorpEdge Pro's journey from startup vision to industry leader. Meet our team, explore our culture, and learn about our mission to transform businesses." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about-company-universe-story" />
      </Helmet>
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary via-secondary to-accent text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Icon name="Building2" size={18} />
              <span className="text-sm font-medium">Our Story</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
              Where Vision Meets
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Excellence
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed animate-slide-up">
              From a bold startup vision to an industry-leading digital transformation partner, 
              CorpEdge Pro's story is one of innovation, growth, and unwavering commitment to client success.
            </p>
          </div>
        </div>
      </section>
      {/* Company Timeline */}
      <CompanyTimeline />
      {/* Leadership Profiles */}
      <LeadershipProfiles />
      {/* Culture Showcase */}
      <CultureShowcase />
      {/* Impact Metrics */}
      <ImpactMetrics />
      {/* Day in the Life */}
      <DayInTheLife />
      {/* Video Testimonials */}
      <VideoTestimonials />
      {/* Trust Indicators */}
      <TrustIndicators />
      {/* Footer CTA */}
      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join the growing community of businesses that have transformed their operations 
            and achieved remarkable results with CorpEdge Pro as their trusted partner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center space-x-2 bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-executive">
              <Icon name="Calendar" size={20} />
              <span>Schedule Your Consultation</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-executive">
              <Icon name="ArrowRight" size={20} />
              <span>Explore Our Services</span>
            </button>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={20} color="white" strokeWidth={2.5} />
                </div>
                <div>
                  <span className="text-xl font-bold">CorpEdge</span>
                  <span className="text-sm font-medium text-accent ml-1">Pro</span>
                </div>
              </div>
              <p className="text-gray-300 mb-4 max-w-md">
                Transforming businesses through innovative digital solutions and strategic partnerships. 
                Your success is our mission.
              </p>
              <div className="flex space-x-4">
                <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-executive">
                  <Icon name="Linkedin" size={18} />
                </button>
                <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-executive">
                  <Icon name="Twitter" size={18} />
                </button>
                <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-executive">
                  <Icon name="Youtube" size={18} />
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="/about-company-universe-story" className="hover:text-white transition-executive">About Us</a></li>
                <li><a href="/services-solutions-showcase-hub" className="hover:text-white transition-executive">Services</a></li>
                <li><a href="/case-studies-success-stories-results" className="hover:text-white transition-executive">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-executive">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} />
                  <span>hello@corpedgepro.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Phone" size={16} />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} />
                  <span>San Francisco, CA</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date()?.getFullYear()} CorpEdge Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutCompanyUniverseStory;