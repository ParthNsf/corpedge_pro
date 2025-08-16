import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ServiceHero from './components/ServiceHero';
import ServiceFilter from './components/ServiceFilter';
import ServiceCard from './components/ServiceCard';
import ROICalculator from './components/ROICalculator';
import ServiceComparison from './components/ServiceComparison';
import ProcessVisualization from './components/ProcessVisualization';
import IndustryShowcase from './components/IndustryShowcase';
import InnovationLab from './components/InnovationLab';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';



const ServicesPage = () => {
  const [filters, setFilters] = useState({
    industry: 'all',
    size: 'all',
    challenge: 'all'
  });

  const [filteredServices, setFilteredServices] = useState([]);

  const services = [
    {
      id: 1,
      name: 'Strategic Consulting',
      category: 'Business Strategy',
      description: 'Comprehensive business strategy development and implementation planning to drive sustainable growth and competitive advantage.',
      icon: 'Lightbulb',
      iconBg: 'bg-gradient-to-br from-primary to-secondary',
      startingPrice: '$5,000',
      pricingUnit: '/project',
      isPopular: true,
      industry: ['all', 'finance', 'healthcare', 'manufacturing'],
      companySize: ['all', 'growth', 'enterprise'],
      businessChallenge: ['all', 'growth-scaling', 'digital-transformation'],
      benefits: ['Strategic Roadmap', 'Market Analysis', 'ROI Optimization'],
      timeline: '8-12 weeks for comprehensive strategy development and initial implementation planning',
      outcomes: [
        'Clear strategic direction and roadmap',
        '25-40% improvement in operational efficiency',
        'Measurable competitive advantage',
        'Enhanced decision-making framework'
      ],
      process: ['Discovery', 'Analysis', 'Strategy', 'Implementation'],
      testimonial: {
        quote: 'The strategic consulting transformed our business direction. We achieved 35% growth in the first year.',
        author: 'Sarah Mitchell',
        company: 'TechVision Corp'
      }
    },
    {
      id: 2,
      name: 'Digital Transformation',
      category: 'Technology Solutions',
      description: 'End-to-end digital transformation services to modernize operations, enhance customer experiences, and drive innovation.',
      icon: 'Zap',
      iconBg: 'bg-gradient-to-br from-accent to-secondary',
      startingPrice: '$15,000',
      pricingUnit: '/project',
      isPopular: false,
      industry: ['all', 'retail', 'healthcare', 'finance'],
      companySize: ['all', 'growth', 'enterprise'],
      businessChallenge: ['all', 'digital-transformation', 'process-optimization'],
      benefits: ['System Integration', 'Process Automation', 'Data Analytics'],
      timeline: '12-24 weeks for complete digital transformation including system integration and training',
      outcomes: [
        'Modernized technology infrastructure',
        '50-70% reduction in manual processes',
        'Improved customer experience scores',
        'Enhanced data-driven decision making'
      ],
      process: ['Assessment', 'Design', 'Implementation', 'Optimization'],
      testimonial: {
        quote: 'Our digital transformation exceeded expectations. Customer satisfaction increased by 60%.',
        author: 'Michael Chen',
        company: 'RetailMax Solutions'
      }
    },
    {
      id: 3,
      name: 'Process Optimization',
      category: 'Operational Excellence',
      description: 'Comprehensive business process analysis, redesign, and optimization to eliminate inefficiencies and maximize productivity.',
      icon: 'Settings',
      iconBg: 'bg-gradient-to-br from-success to-accent',
      startingPrice: '$3,500',
      pricingUnit: '/process',
      isPopular: true,
      industry: ['all', 'manufacturing', 'healthcare', 'finance'],
      companySize: ['all', 'startup', 'growth'],
      businessChallenge: ['all', 'process-optimization', 'cost-reduction'],
      benefits: ['Efficiency Gains', 'Cost Reduction', 'Quality Improvement'],
      timeline: '6-16 weeks depending on process complexity and organizational scope',
      outcomes: [
        '30-50% reduction in process cycle time',
        '20-35% cost savings through optimization',
        'Improved quality and consistency',
        'Enhanced employee productivity'
      ],
      process: ['Mapping', 'Analysis', 'Redesign', 'Implementation'],
      testimonial: {
        quote: 'Process optimization saved us $200K annually while improving quality metrics by 45%.',
        author: 'Jennifer Park',
        company: 'Precision Manufacturing'
      }
    },
    {
      id: 4,
      name: 'Technology Implementation',
      category: 'IT Solutions',
      description: 'Expert technology implementation services including system integration, custom development, and infrastructure optimization.',
      icon: 'Code',
      iconBg: 'bg-gradient-to-br from-warning to-primary',
      startingPrice: '$8,000',
      pricingUnit: '/system',
      isPopular: false,
      industry: ['all', 'technology', 'finance', 'healthcare'],
      companySize: ['all', 'growth', 'enterprise'],
      businessChallenge: ['all', 'digital-transformation', 'process-optimization'],
      benefits: ['Custom Solutions', 'System Integration', 'Scalable Architecture'],
      timeline: '10-20 weeks for complete system implementation including testing and deployment',
      outcomes: [
        'Robust and scalable technology platform',
        '40-60% improvement in system performance',
        'Seamless integration with existing systems',
        'Enhanced security and compliance'
      ],
      process: ['Planning', 'Development', 'Testing', 'Deployment'],
      testimonial: {
        quote: 'The technology implementation was flawless. Our system performance improved by 55%.',
        author: 'Robert Kim',
        company: 'DataFlow Systems'
      }
    },
    {
      id: 5,
      name: 'Data Analytics & BI',
      category: 'Business Intelligence',
      description: 'Advanced data analytics and business intelligence solutions to unlock insights and drive data-driven decision making.',
      icon: 'BarChart3',
      iconBg: 'bg-gradient-to-br from-secondary to-accent',
      startingPrice: '$6,500',
      pricingUnit: '/solution',
      isPopular: true,
      industry: ['all', 'retail', 'finance', 'manufacturing'],
      companySize: ['all', 'growth', 'enterprise'],
      businessChallenge: ['all', 'digital-transformation', 'growth-scaling'],
      benefits: ['Predictive Analytics', 'Real-time Dashboards', 'Data Visualization'],
      timeline: '8-14 weeks for complete analytics platform development and deployment',
      outcomes: [
        'Comprehensive business intelligence platform',
        '35-50% improvement in forecast accuracy',
        'Real-time operational visibility',
        'Data-driven strategic insights'
      ],
      process: ['Data Assessment', 'Platform Design', 'Implementation', 'Training'],
      testimonial: {
        quote: 'The BI platform transformed our decision-making. Forecast accuracy improved by 42%.',
        author: 'Lisa Rodriguez',
        company: 'Market Insights Inc'
      }
    },
    {
      id: 6,
      name: 'Change Management',
      category: 'Organizational Development',
      description: 'Comprehensive change management services to ensure successful adoption of new processes, technologies, and strategies.',
      icon: 'Users',
      iconBg: 'bg-gradient-to-br from-primary to-warning',
      startingPrice: '$4,000',
      pricingUnit: '/program',
      isPopular: false,
      industry: ['all', 'healthcare', 'education', 'manufacturing'],
      companySize: ['all', 'growth', 'enterprise'],
      businessChallenge: ['all', 'digital-transformation', 'process-optimization'],
      benefits: ['Stakeholder Engagement', 'Training Programs', 'Adoption Metrics'],
      timeline: '6-12 weeks for comprehensive change management program execution',
      outcomes: [
        '85-95% successful adoption rates',
        'Reduced resistance to change',
        'Improved employee engagement',
        'Accelerated time to value'
      ],
      process: ['Assessment', 'Planning', 'Execution', 'Monitoring'],
      testimonial: {
        quote: 'Change management ensured smooth transition. We achieved 92% adoption rate.',
        author: 'Dr. Amanda Foster',
        company: 'Healthcare Innovations'
      }
    }
  ];

  const handleFilterChange = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleLearnMore = (service) => {
    console.log('Learn more about:', service?.name);
    // Navigate to detailed service page or open modal
  };

  const handleGetQuote = (service) => {
    console.log('Get quote for:', service?.name);
    // Navigate to quote request form or open modal
  };

  useEffect(() => {
    let filtered = services;

    // Apply industry filter
    if (filters?.industry !== 'all') {
      filtered = filtered?.filter(service => 
        service?.industry?.includes(filters?.industry)
      );
    }

    // Apply company size filter
    if (filters?.size !== 'all') {
      filtered = filtered?.filter(service => 
        service?.companySize?.includes(filters?.size)
      );
    }

    // Apply business challenge filter
    if (filters?.challenge !== 'all') {
      filtered = filtered?.filter(service => 
        service?.businessChallenge?.includes(filters?.challenge)
      );
    }

    setFilteredServices(filtered);
  }, [filters]);

  useEffect(() => {
    setFilteredServices(services);
  }, []);

  return (
    <>
      <Helmet>
        <title>Services - Solutions Showcase Hub | CorpEdge Pro</title>
        <meta name="description" content="Explore our comprehensive suite of business solutions including strategic consulting, digital transformation, process optimization, and technology implementation. Calculate ROI and compare service packages." />
        <meta name="keywords" content="business consulting, digital transformation, process optimization, technology implementation, strategic planning, business intelligence" />
        <meta property="og:title" content="Services - Solutions Showcase Hub | CorpEdge Pro" />
        <meta property="og:description" content="Discover proven business solutions that drive growth and operational excellence. Interactive service explorer with ROI calculator and industry-specific expertise." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/services-solutions-showcase-hub" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          {/* Hero Section */}
          <ServiceHero />

          {/* Service Filter */}
          <ServiceFilter 
            onFilterChange={handleFilterChange}
            activeFilters={filters}
          />

          {/* Services Grid */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                  Our Service Portfolio
                </h2>
                <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                  {filteredServices?.length} service{filteredServices?.length !== 1 ? 's' : ''} found matching your criteria
                </p>
              </div>

              {filteredServices?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredServices?.map((service) => (
                    <ServiceCard
                      key={service?.id}
                      service={service}
                      onLearnMore={handleLearnMore}
                      onGetQuote={handleGetQuote}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Search" size={32} color="var(--color-text-secondary)" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    No services found
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Try adjusting your filters to see more results
                  </p>
                  <Button
                    variant="outline"
                    size="default"
                    iconName="RotateCcw"
                    iconPosition="left"
                    onClick={() => setFilters({ industry: 'all', size: 'all', challenge: 'all' })}
                  >
                    Reset Filters
                  </Button>
                </div>
              )}
            </div>
          </section>

          {/* ROI Calculator */}
          <ROICalculator />

          {/* Service Comparison */}
          <ServiceComparison />

          {/* Process Visualization */}
          <ProcessVisualization />

          {/* Industry Showcase */}
          <IndustryShowcase />

          {/* Innovation Lab */}
          <InnovationLab />

          {/* Final CTA */}
          <section className="py-16 bg-gradient-to-br from-primary to-secondary">
            <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Let's discuss how our proven solutions can address your specific challenges and drive measurable results for your organization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  className="bg-white text-primary hover:bg-white/90 font-semibold"
                >
                  Schedule Free Consultation
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Download"
                  iconPosition="left"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Download Service Guide
                </Button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default ServicesPage;