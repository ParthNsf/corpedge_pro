import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CaseStudyCard from './components/CaseStudyCard';
import FilterBar from './components/FilterBar';
import CaseStudyModal from './components/CaseStudyModal';
import ResultsDashboard from './components/ResultsDashboard';
import ClientSpotlight from './components/ClientSpotlight';

const CaseStudiesPage = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [activeFilters, setActiveFilters] = useState({
    industry: [],
    projectType: [],
    companySize: [],
    challenge: []
  });

  // Mock data for case studies
  const caseStudies = [
    {
      id: 1,
      title: "Digital Transformation for Manufacturing Excellence",
      client: "TechFlow Industries",
      clientLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
      industry: "Manufacturing",
      companySize: "500-1000 employees",
      projectType: "Digital Transformation",
      duration: "8 months",
      teamSize: "12 experts",
      roi: "340%",
      challengePreview: "Legacy systems were causing 40% productivity loss and preventing real-time visibility into manufacturing operations.",
      challenge: `TechFlow Industries was struggling with outdated legacy systems that were causing significant productivity losses and preventing real-time visibility into their manufacturing operations. The company faced challenges with manual data entry, disconnected systems, and lack of actionable insights from their production data.

The existing infrastructure couldn't support their growth plans and was becoming a bottleneck for operational efficiency. They needed a comprehensive digital transformation that would modernize their operations while maintaining business continuity.`,
      solution: `We implemented a comprehensive digital transformation strategy that included cloud migration, IoT integration, and advanced analytics. Our approach focused on creating a unified data ecosystem that would provide real-time insights and automate key processes.

The solution involved deploying smart sensors across the production line, implementing a centralized data platform, and creating custom dashboards for different stakeholder groups. We also established automated workflows for quality control and predictive maintenance.`,
      results: `The digital transformation resulted in a 340% ROI within the first year, with significant improvements in operational efficiency and cost savings. The company now has real-time visibility into all manufacturing processes and can make data-driven decisions quickly.

Production efficiency increased by 45%, while operational costs decreased by 30%. The new system also enabled predictive maintenance, reducing unplanned downtime by 60% and extending equipment lifespan.`,
      keyMetrics: [
        { value: "45%", label: "Efficiency Increase" },
        { value: "30%", label: "Cost Reduction" },
        { value: "60%", label: "Downtime Reduction" },
        { value: "340%", label: "ROI Achieved" }
      ],
      technologies: ["IoT", "Cloud Computing", "Machine Learning", "React", "Node.js", "MongoDB"],
      painPoints: [
        "40% productivity loss due to legacy systems",
        "No real-time visibility into operations",
        "Manual data entry causing errors",
        "Disconnected systems preventing insights",
        "Inability to scale with business growth"
      ],
      implementationSteps: [
        {
          title: "Assessment & Planning",
          description: "Comprehensive analysis of existing systems and development of transformation roadmap"
        },
        {
          title: "Infrastructure Setup",
          description: "Cloud migration and IoT sensor deployment across production facilities"
        },
        {
          title: "Data Integration",
          description: "Creation of unified data platform connecting all operational systems"
        },
        {
          title: "Analytics Implementation",
          description: "Development of real-time dashboards and predictive analytics capabilities"
        },
        {
          title: "Training & Optimization",
          description: "Staff training and system optimization based on initial usage patterns"
        }
      ],
      beforeAfter: {
        before: [
          "Manual data collection taking 4 hours daily",
          "40% productivity loss from system inefficiencies",
          "No predictive maintenance capabilities",
          "Limited visibility into production metrics"
        ],
        after: [
          "Automated data collection in real-time",
          "45% increase in overall productivity",
          "Predictive maintenance reducing downtime by 60%",
          "Complete visibility with actionable insights"
        ]
      },
      timeline: [
        {
          title: "Project Kickoff",
          date: "Jan 2024",
          description: "Initial assessment and team formation"
        },
        {
          title: "Infrastructure Migration",
          date: "Feb 2024",
          description: "Cloud setup and IoT sensor installation"
        },
        {
          title: "System Integration",
          date: "Apr 2024",
          description: "Data platform development and testing"
        },
        {
          title: "Go-Live",
          date: "Jun 2024",
          description: "Full system deployment and staff training"
        },
        {
          title: "Optimization",
          date: "Aug 2024",
          description: "Performance tuning and feature enhancements"
        }
      ]
    },
    {
      id: 2,
      title: "E-commerce Platform Modernization",
      client: "RetailMax Solutions",
      clientLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      industry: "Retail",
      companySize: "200-500 employees",
      projectType: "Platform Modernization",
      duration: "6 months",
      teamSize: "8 experts",
      roi: "280%",
      challengePreview: "Outdated e-commerce platform was losing 25% of potential customers due to poor user experience and slow loading times.",
      challenge: `RetailMax Solutions was experiencing significant customer churn due to their outdated e-commerce platform. The site had slow loading times, poor mobile experience, and limited functionality that was driving customers to competitors.

The platform couldn't handle peak traffic loads during sales events, resulting in lost revenue and damaged brand reputation. They needed a modern, scalable solution that would improve user experience and support their growth objectives.`,
      solution: `We developed a modern, responsive e-commerce platform using cutting-edge technologies and best practices. The solution included performance optimization, mobile-first design, and advanced features like personalized recommendations and real-time inventory management.

Our approach focused on creating a seamless user experience across all devices while ensuring the platform could scale to handle high traffic volumes during peak periods.`,
      results: `The new platform resulted in a 280% ROI with significant improvements in conversion rates and customer satisfaction. Page load times decreased by 70%, and mobile conversions increased by 85%.

The platform now handles 10x more concurrent users during peak periods without performance degradation, and customer satisfaction scores improved by 40%.`,
      keyMetrics: [
        { value: "85%", label: "Mobile Conversion Increase" },
        { value: "70%", label: "Faster Load Times" },
        { value: "40%", label: "Higher Satisfaction" },
        { value: "280%", label: "ROI Achieved" }
      ],
      technologies: ["React", "Node.js", "AWS", "MongoDB", "Redis", "Stripe"],
      painPoints: [
        "25% customer loss due to poor UX",
        "Slow loading times affecting conversions",
        "Platform crashes during peak traffic",
        "Poor mobile experience",
        "Limited scalability options"
      ],
      implementationSteps: [
        {
          title: "UX/UI Design",
          description: "Complete redesign focusing on user experience and conversion optimization"
        },
        {
          title: "Platform Development",
          description: "Building the new e-commerce platform with modern technologies"
        },
        {
          title: "Performance Optimization",
          description: "Implementation of caching, CDN, and performance monitoring"
        },
        {
          title: "Testing & QA",
          description: "Comprehensive testing including load testing and security audits"
        },
        {
          title: "Migration & Launch",
          description: "Seamless migration of data and go-live with minimal downtime"
        }
      ],
      beforeAfter: {
        before: [
          "Average page load time of 8 seconds",
          "25% cart abandonment rate",
          "Frequent crashes during sales events",
          "Poor mobile experience with 15% conversion"
        ],
        after: [
          "Average page load time of 2.4 seconds",
          "12% cart abandonment rate",
          "Zero downtime during peak traffic",
          "Optimized mobile experience with 85% higher conversion"
        ]
      },
      timeline: [
        {
          title: "Design Phase",
          date: "Mar 2024",
          description: "UX research and platform design"
        },
        {
          title: "Development Start",
          date: "Apr 2024",
          description: "Core platform development begins"
        },
        {
          title: "Beta Testing",
          date: "Jul 2024",
          description: "Internal testing and optimization"
        },
        {
          title: "Platform Launch",
          date: "Aug 2024",
          description: "Full platform deployment"
        },
        {
          title: "Post-Launch Support",
          date: "Sep 2024",
          description: "Monitoring and continuous improvements"
        }
      ]
    },
    {
      id: 3,
      title: "Healthcare Data Analytics Platform",
      client: "MedTech Innovations",
      clientLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      industry: "Healthcare",
      companySize: "100-200 employees",
      projectType: "Data Analytics",
      duration: "10 months",
      teamSize: "15 experts",
      roi: "420%",
      challengePreview: "Fragmented patient data across multiple systems was preventing comprehensive care analysis and reducing treatment effectiveness.",
      challenge: `MedTech Innovations was struggling with fragmented patient data scattered across multiple systems, making it impossible to get a comprehensive view of patient care. This fragmentation was affecting treatment decisions and preventing the identification of care improvement opportunities.

The lack of integrated analytics was also impacting their ability to demonstrate value to healthcare providers and comply with evolving healthcare regulations.`,
      solution: `We developed a comprehensive healthcare data analytics platform that integrates data from multiple sources and provides actionable insights for improved patient care. The solution includes HIPAA-compliant data processing, real-time analytics, and predictive modeling capabilities.

Our platform enables healthcare providers to make data-driven decisions, identify at-risk patients, and optimize treatment protocols based on comprehensive patient histories and outcomes data.`,
      results: `The analytics platform delivered a 420% ROI by improving patient outcomes and operational efficiency. Treatment effectiveness increased by 35%, while administrative costs decreased by 25%.

The platform now processes data from over 50,000 patients monthly, providing insights that have led to improved care protocols and better resource allocation.`,
      keyMetrics: [
        { value: "35%", label: "Treatment Effectiveness" },
        { value: "25%", label: "Cost Reduction" },
        { value: "50K+", label: "Patients Analyzed" },
        { value: "420%", label: "ROI Achieved" }
      ],
      technologies: ["Python", "TensorFlow", "AWS", "PostgreSQL", "Docker", "Kubernetes"],
      painPoints: [
        "Fragmented patient data across systems",
        "No comprehensive care analysis",
        "Difficulty in identifying at-risk patients",
        "Manual reporting taking weeks",
        "Compliance challenges with regulations"
      ],
      implementationSteps: [
        {
          title: "Data Architecture Design",
          description: "Design of HIPAA-compliant data integration architecture"
        },
        {
          title: "Integration Development",
          description: "Building connectors for various healthcare systems"
        },
        {
          title: "Analytics Engine",
          description: "Development of predictive analytics and reporting capabilities"
        },
        {
          title: "Security Implementation",
          description: "Implementation of healthcare-grade security and compliance measures"
        },
        {
          title: "Training & Deployment",
          description: "Staff training and phased deployment across facilities"
        }
      ],
      beforeAfter: {
        before: [
          "Data scattered across 12 different systems",
          "Manual report generation taking 2-3 weeks",
          "No predictive analytics capabilities",
          "Limited visibility into patient outcomes"
        ],
        after: [
          "Unified data platform with real-time access",
          "Automated reports generated in minutes",
          "Predictive models identifying at-risk patients",
          "Comprehensive outcome tracking and analysis"
        ]
      },
      timeline: [
        {
          title: "Requirements Analysis",
          date: "Feb 2024",
          description: "Healthcare workflow analysis and requirements gathering"
        },
        {
          title: "Architecture Design",
          date: "Mar 2024",
          description: "Data architecture and security framework design"
        },
        {
          title: "Development Phase",
          date: "May 2024",
          description: "Platform development and integration work"
        },
        {
          title: "Security Audit",
          date: "Sep 2024",
          description: "Comprehensive security testing and compliance verification"
        },
        {
          title: "Production Deployment",
          date: "Nov 2024",
          description: "Full platform deployment and staff training"
        }
      ]
    }
  ];

  // Mock data for filters
  const filters = {
    industries: ["Manufacturing", "Retail", "Healthcare", "Finance", "Technology", "Education"],
    projectTypes: ["Digital Transformation", "Platform Modernization", "Data Analytics", "Cloud Migration", "Mobile Development"],
    companySizes: ["50-100 employees", "100-200 employees", "200-500 employees", "500-1000 employees", "1000+ employees"],
    challenges: ["Legacy Systems", "Scalability", "User Experience", "Data Integration", "Performance", "Security"]
  };

  // Mock data for aggregated results
  const aggregatedResults = {
    averageEfficiency: "42%",
    totalSavings: "$2.8M",
    averageDuration: "7.2 months",
    clientsServed: "150+",
    successRate: "98%",
    retentionRate: "94%",
    totalProjects: "200+",
    industriesServed: "12",
    averageTeamSize: "10",
    onTimeDelivery: "96%"
  };

  // Mock data for client spotlight
  const spotlightClients = [
    {
      id: 1,
      company: "Global Manufacturing Corp",
      industry: "Manufacturing",
      partnership: "3-Year Strategic Partnership",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      description: "Our ongoing partnership has transformed their operations across 15 facilities, delivering consistent improvements in efficiency and cost savings year over year.",
      achievements: [
        { value: "15", label: "Facilities Transformed" },
        { value: "45%", label: "Efficiency Gain" },
        { value: "$5.2M", label: "Annual Savings" },
        { value: "3", label: "Years Partnership" }
      ],
      testimonial: "CorpEdge Pro has been instrumental in our digital transformation journey. Their expertise and commitment to our success has made them a true strategic partner.",
      contactName: "Sarah Johnson",
      contactTitle: "CTO",
      contactPhoto: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      company: "HealthTech Solutions",
      industry: "Healthcare",
      partnership: "Long-term Innovation Partner",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      description: "Together, we've revolutionized patient care delivery through innovative technology solutions that have improved outcomes for over 100,000 patients.",
      achievements: [
        { value: "100K+", label: "Patients Impacted" },
        { value: "35%", label: "Outcome Improvement" },
        { value: "8", label: "Facilities Connected" },
        { value: "2.5", label: "Years Partnership" }
      ],
      testimonial: "The analytics platform has transformed how we deliver care. We can now identify at-risk patients early and provide proactive interventions.",
      contactName: "Dr. Michael Chen",
      contactTitle: "Chief Medical Officer",
      contactPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    }
  ];

  // Filter and sort case studies
  const filteredCaseStudies = caseStudies?.filter(caseStudy => {
    // Search filter
    if (searchTerm && !caseStudy?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) &&
        !caseStudy?.client?.toLowerCase()?.includes(searchTerm?.toLowerCase()) &&
        !caseStudy?.challengePreview?.toLowerCase()?.includes(searchTerm?.toLowerCase())) {
      return false;
    }

    // Category filters
    for (const [category, selectedValues] of Object.entries(activeFilters)) {
      if (selectedValues?.length > 0) {
        const caseStudyValue = category === 'challenge' 
          ? caseStudy?.painPoints?.some(point => selectedValues?.some(filter => point?.toLowerCase()?.includes(filter?.toLowerCase())))
          : caseStudy?.[category];
        
        if (category !== 'challenge' && !selectedValues?.includes(caseStudyValue)) {
          return false;
        }
        if (category === 'challenge' && !caseStudyValue) {
          return false;
        }
      }
    }

    return true;
  })?.sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b?.id - a?.id;
      case 'oldest':
        return a?.id - b?.id;
      case 'roi':
        return parseInt(b?.roi) - parseInt(a?.roi);
      case 'duration':
        return parseInt(a?.duration) - parseInt(b?.duration);
      default:
        return 0;
    }
  });

  const handleFilterChange = (category, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [category]: prev?.[category]?.includes(value)
        ? prev?.[category]?.filter(item => item !== value)
        : [...prev?.[category], value]
    }));
  };

  const handleClearFilters = () => {
    setActiveFilters({
      industry: [],
      projectType: [],
      companySize: [],
      challenge: []
    });
    setSearchTerm('');
  };

  const handleViewDetails = (caseStudy) => {
    setSelectedCaseStudy(caseStudy);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCaseStudy(null);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Case Studies - Success Stories & Results | CorpEdge Pro</title>
        <meta name="description" content="Explore our client transformation journeys with measurable results, detailed ROI calculations, and real success stories across industries." />
        <meta name="keywords" content="case studies, client success, ROI, business transformation, results, testimonials" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="TrendingUp" size={16} />
                <span>Proven Results</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Success Stories &
                <span className="text-gradient-primary"> Measurable Results</span>
              </h1>
              
              <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
                Discover how we've transformed businesses across industries with data-driven solutions, 
                delivering measurable ROI and long-term value for our clients.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={20}
                  className="bg-success hover:bg-success/90 text-success-foreground"
                >
                  Schedule Consultation
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Download"
                  iconPosition="left"
                  iconSize={20}
                >
                  Download Case Studies
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              <div className="text-center p-6 bg-background/80 backdrop-blur-sm rounded-xl border border-border">
                <div className="text-3xl font-bold text-primary mb-2">200+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="text-center p-6 bg-background/80 backdrop-blur-sm rounded-xl border border-border">
                <div className="text-3xl font-bold text-success mb-2">98%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
              <div className="text-center p-6 bg-background/80 backdrop-blur-sm rounded-xl border border-border">
                <div className="text-3xl font-bold text-secondary mb-2">$2.8M</div>
                <div className="text-sm text-muted-foreground">Total Savings</div>
              </div>
              <div className="text-center p-6 bg-background/80 backdrop-blur-sm rounded-xl border border-border">
                <div className="text-3xl font-bold text-accent mb-2">94%</div>
                <div className="text-sm text-muted-foreground">Client Retention</div>
              </div>
            </div>
          </div>
        </section>

        {/* Results Dashboard */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <ResultsDashboard aggregatedResults={aggregatedResults} />
          </div>
        </section>

        {/* Client Spotlight */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <ClientSpotlight spotlightClients={spotlightClients} />
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Detailed Case Studies
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Explore in-depth analysis of our client transformations, including challenges, solutions, and measurable outcomes.
              </p>
            </div>

            {/* Filter Bar */}
            <FilterBar
              filters={filters}
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            {/* Case Studies Grid */}
            {filteredCaseStudies?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCaseStudies?.map(caseStudy => (
                  <CaseStudyCard
                    key={caseStudy?.id}
                    caseStudy={caseStudy}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No case studies found</h3>
                <p className="text-text-secondary mb-6">
                  Try adjusting your filters or search terms to find relevant case studies.
                </p>
                <Button
                  variant="outline"
                  onClick={handleClearFilters}
                  iconName="RefreshCw"
                  iconPosition="left"
                  iconSize={16}
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl text-text-secondary mb-8">
              Join our growing list of successful clients and transform your business with proven solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                variant="default"
                size="lg"
                iconName="MessageSquare"
                iconPosition="left"
                iconSize={20}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Start Your Project
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                iconSize={20}
              >
                Call: (555) 123-4567
              </Button>
            </div>
          </div>
        </section>

        {/* Case Study Modal */}
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />

        {/* Footer */}
        <footer className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                    <Icon name="Zap" size={20} color="var(--color-primary)" strokeWidth={2.5} />
                  </div>
                  <div>
                    <span className="text-xl font-bold">CorpEdge</span>
                    <span className="text-sm font-medium ml-1">Pro</span>
                  </div>
                </div>
                <p className="text-primary-foreground/80 mb-4 max-w-md">
                  Transforming businesses through innovative technology solutions and strategic partnerships.
                </p>
                <div className="flex space-x-4">
                  <Icon name="Linkedin" size={20} className="hover:text-accent cursor-pointer transition-executive" />
                  <Icon name="Twitter" size={20} className="hover:text-accent cursor-pointer transition-executive" />
                  <Icon name="Mail" size={20} className="hover:text-accent cursor-pointer transition-executive" />
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-primary-foreground/80">
                  <li><a href="/about-company-universe-story" className="hover:text-white transition-executive">About Us</a></li>
                  <li><a href="/services-solutions-showcase-hub" className="hover:text-white transition-executive">Services</a></li>
                  <li><a href="/contact-multi-channel-engagement-system" className="hover:text-white transition-executive">Contact</a></li>
                  <li><a href="/client-portal-success-dashboard-resources" className="hover:text-white transition-executive">Client Portal</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Contact Info</h4>
                <ul className="space-y-2 text-primary-foreground/80">
                  <li className="flex items-center space-x-2">
                    <Icon name="Phone" size={16} />
                    <span>(555) 123-4567</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Icon name="Mail" size={16} />
                    <span>hello@corpedgepro.com</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Icon name="MapPin" size={16} />
                    <span>New York, NY</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
              <p>&copy; {new Date()?.getFullYear()} CorpEdge Pro. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default CaseStudiesPage;