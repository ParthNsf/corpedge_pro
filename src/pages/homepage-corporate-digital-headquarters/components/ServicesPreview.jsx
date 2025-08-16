import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServicesPreview = () => {
  const [expandedService, setExpandedService] = useState(null);

  const services = [
    {
      id: 'digital-transformation',
      title: 'Digital Transformation',
      description: 'Modernize your business operations with cutting-edge technology solutions and strategic digital initiatives.',
      icon: 'Zap',
      color: 'from-primary to-secondary',
      bgColor: 'bg-primary/5',
      textColor: 'text-primary',
      features: ['Cloud Migration', 'Process Automation', 'Data Analytics', 'AI Integration'],
      roiPreview: {
        timeframe: '12 months',
        efficiency: '+65%',
        cost_savings: '$2.4M',
        productivity: '+40%'
      },
      caseStudy: {
        client: 'TechFlow Solutions',
        result: '340% ROI increase through complete digital overhaul'
      }
    },
    {
      id: 'business-consulting',
      title: 'Business Consulting',
      description: 'Strategic guidance and expert consultation to optimize operations and accelerate sustainable growth.',
      icon: 'Target',
      color: 'from-success to-accent',
      bgColor: 'bg-success/5',
      textColor: 'text-success',
      features: ['Strategic Planning', 'Process Optimization', 'Change Management', 'Performance Metrics'],
      roiPreview: {
        timeframe: '6 months',
        efficiency: '+45%',
        cost_savings: '$1.8M',
        productivity: '+35%'
      },
      caseStudy: {
        client: 'Global Dynamics',
        result: '60% efficiency gain through strategic process redesign'
      }
    },
    {
      id: 'technology-solutions',
      title: 'Technology Solutions',
      description: 'Custom software development and technology implementation tailored to your specific business needs.',
      icon: 'Code',
      color: 'from-accent to-primary',
      bgColor: 'bg-accent/5',
      textColor: 'text-accent',
      features: ['Custom Development', 'System Integration', 'API Solutions', 'Mobile Apps'],
      roiPreview: {
        timeframe: '9 months',
        efficiency: '+55%',
        cost_savings: '$3.1M',
        productivity: '+50%'
      },
      caseStudy: {
        client: 'FinanceFirst Corp',
        result: '2.5M hours saved annually through automation'
      }
    },
    {
      id: 'data-analytics',
      title: 'Data & Analytics',
      description: 'Transform raw data into actionable insights with advanced analytics and business intelligence solutions.',
      icon: 'BarChart3',
      color: 'from-warning to-error',
      bgColor: 'bg-warning/5',
      textColor: 'text-warning',
      features: ['Business Intelligence', 'Predictive Analytics', 'Data Visualization', 'Real-time Reporting'],
      roiPreview: {
        timeframe: '8 months',
        efficiency: '+70%',
        cost_savings: '$2.9M',
        productivity: '+60%'
      },
      caseStudy: {
        client: 'RetailMax Group',
        result: '180% sales growth through data-driven insights'
      }
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your business assets and ensure regulatory compliance.',
      icon: 'Shield',
      color: 'from-error to-primary',
      bgColor: 'bg-error/5',
      textColor: 'text-error',
      features: ['Security Audits', 'Threat Detection', 'Compliance Management', '24/7 Monitoring'],
      roiPreview: {
        timeframe: '4 months',
        efficiency: '+30%',
        cost_savings: '$1.2M',
        productivity: '+25%'
      },
      caseStudy: {
        client: 'HealthTech Innovations',
        result: '99.9% uptime with zero security incidents'
      }
    },
    {
      id: 'cloud-services',
      title: 'Cloud Services',
      description: 'Scalable cloud infrastructure and migration services for enhanced flexibility and cost optimization.',
      icon: 'Cloud',
      color: 'from-secondary to-accent',
      bgColor: 'bg-secondary/5',
      textColor: 'text-secondary',
      features: ['Cloud Migration', 'Infrastructure Management', 'Scalability Solutions', 'Cost Optimization'],
      roiPreview: {
        timeframe: '6 months',
        efficiency: '+50%',
        cost_savings: '$2.2M',
        productivity: '+45%'
      },
      caseStudy: {
        client: 'EduLearn Systems',
        result: '500K+ users supported with 99.9% availability'
      }
    }
  ];

  const handleServiceExpand = (serviceId) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Briefcase" size={16} />
            <span>Our Services</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Comprehensive Solutions for Every Need
          </h2>
          
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            From digital transformation to cybersecurity, we provide end-to-end solutions 
            that drive measurable results and sustainable growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {services?.map((service, index) => (
            <div
              key={service?.id}
              className={`group relative bg-card rounded-2xl border border-border transition-executive hover-lift cursor-pointer ${
                expandedService === service?.id ? 'ring-2 ring-primary/20 border-primary/30' : ''
              }`}
              onClick={() => handleServiceExpand(service?.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service?.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-executive`}></div>
              
              {/* Content */}
              <div className="relative z-10 p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${service?.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-executive`}>
                    <Icon name={service?.icon} size={24} className={service?.textColor} />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={expandedService === service?.id ? "ChevronUp" : "ChevronDown"} 
                      size={20} 
                      className="text-text-secondary group-hover:text-primary transition-executive" 
                    />
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-executive">
                  {service?.title}
                </h3>
                
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {service?.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {service?.features?.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <Icon name="Check" size={12} className="text-success" />
                      <span className="text-xs text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Expanded Content */}
                {expandedService === service?.id && (
                  <div className="mt-6 pt-6 border-t border-border animate-scale-in">
                    {/* ROI Preview */}
                    <div className="bg-surface rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                        <Icon name="Calculator" size={16} className={service?.textColor} />
                        <span>ROI Calculator Preview</span>
                      </h4>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center">
                          <div className="text-lg font-bold text-success">{service?.roiPreview?.efficiency}</div>
                          <div className="text-xs text-text-secondary">Efficiency</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-primary">{service?.roiPreview?.cost_savings}</div>
                          <div className="text-xs text-text-secondary">Savings</div>
                        </div>
                      </div>
                      
                      <div className="text-center mt-2">
                        <div className="text-xs text-text-secondary">
                          Typical results within {service?.roiPreview?.timeframe}
                        </div>
                      </div>
                    </div>

                    {/* Case Study Snippet */}
                    <div className="bg-primary/5 rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-foreground mb-2 flex items-center space-x-2">
                        <Icon name="Star" size={16} className="text-warning" />
                        <span>Success Story</span>
                      </h4>
                      
                      <p className="text-sm text-text-secondary mb-2">
                        <strong>{service?.caseStudy?.client}:</strong> {service?.caseStudy?.result}
                      </p>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="ExternalLink"
                        iconPosition="right"
                        iconSize={12}
                        asChild
                      >
                        <Link to="/case-studies-success-stories-results">
                          Read full case study
                        </Link>
                      </Button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Calculator"
                        iconPosition="left"
                        iconSize={14}
                        className="flex-1"
                      >
                        ROI Calculator
                      </Button>
                      
                      <Button
                        variant="default"
                        size="sm"
                        iconName="MessageCircle"
                        iconPosition="left"
                        iconSize={14}
                        className="flex-1"
                        asChild
                      >
                        <Link to="/contact-multi-channel-engagement-system">
                          Get Quote
                        </Link>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center animate-fade-in">
          <Button
            variant="default"
            size="lg"
            iconName="ArrowRight"
            iconPosition="right"
            asChild
            className="bg-primary hover:bg-primary/90"
          >
            <Link to="/services-solutions-showcase-hub">
              Explore All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;