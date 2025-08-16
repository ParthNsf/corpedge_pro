import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustBar = () => {
  const [hoveredClient, setHoveredClient] = useState(null);

  const clients = [
    {
      id: 1,
      name: 'TechFlow Solutions',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop&crop=center',
      industry: 'Technology',
      metric: '340% ROI Increase',
      description: 'Streamlined operations and reduced costs by 45%'
    },
    {
      id: 2,
      name: 'Global Dynamics',
      logo: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=120&h=60&fit=crop&crop=center',
      industry: 'Manufacturing',
      metric: '60% Efficiency Gain',
      description: 'Automated processes and improved productivity'
    },
    {
      id: 3,
      name: 'FinanceFirst Corp',
      logo: 'https://images.unsplash.com/photo-1560472354-a33c92d1c4d4?w=120&h=60&fit=crop&crop=center',
      industry: 'Financial Services',
      metric: '2.5M Hours Saved',
      description: 'Digital transformation and process optimization'
    },
    {
      id: 4,
      name: 'HealthTech Innovations',
      logo: 'https://images.unsplash.com/photo-1560472355-a33c92d1c4d4?w=120&h=60&fit=crop&crop=center',
      industry: 'Healthcare',
      metric: '99.9% Uptime',
      description: 'Critical system reliability and performance'
    },
    {
      id: 5,
      name: 'RetailMax Group',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop&crop=center',
      industry: 'Retail',
      metric: '180% Sales Growth',
      description: 'E-commerce platform and customer experience'
    },
    {
      id: 6,
      name: 'EduLearn Systems',
      logo: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=120&h=60&fit=crop&crop=center',
      industry: 'Education',
      metric: '500K+ Users',
      description: 'Scalable learning management platform'
    }
  ];

  const certifications = [
    {
      name: 'ISO 27001',
      icon: 'Shield',
      color: 'text-success'
    },
    {
      name: 'SOC 2 Type II',
      icon: 'Lock',
      color: 'text-primary'
    },
    {
      name: 'GDPR Compliant',
      icon: 'CheckCircle',
      color: 'text-accent'
    },
    {
      name: 'Industry Leader',
      icon: 'Award',
      color: 'text-warning'
    }
  ];

  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-semibold text-foreground mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Join 500+ growing businesses who've transformed their operations with our proven solutions
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {clients?.map((client) => (
            <div
              key={client?.id}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredClient(client?.id)}
              onMouseLeave={() => setHoveredClient(null)}
            >
              {/* Logo Container */}
              <div className="bg-card rounded-lg p-6 border border-border hover:border-primary/20 transition-executive hover-lift">
                <div className="relative overflow-hidden rounded-md">
                  <Image
                    src={client?.logo}
                    alt={`${client?.name} logo`}
                    className="w-full h-12 object-contain filter grayscale group-hover:grayscale-0 transition-executive"
                  />
                </div>
              </div>

              {/* Hover Tooltip */}
              {hoveredClient === client?.id && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-20 animate-scale-in">
                  <div className="bg-card border border-border rounded-lg p-4 executive-shadow-lg min-w-64">
                    <div className="text-center">
                      <h4 className="font-semibold text-foreground mb-1">{client?.name}</h4>
                      <p className="text-xs text-text-secondary mb-2">{client?.industry}</p>
                      <div className="bg-success/10 text-success px-3 py-1 rounded-full text-sm font-medium mb-2">
                        {client?.metric}
                      </div>
                      <p className="text-xs text-text-secondary">{client?.description}</p>
                    </div>
                    {/* Arrow */}
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-card border-l border-t border-border rotate-45"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Trust Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-text-secondary">Successful Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-success mb-2">98.5%</div>
            <div className="text-sm text-text-secondary">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">24/7</div>
            <div className="text-sm text-text-secondary">Support Available</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-warning mb-2">5+</div>
            <div className="text-sm text-text-secondary">Years Experience</div>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <span className="text-sm font-medium text-text-secondary">Certified & Compliant:</span>
            {certifications?.map((cert, index) => (
              <div key={index} className="flex items-center space-x-2 group">
                <Icon name={cert?.icon} size={18} className={`${cert?.color} group-hover:scale-110 transition-executive`} />
                <span className="text-sm font-medium text-text-secondary group-hover:text-foreground transition-executive">
                  {cert?.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;