import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IndustryShowcase = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('healthcare');

  const industries = [
    {
      id: 'healthcare',
      name: 'Healthcare',
      icon: 'Heart',
      description: 'Transforming patient care through digital innovation and operational excellence',
      color: 'from-red-500 to-pink-500',
      stats: {
        clients: '50+',
        projects: '120+',
        satisfaction: '98%'
      },
      challenges: [
        'Patient data management and security',
        'Regulatory compliance (HIPAA, FDA)',
        'Operational efficiency optimization',
        'Telemedicine integration'
      ],
      solutions: [
        'Electronic Health Record (EHR) optimization',
        'Patient portal development',
        'Compliance automation systems',
        'Telehealth platform integration'
      ],
      caseStudy: {
        client: 'Regional Medical Center',
        challenge: 'Streamline patient intake and reduce wait times by 40%',
        solution: 'Implemented digital intake system with automated scheduling',
        result: '45% reduction in wait times, 30% increase in patient satisfaction'
      },
      testimonial: {
        quote: 'CorpEdge Pro transformed our patient experience. The digital intake system has revolutionized our operations.',
        author: 'Dr. Sarah Johnson',
        title: 'Chief Medical Officer',
        company: 'Regional Medical Center'
      }
    },
    {
      id: 'finance',
      name: 'Financial Services',
      icon: 'DollarSign',
      description: 'Driving financial innovation while ensuring security and regulatory compliance',
      color: 'from-green-500 to-emerald-500',
      stats: {
        clients: '35+',
        projects: '85+',
        satisfaction: '97%'
      },
      challenges: [
        'Digital transformation and modernization',
        'Regulatory compliance (SOX, PCI DSS)',
        'Risk management and fraud prevention',
        'Customer experience enhancement'
      ],
      solutions: [
        'Core banking system modernization',
        'Automated compliance reporting',
        'AI-powered fraud detection',
        'Digital customer onboarding'
      ],
      caseStudy: {
        client: 'Community Bank Network',
        challenge: 'Modernize legacy systems and improve customer digital experience',
        solution: 'Phased digital transformation with new core banking platform',
        result: '60% faster transaction processing, 85% increase in digital adoption'
      },
      testimonial: {
        quote: 'The digital transformation exceeded our expectations. Our customers love the new experience.',
        author: 'Michael Chen',
        title: 'VP of Technology',
        company: 'Community Bank Network'
      }
    },
    {
      id: 'retail',
      name: 'Retail & E-commerce',
      icon: 'ShoppingBag',
      description: 'Enhancing customer experiences and optimizing omnichannel operations',
      color: 'from-purple-500 to-indigo-500',
      stats: {
        clients: '75+',
        projects: '200+',
        satisfaction: '96%'
      },
      challenges: [
        'Omnichannel customer experience',
        'Inventory management optimization',
        'Supply chain visibility',
        'Personalization at scale'
      ],
      solutions: [
        'Unified commerce platform development',
        'AI-powered inventory optimization',
        'Supply chain management systems',
        'Customer personalization engines'
      ],
      caseStudy: {
        client: 'Fashion Forward Retail',
        challenge: 'Integrate online and offline customer experiences across 50+ stores',
        solution: 'Omnichannel platform with unified inventory and customer data',
        result: '35% increase in customer lifetime value, 50% improvement in inventory turnover'
      },
      testimonial: {
        quote: 'Our omnichannel transformation has been a game-changer for customer satisfaction and operational efficiency.',
        author: 'Lisa Rodriguez',
        title: 'Chief Digital Officer',
        company: 'Fashion Forward Retail'
      }
    },
    {
      id: 'manufacturing',
      name: 'Manufacturing',
      icon: 'Factory',
      description: 'Optimizing production processes and enabling Industry 4.0 transformation',
      color: 'from-orange-500 to-red-500',
      stats: {
        clients: '40+',
        projects: '95+',
        satisfaction: '99%'
      },
      challenges: [
        'Production efficiency optimization',
        'Quality control and compliance',
        'Supply chain management',
        'Predictive maintenance implementation'
      ],
      solutions: [
        'Manufacturing execution systems (MES)',
        'Quality management automation',
        'Supply chain optimization platforms',
        'IoT-enabled predictive maintenance'
      ],
      caseStudy: {
        client: 'Precision Manufacturing Corp',
        challenge: 'Reduce production downtime and improve quality control processes',
        solution: 'Implemented IoT sensors and predictive maintenance system',
        result: '25% reduction in unplanned downtime, 40% improvement in quality metrics'
      },
      testimonial: {
        quote: 'The predictive maintenance system has transformed our operations. We can now prevent issues before they occur.',
        author: 'Robert Kim',
        title: 'Operations Director',
        company: 'Precision Manufacturing Corp'
      }
    },
    {
      id: 'technology',
      name: 'Technology',
      icon: 'Cpu',
      description: 'Accelerating innovation and scaling technology solutions for growth',
      color: 'from-blue-500 to-cyan-500',
      stats: {
        clients: '60+',
        projects: '150+',
        satisfaction: '98%'
      },
      challenges: [
        'Rapid scaling and infrastructure',
        'Product development acceleration',
        'Technical debt management',
        'Security and compliance'
      ],
      solutions: [
        'Cloud infrastructure optimization',
        'DevOps and CI/CD implementation',
        'Legacy system modernization',
        'Security framework development'
      ],
      caseStudy: {
        client: 'TechStart Innovations',
        challenge: 'Scale infrastructure to support 10x user growth while maintaining performance',
        solution: 'Cloud-native architecture with auto-scaling and microservices',
        result: 'Successfully scaled to 1M+ users with 99.9% uptime and 50% cost reduction'
      },
      testimonial: {
        quote: 'CorpEdge Pro helped us scale efficiently. Their expertise was crucial to our rapid growth.',
        author: 'Jennifer Park',
        title: 'CTO',
        company: 'TechStart Innovations'
      }
    },
    {
      id: 'education',
      name: 'Education',
      icon: 'GraduationCap',
      description: 'Transforming learning experiences through digital innovation and operational efficiency',
      color: 'from-teal-500 to-green-500',
      stats: {
        clients: '25+',
        projects: '60+',
        satisfaction: '97%'
      },
      challenges: [
        'Digital learning platform development',
        'Student information system integration',
        'Remote learning infrastructure',
        'Administrative process automation'
      ],
      solutions: [
        'Learning management system (LMS) implementation',
        'Student portal development',
        'Virtual classroom solutions',
        'Administrative workflow automation'
      ],
      caseStudy: {
        client: 'Metropolitan University',
        challenge: 'Transition to hybrid learning model with seamless online/offline integration',
        solution: 'Comprehensive LMS with integrated video conferencing and collaboration tools',
        result: '95% student satisfaction with online learning, 30% improvement in engagement metrics'
      },
      testimonial: {
        quote: 'The hybrid learning platform has revolutionized our educational delivery. Students and faculty love it.',
        author: 'Dr. Amanda Foster',
        title: 'VP of Academic Technology',
        company: 'Metropolitan University'
      }
    }
  ];

  const selectedIndustryData = industries?.find(industry => industry?.id === selectedIndustry);

  return (
    <section className="py-16 bg-gradient-to-br from-surface to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-4">
            <Icon name="Building2" size={16} />
            <span className="text-sm font-medium">Industry Expertise</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Specialized Solutions by Industry
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Deep industry expertise with tailored solutions that address specific challenges and opportunities
          </p>
        </div>

        {/* Industry Selection */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {industries?.map((industry) => (
            <button
              key={industry?.id}
              onClick={() => setSelectedIndustry(industry?.id)}
              className={`p-4 rounded-xl border-2 transition-executive text-center ${
                selectedIndustry === industry?.id
                  ? 'border-primary bg-primary/5 transform scale-105'
                  : 'border-border hover:border-primary/50 bg-white hover:bg-surface'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg mx-auto mb-2 flex items-center justify-center bg-gradient-to-br ${
                selectedIndustry === industry?.id ? industry?.color : 'from-surface to-border'
              }`}>
                <Icon 
                  name={industry?.icon} 
                  size={24} 
                  color={selectedIndustry === industry?.id ? 'white' : 'var(--color-primary)'} 
                />
              </div>
              <span className={`text-sm font-medium ${
                selectedIndustry === industry?.id ? 'text-primary' : 'text-text-primary'
              }`}>
                {industry?.name}
              </span>
            </button>
          ))}
        </div>

        {/* Selected Industry Details */}
        {selectedIndustryData && (
          <div className="bg-white rounded-xl border border-border executive-shadow-lg overflow-hidden">
            {/* Header */}
            <div className={`bg-gradient-to-r ${selectedIndustryData?.color} p-8 text-white`}>
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
                  <Icon name={selectedIndustryData?.icon} size={32} color="white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">{selectedIndustryData?.name}</h3>
                  <p className="text-white/90">{selectedIndustryData?.description}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold">{selectedIndustryData?.stats?.clients}</div>
                  <div className="text-white/80 text-sm">Clients Served</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{selectedIndustryData?.stats?.projects}</div>
                  <div className="text-white/80 text-sm">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{selectedIndustryData?.stats?.satisfaction}</div>
                  <div className="text-white/80 text-sm">Client Satisfaction</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Challenges */}
                <div>
                  <h4 className="text-xl font-bold text-text-primary mb-4 flex items-center space-x-2">
                    <Icon name="AlertTriangle" size={20} color="var(--color-warning)" />
                    <span>Common Challenges</span>
                  </h4>
                  <ul className="space-y-3">
                    {selectedIndustryData?.challenges?.map((challenge, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Icon name="ArrowRight" size={16} color="var(--color-warning)" className="mt-0.5 flex-shrink-0" />
                        <span className="text-text-secondary">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions */}
                <div>
                  <h4 className="text-xl font-bold text-text-primary mb-4 flex items-center space-x-2">
                    <Icon name="CheckCircle" size={20} color="var(--color-success)" />
                    <span>Our Solutions</span>
                  </h4>
                  <ul className="space-y-3">
                    {selectedIndustryData?.solutions?.map((solution, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Icon name="Check" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                        <span className="text-text-secondary">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Case Study */}
              <div className="bg-surface rounded-xl p-6 mb-8">
                <h4 className="text-xl font-bold text-text-primary mb-4 flex items-center space-x-2">
                  <Icon name="FileText" size={20} color="var(--color-primary)" />
                  <span>Featured Case Study</span>
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h5 className="font-semibold text-text-primary mb-2">Client</h5>
                    <p className="text-text-secondary text-sm">{selectedIndustryData?.caseStudy?.client}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-text-primary mb-2">Challenge</h5>
                    <p className="text-text-secondary text-sm">{selectedIndustryData?.caseStudy?.challenge}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-text-primary mb-2">Solution</h5>
                    <p className="text-text-secondary text-sm">{selectedIndustryData?.caseStudy?.solution}</p>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-success/10 rounded-lg border border-success/20">
                  <h5 className="font-semibold text-success mb-2 flex items-center space-x-2">
                    <Icon name="TrendingUp" size={16} />
                    <span>Results Achieved</span>
                  </h5>
                  <p className="text-success text-sm">{selectedIndustryData?.caseStudy?.result}</p>
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-white border border-border rounded-xl p-6">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${selectedIndustryData?.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon name="Quote" size={20} color="white" />
                  </div>
                  <div className="flex-1">
                    <blockquote className="text-text-secondary italic mb-4">
                      "{selectedIndustryData?.testimonial?.quote}"
                    </blockquote>
                    <div className="flex items-center space-x-3">
                      <div>
                        <div className="font-semibold text-text-primary">
                          {selectedIndustryData?.testimonial?.author}
                        </div>
                        <div className="text-sm text-text-secondary">
                          {selectedIndustryData?.testimonial?.title}, {selectedIndustryData?.testimonial?.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center mt-8">
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="default"
                    size="lg"
                    iconName="FileText"
                    iconPosition="left"
                  >
                    View {selectedIndustryData?.name} Case Studies
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="Calendar"
                    iconPosition="left"
                  >
                    Schedule Industry Consultation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default IndustryShowcase;