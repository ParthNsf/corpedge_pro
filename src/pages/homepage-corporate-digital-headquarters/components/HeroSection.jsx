import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentValueProp, setCurrentValueProp] = useState(0);
  const [visitorType, setVisitorType] = useState('first-time');

  const valuePropositions = [
    "Transforming Business Potential into Measurable Results",
    "Where Corporate Excellence Meets Innovative Solutions",
    "Your Strategic Partner for Sustainable Growth",
    "Delivering Enterprise Solutions with Startup Agility"
  ];

  const visitorContent = {
    'first-time': {
      headline: "The Professional Excellence Catalyst",
      description: "We help growth-stage businesses achieve enterprise-level results through innovative solutions and strategic partnerships. Experience the perfect blend of corporate reliability and startup agility."
    },
    'returning': {
      headline: "Welcome Back to Excellence",
      description: "Discover our latest insights and see how we\'re continuing to drive transformation across industries. Your success story could be next."
    },
    'referral': {
      headline: "Trusted by Industry Leaders",
      description: "Join the growing network of successful businesses who've transformed their operations with our proven methodologies and expert guidance."
    }
  };

  useEffect(() => {
    // Simulate visitor type detection
    const visitCount = localStorage.getItem('visitCount') || '0';
    const referralSource = new URLSearchParams(window.location.search)?.get('ref');
    
    if (referralSource) {
      setVisitorType('referral');
    } else if (parseInt(visitCount) > 0) {
      setVisitorType('returning');
    } else {
      setVisitorType('first-time');
    }
    
    localStorage.setItem('visitCount', (parseInt(visitCount) + 1)?.toString());

    // Rotate value propositions
    const interval = setInterval(() => {
      setCurrentValueProp((prev) => (prev + 1) % valuePropositions?.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentContent = visitorContent?.[visitorType];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-surface to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_49%,rgba(30,58,138,0.03)_50%,transparent_51%)] bg-[length:20px_20px]"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary/20">
              <Icon name="Zap" size={16} />
              <span>Trusted by 500+ Growing Businesses</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              {currentContent?.headline}
            </h1>

            {/* Dynamic Value Proposition */}
            <div className="h-16 mb-6 flex items-center">
              <p className="text-xl lg:text-2xl text-text-secondary font-medium transition-all duration-1000 ease-in-out">
                {valuePropositions?.[currentValueProp]}
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-text-secondary mb-8 max-w-2xl">
              {currentContent?.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="default"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="bg-success hover:bg-success/90 text-success-foreground"
              >
                Schedule Free Consultation
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                iconName="Play"
                iconPosition="left"
                asChild
              >
                <Link to="/case-studies-success-stories-results">
                  View Success Stories
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 opacity-60">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={20} className="text-success" />
                  <span className="text-sm font-medium">ISO 27001 Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={20} className="text-warning" />
                  <span className="text-sm font-medium">Industry Leader 2024</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={20} className="text-primary" />
                  <span className="text-sm font-medium">98% Client Satisfaction</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative animate-scale-in">
            <div className="relative">
              {/* Main Visual Card */}
              <div className="bg-card rounded-2xl executive-shadow-lg p-8 border border-border">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                        <Icon name="TrendingUp" size={24} color="white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Performance Dashboard</h3>
                        <p className="text-sm text-text-secondary">Real-time Impact Metrics</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                      <span className="text-xs text-success font-medium">Live</span>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="Target" size={16} className="text-success" />
                        <span className="text-xs font-medium text-text-secondary">Projects Completed</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">1,247</div>
                      <div className="text-xs text-success">+23% this quarter</div>
                    </div>
                    
                    <div className="bg-surface rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="Heart" size={16} className="text-error" />
                        <span className="text-xs font-medium text-text-secondary">Client Satisfaction</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">98.5%</div>
                      <div className="text-xs text-success">+2.1% vs last year</div>
                    </div>
                    
                    <div className="bg-surface rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="DollarSign" size={16} className="text-warning" />
                        <span className="text-xs font-medium text-text-secondary">ROI Generated</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">340%</div>
                      <div className="text-xs text-success">Average client ROI</div>
                    </div>
                    
                    <div className="bg-surface rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="Clock" size={16} className="text-accent" />
                        <span className="text-xs font-medium text-text-secondary">Time Saved</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">2.4M</div>
                      <div className="text-xs text-success">Hours annually</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">2024 Growth Target</span>
                      <span className="font-medium text-foreground">87% Complete</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-gradient-to-r from-success to-accent h-2 rounded-full transition-all duration-1000" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center executive-shadow animate-pulse-custom">
                <Icon name="Sparkles" size={24} color="white" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-warning to-error rounded-full flex items-center justify-center executive-shadow">
                <Icon name="Rocket" size={20} color="white" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs text-text-secondary font-medium">Scroll to explore</span>
          <Icon name="ChevronDown" size={20} className="text-text-secondary" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;