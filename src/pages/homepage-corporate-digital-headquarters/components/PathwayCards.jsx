import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PathwayCards = () => {
  const pathways = [
    {
      id: 'solutions',
      title: 'Explore Solutions',
      description: 'Discover comprehensive services designed to accelerate your business growth and operational excellence.',
      icon: 'Briefcase',
      color: 'from-primary to-secondary',
      textColor: 'text-primary',
      bgColor: 'bg-primary/5',
      borderColor: 'border-primary/20',
      route: '/services-solutions-showcase-hub',
      cta: 'View All Services',
      features: ['Custom Solutions', 'ROI Calculator', 'Free Consultation'],
      audience: 'prospects'
    },
    {
      id: 'results',
      title: 'View Results',
      description: 'Explore detailed case studies showcasing measurable outcomes and transformation stories from our clients.',
      icon: 'TrendingUp',
      color: 'from-success to-accent',
      textColor: 'text-success',
      bgColor: 'bg-success/5',
      borderColor: 'border-success/20',
      route: '/case-studies-success-stories-results',
      cta: 'See Case Studies',
      features: ['Proven Results', 'Client Testimonials', 'ROI Metrics'],
      audience: 'decision-makers'
    },
    {
      id: 'careers',
      title: 'Join Our Team',
      description: 'Build your career with a company that values innovation, growth, and professional excellence.',
      icon: 'Users',
      color: 'from-warning to-error',
      textColor: 'text-warning',
      bgColor: 'bg-warning/5',
      borderColor: 'border-warning/20',
      route: '/about-company-universe-story',
      cta: 'Explore Careers',
      features: ['Growth Opportunities', 'Great Culture', 'Competitive Benefits'],
      audience: 'talent'
    },
    {
      id: 'partnership',
      title: 'Partner With Us',
      description: 'Collaborate with industry leaders and expand your reach through strategic partnerships.',
      icon: 'Handshake',
      color: 'from-accent to-primary',
      textColor: 'text-accent',
      bgColor: 'bg-accent/5',
      borderColor: 'border-accent/20',
      route: '/contact-multi-channel-engagement-system',
      cta: 'Start Partnership',
      features: ['Strategic Alliances', 'Mutual Growth', 'Shared Success'],
      audience: 'collaborators'
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Navigation" size={16} />
            <span>Choose Your Path</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Multiple Pathways to Success
          </h2>
          
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Whether you're exploring solutions, evaluating results, seeking opportunities, or looking to collaborate, 
            we've designed the perfect journey for your specific needs.
          </p>
        </div>

        {/* Pathway Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pathways?.map((pathway, index) => (
            <div
              key={pathway?.id}
              className={`group relative bg-card rounded-2xl p-6 border ${pathway?.borderColor} hover-lift transition-executive animate-fade-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pathway?.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-executive`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 ${pathway?.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-executive`}>
                  <Icon name={pathway?.icon} size={24} className={pathway?.textColor} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-executive">
                  {pathway?.title}
                </h3>

                {/* Description */}
                <p className="text-text-secondary mb-4 text-sm leading-relaxed">
                  {pathway?.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {pathway?.features?.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <Icon name="Check" size={14} className="text-success" />
                      <span className="text-xs text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button
                  variant="outline"
                  size="sm"
                  iconName="ArrowRight"
                  iconPosition="right"
                  iconSize={14}
                  fullWidth
                  asChild
                  className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary"
                >
                  <Link to={pathway?.route}>
                    {pathway?.cta}
                  </Link>
                </Button>

                {/* Audience Badge */}
                <div className="absolute top-4 right-4">
                  <div className={`w-3 h-3 ${pathway?.bgColor} rounded-full border-2 border-card`}></div>
                </div>
              </div>

              {/* Hover Effect Border */}
              <div className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-executive`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-text-secondary mb-4">
            Not sure which path is right for you?
          </p>
          <Button
            variant="ghost"
            iconName="MessageCircle"
            iconPosition="left"
            asChild
          >
            <Link to="/contact-multi-channel-engagement-system">
              Let's discuss your needs
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PathwayCards;