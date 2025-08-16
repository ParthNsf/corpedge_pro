import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceComparison = () => {
  const [selectedServices, setSelectedServices] = useState(['essential', 'professional']);

  const servicePackages = [
    {
      id: 'essential',
      name: 'Essential',
      subtitle: 'Perfect for startups',
      price: '$2,500',
      period: '/month',
      description: 'Core services to get your business started with professional foundations',
      features: [
        { name: 'Strategic Planning', included: true, details: 'Basic business strategy development' },
        { name: 'Process Documentation', included: true, details: 'Standard operating procedures' },
        { name: 'Technology Setup', included: true, details: 'Essential tools and systems' },
        { name: 'Monthly Reporting', included: true, details: 'Basic performance metrics' },
        { name: 'Email Support', included: true, details: '24/7 email assistance' },
        { name: 'Advanced Analytics', included: false, details: 'Detailed business intelligence' },
        { name: 'Custom Integrations', included: false, details: 'Tailored system connections' },
        { name: 'Dedicated Manager', included: false, details: 'Personal account management' },
        { name: 'Priority Support', included: false, details: 'Phone and chat support' },
        { name: 'Training Programs', included: false, details: 'Team skill development' }
      ],
      highlights: ['Quick Setup', 'Cost Effective', 'Core Features'],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional',
      subtitle: 'Most popular choice',
      price: '$5,500',
      period: '/month',
      description: 'Comprehensive solution for growing businesses ready to scale operations',
      features: [
        { name: 'Strategic Planning', included: true, details: 'Advanced strategic development' },
        { name: 'Process Documentation', included: true, details: 'Comprehensive process mapping' },
        { name: 'Technology Setup', included: true, details: 'Advanced system implementation' },
        { name: 'Monthly Reporting', included: true, details: 'Detailed analytics and insights' },
        { name: 'Email Support', included: true, details: '24/7 multi-channel support' },
        { name: 'Advanced Analytics', included: true, details: 'Business intelligence dashboard' },
        { name: 'Custom Integrations', included: true, details: 'API connections and automation' },
        { name: 'Dedicated Manager', included: true, details: 'Personal account management' },
        { name: 'Priority Support', included: false, details: 'Phone and chat support' },
        { name: 'Training Programs', included: false, details: 'Team skill development' }
      ],
      highlights: ['Most Popular', 'Best Value', 'Scalable'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      subtitle: 'For large organizations',
      price: '$12,000',
      period: '/month',
      description: 'Full-service solution with premium support for enterprise-level requirements',
      features: [
        { name: 'Strategic Planning', included: true, details: 'Executive-level strategic consulting' },
        { name: 'Process Documentation', included: true, details: 'Enterprise process architecture' },
        { name: 'Technology Setup', included: true, details: 'Enterprise system deployment' },
        { name: 'Monthly Reporting', included: true, details: 'Executive dashboards and reports' },
        { name: 'Email Support', included: true, details: 'White-glove support experience' },
        { name: 'Advanced Analytics', included: true, details: 'Predictive analytics and AI insights' },
        { name: 'Custom Integrations', included: true, details: 'Complex system orchestration' },
        { name: 'Dedicated Manager', included: true, details: 'Senior account management team' },
        { name: 'Priority Support', included: true, details: '24/7 phone, chat, and on-site' },
        { name: 'Training Programs', included: true, details: 'Comprehensive team development' }
      ],
      highlights: ['Premium Support', 'Full Service', 'Enterprise Grade'],
      popular: false
    }
  ];

  const toggleServiceSelection = (serviceId) => {
    setSelectedServices(prev => {
      if (prev?.includes(serviceId)) {
        return prev?.filter(id => id !== serviceId);
      } else if (prev?.length < 3) {
        return [...prev, serviceId];
      }
      return prev;
    });
  };

  const selectedPackages = servicePackages?.filter(pkg => selectedServices?.includes(pkg?.id));

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Icon name="GitCompare" size={16} />
            <span className="text-sm font-medium">Service Comparison</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Choose the Right Package
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
            Compare our service packages to find the perfect fit for your business needs and budget
          </p>
          
          {/* Package Selection */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {servicePackages?.map((pkg) => (
              <button
                key={pkg?.id}
                onClick={() => toggleServiceSelection(pkg?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-executive ${
                  selectedServices?.includes(pkg?.id)
                    ? 'bg-primary text-white border-primary' :'bg-white text-text-secondary border-border hover:border-primary hover:text-primary'
                }`}
              >
                <Icon 
                  name={selectedServices?.includes(pkg?.id) ? "CheckSquare" : "Square"} 
                  size={16} 
                />
                <span className="font-medium">{pkg?.name}</span>
              </button>
            ))}
          </div>
          
          <p className="text-sm text-text-secondary">
            Select up to 3 packages to compare • {selectedServices?.length}/3 selected
          </p>
        </div>

        {selectedPackages?.length > 0 && (
          <div className="overflow-x-auto">
            <div className="min-w-full">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {selectedPackages?.map((pkg) => (
                  <div
                    key={pkg?.id}
                    className={`relative bg-white rounded-xl border-2 transition-executive ${
                      pkg?.popular 
                        ? 'border-primary executive-shadow-lg scale-105' 
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {pkg?.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                          Most Popular
                        </span>
                      </div>
                    )}

                    {/* Header */}
                    <div className="p-6 text-center border-b border-border">
                      <h3 className="text-2xl font-bold text-text-primary mb-1">{pkg?.name}</h3>
                      <p className="text-text-secondary text-sm mb-4">{pkg?.subtitle}</p>
                      
                      <div className="mb-4">
                        <span className="text-4xl font-bold text-text-primary">{pkg?.price}</span>
                        <span className="text-text-secondary">{pkg?.period}</span>
                      </div>
                      
                      <p className="text-text-secondary text-sm mb-4">{pkg?.description}</p>
                      
                      <div className="flex flex-wrap justify-center gap-2">
                        {pkg?.highlights?.map((highlight, index) => (
                          <span
                            key={index}
                            className="bg-surface text-text-secondary px-2 py-1 rounded-md text-xs"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="p-6">
                      <div className="space-y-4">
                        {pkg?.features?.map((feature, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="flex-shrink-0 mt-0.5">
                              {feature?.included ? (
                                <Icon name="Check" size={16} color="var(--color-success)" />
                              ) : (
                                <Icon name="X" size={16} color="var(--color-text-secondary)" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className={`font-medium text-sm ${
                                feature?.included ? 'text-text-primary' : 'text-text-secondary'
                              }`}>
                                {feature?.name}
                              </div>
                              <div className="text-xs text-text-secondary mt-1">
                                {feature?.details}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="p-6 border-t border-border">
                      <Button
                        variant={pkg?.popular ? "default" : "outline"}
                        size="default"
                        fullWidth
                        iconName="ArrowRight"
                        iconPosition="right"
                      >
                        {pkg?.popular ? 'Get Started' : 'Choose Plan'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedPackages?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="GitCompare" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              Select Packages to Compare
            </h3>
            <p className="text-text-secondary">
              Choose up to 3 service packages above to see a detailed comparison
            </p>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="bg-surface rounded-xl p-8">
            <h3 className="text-xl font-semibold text-text-primary mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              Every business is unique. If none of our standard packages fit your specific needs, 
              we can create a custom solution tailored to your requirements.
            </p>
            <Button
              variant="outline"
              size="lg"
              iconName="MessageSquare"
              iconPosition="left"
            >
              Discuss Custom Package
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceComparison;