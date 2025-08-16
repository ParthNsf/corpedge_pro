import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactMethods = () => {
  const [activeMethod, setActiveMethod] = useState('consultation');

  const contactMethods = [
    {
      id: 'consultation',
      title: 'Schedule Consultation',
      description: 'Book a strategic session with our experts',
      icon: 'Calendar',
      color: 'bg-primary',
      features: [
        'Free 30-minute discovery call',
        'Custom strategy recommendations',
        'ROI projections and timeline',
        'Next steps planning'
      ],
      availability: 'Available Mon-Fri, 9 AM - 6 PM EST',
      responseTime: 'Same day confirmation'
    },
    {
      id: 'phone',
      title: 'Direct Phone Support',
      description: 'Speak directly with our team',
      icon: 'Phone',
      color: 'bg-success',
      features: [
        'Immediate expert assistance',
        'Technical support available',
        'Project status updates',
        'Emergency support line'
      ],
      availability: '24/7 support hotline',
      responseTime: 'Immediate connection'
    },
    {
      id: 'email',
      title: 'Email Communication',
      description: 'Detailed project discussions',
      icon: 'Mail',
      color: 'bg-accent',
      features: [
        'Comprehensive project briefs',
        'Document sharing capability',
        'Detailed proposals and quotes',
        'Follow-up documentation'
      ],
      availability: 'Monitored continuously',
      responseTime: 'Within 2 hours'
    },
    {
      id: 'chat',
      title: 'Live Chat Support',
      description: 'Quick answers to immediate questions',
      icon: 'MessageCircle',
      color: 'bg-warning',
      features: [
        'Instant response to queries',
        'Pre-qualification assistance',
        'Resource recommendations',
        'Meeting scheduling help'
      ],
      availability: 'Mon-Fri, 8 AM - 8 PM EST',
      responseTime: 'Under 60 seconds'
    }
  ];

  const officeLocations = [
    {
      city: 'New York',
      address: '123 Business Ave, Suite 500\nNew York, NY 10001',
      phone: '(555) 123-4567',
      email: 'ny@corpedgepro.com',
      hours: 'Mon-Fri: 9 AM - 6 PM EST',
      mapUrl: 'https://www.google.com/maps?q=40.7128,-74.0060&z=14&output=embed'
    },
    {
      city: 'San Francisco',
      address: '456 Innovation Blvd, Floor 12\nSan Francisco, CA 94105',
      phone: '(555) 987-6543',
      email: 'sf@corpedgepro.com',
      hours: 'Mon-Fri: 9 AM - 6 PM PST',
      mapUrl: 'https://www.google.com/maps?q=37.7749,-122.4194&z=14&output=embed'
    },
    {
      city: 'Chicago',
      address: '789 Corporate Plaza, Suite 300\nChicago, IL 60601',
      phone: '(555) 456-7890',
      email: 'chi@corpedgepro.com',
      hours: 'Mon-Fri: 9 AM - 6 PM CST',
      mapUrl: 'https://www.google.com/maps?q=41.8781,-87.6298&z=14&output=embed'
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Choose Your Communication Style
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We adapt to your preferred communication method to ensure the most productive and comfortable experience for your business needs.
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-20">
          {contactMethods?.map((method) => (
            <div
              key={method?.id}
              className={`bg-card rounded-xl p-6 border transition-all duration-300 cursor-pointer hover:executive-shadow-lg ${
                activeMethod === method?.id 
                  ? 'border-primary executive-shadow' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => setActiveMethod(method?.id)}
            >
              <div className={`w-12 h-12 ${method?.color} rounded-lg flex items-center justify-center mb-4`}>
                <Icon name={method?.icon} size={24} color="white" />
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">{method?.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{method?.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Icon name="Clock" size={14} className="mr-2" />
                  {method?.responseTime}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Icon name="Calendar" size={14} className="mr-2" />
                  {method?.availability}
                </div>
              </div>

              {activeMethod === method?.id && (
                <div className="border-t border-border pt-4 animate-fade-in">
                  <h4 className="font-medium text-foreground mb-2">What's Included:</h4>
                  <ul className="space-y-1">
                    {method?.features?.map((feature, index) => (
                      <li key={index} className="flex items-start text-sm text-muted-foreground">
                        <Icon name="Check" size={14} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Office Locations */}
        <div className="bg-card rounded-2xl p-8 border border-border">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Office Locations</h2>
            <p className="text-lg text-muted-foreground">
              Visit us in person or connect with your local team for region-specific expertise.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {officeLocations?.map((office, index) => (
              <div key={index} className="bg-surface rounded-xl p-6 border border-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-foreground">{office?.city}</h3>
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="MapPin" size={16} color="white" />
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <Icon name="MapPin" size={16} className="text-muted-foreground mt-1 flex-shrink-0" />
                    <div className="text-sm text-muted-foreground whitespace-pre-line">
                      {office?.address}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Icon name="Phone" size={16} className="text-muted-foreground flex-shrink-0" />
                    <a href={`tel:${office?.phone}`} className="text-sm text-primary hover:text-primary/80 transition-colors">
                      {office?.phone}
                    </a>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Icon name="Mail" size={16} className="text-muted-foreground flex-shrink-0" />
                    <a href={`mailto:${office?.email}`} className="text-sm text-primary hover:text-primary/80 transition-colors">
                      {office?.email}
                    </a>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Icon name="Clock" size={16} className="text-muted-foreground flex-shrink-0" />
                    <div className="text-sm text-muted-foreground">{office?.hours}</div>
                  </div>
                </div>

                {/* Map */}
                <div className="w-full h-48 bg-muted rounded-lg overflow-hidden mb-4">
                  <iframe
                    width="100%"
                    height="100%"
                    loading="lazy"
                    title={`${office?.city} Office Location`}
                    referrerPolicy="no-referrer-when-downgrade"
                    src={office?.mapUrl}
                    className="border-0"
                  />
                </div>

                <Button 
                  variant="outline" 
                  size="sm" 
                  fullWidth
                  iconName="Navigation"
                  iconPosition="left"
                >
                  Get Directions
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;