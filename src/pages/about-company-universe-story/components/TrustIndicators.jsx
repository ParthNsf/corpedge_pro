import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustIndicators = () => {
  const certifications = [
    {
      id: 1,
      name: 'ISO 27001',
      description: 'Information Security Management',
      icon: 'Shield',
      color: 'from-blue-500 to-blue-600',
      year: '2023'
    },
    {
      id: 2,
      name: 'SOC 2 Type II',
      description: 'Security & Availability Controls',
      icon: 'Lock',
      color: 'from-green-500 to-green-600',
      year: '2023'
    },
    {
      id: 3,
      name: 'AWS Partner',
      description: 'Advanced Consulting Partner',
      icon: 'Cloud',
      color: 'from-orange-500 to-orange-600',
      year: '2022'
    },
    {
      id: 4,
      name: 'Microsoft Gold',
      description: 'Cloud Platform Competency',
      icon: 'Award',
      color: 'from-purple-500 to-purple-600',
      year: '2023'
    }
  ];

  const awards = [
    {
      id: 1,
      title: 'Best Digital Transformation Partner',
      organization: 'TechExcellence Awards',
      year: '2023',
      description: 'Recognized for outstanding client results and innovation in digital transformation services.'
    },
    {
      id: 2,
      title: 'Top Workplace Culture',
      organization: 'Great Place to Work',
      year: '2023',
      description: 'Certified as a Great Place to Work based on employee satisfaction and company culture.'
    },
    {
      id: 3,
      title: 'Innovation Excellence Award',
      organization: 'Business Innovation Council',
      year: '2022',
      description: 'Honored for breakthrough solutions in AI-powered business intelligence platforms.'
    },
    {
      id: 4,
      title: 'Client Choice Award',
      organization: 'Industry Review Board',
      year: '2022',
      description: 'Voted #1 by clients for service excellence and project delivery success rates.'
    }
  ];

  const mediaFeatures = [
    {
      id: 1,
      publication: 'TechCrunch',
      title: 'How CorpEdge Pro is Democratizing Enterprise Solutions',
      date: 'March 2024',
      type: 'Feature Article',
      image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      publication: 'Forbes',
      title: 'Rising Stars in Digital Transformation',
      date: 'January 2024',
      type: 'Industry Spotlight',
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=200&fit=crop'
    },
    {
      id: 3,
      publication: 'Harvard Business Review',
      title: 'The Future of Client-Centric Consulting',
      date: 'November 2023',
      type: 'Expert Commentary',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop'
    },
    {
      id: 4,
      publication: 'MIT Technology Review',
      title: 'AI-Driven Business Intelligence Trends',
      date: 'September 2023',
      type: 'Research Citation',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=200&fit=crop'
    }
  ];

  const partnerships = [
    {
      id: 1,
      name: 'Amazon Web Services',
      logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=120&h=60&fit=crop',
      level: 'Advanced Consulting Partner',
      description: 'Certified to deliver enterprise cloud solutions'
    },
    {
      id: 2,
      name: 'Microsoft',
      logo: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=120&h=60&fit=crop',
      level: 'Gold Partner',
      description: 'Cloud platform and productivity solutions expertise'
    },
    {
      id: 3,
      name: 'Google Cloud',
      logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=120&h=60&fit=crop',
      level: 'Premier Partner',
      description: 'Data analytics and machine learning specialization'
    },
    {
      id: 4,
      name: 'Salesforce',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=60&fit=crop',
      level: 'Consulting Partner',
      description: 'CRM implementation and customization services'
    }
  ];

  const complianceStandards = [
    {
      id: 1,
      standard: 'GDPR',
      description: 'General Data Protection Regulation compliance for EU data handling',
      status: 'Certified',
      icon: 'Shield'
    },
    {
      id: 2,
      standard: 'HIPAA',
      description: 'Healthcare data privacy and security compliance',
      status: 'Certified',
      icon: 'Heart'
    },
    {
      id: 3,
      standard: 'PCI DSS',
      description: 'Payment Card Industry Data Security Standard',
      status: 'Certified',
      icon: 'CreditCard'
    },
    {
      id: 4,
      standard: 'SOX',
      description: 'Sarbanes-Oxley Act compliance for financial reporting',
      status: 'Certified',
      icon: 'FileText'
    }
  ];

  return (
    <div className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Trust & Recognition</h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our commitment to excellence is validated by industry certifications, client recognition, 
            and media acknowledgment of our innovative approach to digital transformation.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8 text-center">Security & Compliance Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert) => (
              <div key={cert?.id} className="bg-white rounded-2xl p-6 executive-shadow hover-lift text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${cert?.color} flex items-center justify-center`}>
                  <Icon name={cert?.icon} size={24} color="white" />
                </div>
                <h4 className="text-lg font-bold text-primary mb-2">{cert?.name}</h4>
                <p className="text-text-secondary text-sm mb-3">{cert?.description}</p>
                <div className="inline-flex items-center space-x-1 bg-success/10 text-success px-3 py-1 rounded-full text-xs font-medium">
                  <Icon name="CheckCircle" size={12} />
                  <span>Certified {cert?.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8 text-center">Industry Awards & Recognition</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {awards?.map((award) => (
              <div key={award?.id} className="bg-white rounded-2xl p-8 executive-shadow hover-lift">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name="Trophy" size={20} className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-lg font-bold text-primary">{award?.title}</h4>
                      <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                        {award?.year}
                      </span>
                    </div>
                    <p className="text-secondary font-medium mb-2">{award?.organization}</p>
                    <p className="text-text-secondary text-sm">{award?.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Features */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8 text-center">Media Coverage & Press</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaFeatures?.map((feature) => (
              <div key={feature?.id} className="bg-white rounded-2xl overflow-hidden executive-shadow hover-lift">
                <Image
                  src={feature?.image}
                  alt={feature?.publication}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-secondary">{feature?.publication}</span>
                    <span className="text-xs text-text-secondary">{feature?.date}</span>
                  </div>
                  <h4 className="font-semibold text-primary text-sm mb-2 line-clamp-2">{feature?.title}</h4>
                  <span className="inline-block bg-accent/10 text-accent px-2 py-1 rounded-full text-xs">
                    {feature?.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Partnerships */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8 text-center">Strategic Technology Partnerships</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerships?.map((partner) => (
              <div key={partner?.id} className="bg-white rounded-2xl p-6 executive-shadow hover-lift text-center">
                <Image
                  src={partner?.logo}
                  alt={partner?.name}
                  className="w-20 h-10 mx-auto mb-4 object-contain"
                />
                <h4 className="font-bold text-primary mb-1">{partner?.name}</h4>
                <p className="text-secondary text-sm font-medium mb-2">{partner?.level}</p>
                <p className="text-text-secondary text-xs">{partner?.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Standards */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8 text-center">Regulatory Compliance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceStandards?.map((standard) => (
              <div key={standard?.id} className="bg-white rounded-2xl p-6 executive-shadow hover-lift">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
                    <Icon name={standard?.icon} size={18} className="text-success" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">{standard?.standard}</h4>
                    <span className="text-success text-sm font-medium">{standard?.status}</span>
                  </div>
                </div>
                <p className="text-text-secondary text-sm">{standard?.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Statement */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 executive-shadow text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Icon name="ShieldCheck" size={32} className="text-primary" />
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-4">
              Your Trust is Our Foundation
            </h3>
            <p className="text-text-secondary text-lg leading-relaxed mb-8">
              Every certification, award, and recognition represents our unwavering commitment to excellence, 
              security, and client success. We don't just meet industry standards—we set them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-executive">
                <Icon name="Download" size={18} />
                <span>Download Compliance Report</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-surface text-primary px-6 py-3 rounded-xl font-medium hover:bg-primary/5 transition-executive">
                <Icon name="FileText" size={18} />
                <span>View Security Whitepaper</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustIndicators;