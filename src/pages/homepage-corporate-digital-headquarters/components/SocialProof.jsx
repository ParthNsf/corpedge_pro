import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SocialProof = () => {
  const testimonials = [
    {
      id: 1,
      content: `CorpEdge Pro transformed our entire digital infrastructure. Their strategic approach and technical expertise delivered results beyond our expectations. We've seen a 340% ROI increase within the first year.`,
      author: {
        name: 'Jennifer Martinez',role: 'CEO',company: 'TechFlow Solutions',avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face'
      },
      metrics: {
        roi: '340%',efficiency: '+65%',timeframe: '12 months'
      },
      featured: true
    },
    {
      id: 2,
      content: `The team's expertise in business consulting helped us streamline operations and achieve remarkable efficiency gains. Their data-driven approach made all the difference.`,
      author: {
        name: 'Robert Chen',
        role: 'COO',
        company: 'Global Dynamics',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face'
      },
      metrics: {
        roi: '180%',
        efficiency: '+45%',
        timeframe: '8 months'
      }
    },
    {
      id: 3,
      content: `Outstanding cybersecurity implementation. We've maintained 99.9% uptime with zero security incidents since partnering with CorpEdge Pro. Truly exceptional service.`,
      author: {
        name: 'Dr. Sarah Kim',role: 'CTO',company: 'HealthTech Innovations',avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face'
      },
      metrics: {
        roi: '250%',efficiency: '+30%',timeframe: '6 months'
      }
    }
  ];

  const mediaFeatures = [
    {
      id: 1,
      publication: 'TechCrunch',
      title: 'Rising Stars in Digital Transformation',
      date: '2024-07-15',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=40&fit=crop&crop=center',
      excerpt: 'CorpEdge Pro recognized as a leading innovator in business transformation solutions.'
    },
    {
      id: 2,
      publication: 'Forbes',
      title: 'Companies to Watch in 2024',
      date: '2024-06-28',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=40&fit=crop&crop=center',
      excerpt: 'Featured for exceptional client results and innovative approach to digital solutions.'
    },
    {
      id: 3,
      publication: 'Business Insider',
      title: 'The Future of Corporate Consulting',
      date: '2024-06-10',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=40&fit=crop&crop=center',
      excerpt: 'Highlighting our unique blend of corporate reliability and startup agility.'
    }
  ];

  const certifications = [
    {
      name: 'ISO 27001:2013',
      description: 'Information Security Management',
      icon: 'Shield',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      name: 'SOC 2 Type II',
      description: 'Security & Availability',
      icon: 'Lock',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      name: 'GDPR Compliant',
      description: 'Data Protection Standards',
      icon: 'CheckCircle',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      name: 'AWS Partner',
      description: 'Advanced Consulting Partner',
      icon: 'Cloud',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Star" size={16} />
            <span>Social Proof</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by Leaders, Recognized by Industry
          </h2>
          
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Don't just take our word for it. See what our clients and industry experts 
            are saying about our transformative solutions and exceptional service.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="mb-16">
          <div className="bg-card rounded-2xl border border-border p-8 lg:p-12 hover-lift transition-executive animate-fade-in">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Quote */}
              <div className="lg:col-span-2">
                <div className="flex items-start space-x-4 mb-6">
                  <Icon name="Quote" size={32} className="text-primary mt-2" />
                  <blockquote className="text-xl lg:text-2xl text-foreground leading-relaxed">
                    {testimonials?.[0]?.content}
                  </blockquote>
                </div>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <Image
                    src={testimonials?.[0]?.author?.avatar}
                    alt={testimonials?.[0]?.author?.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-foreground text-lg">
                      {testimonials?.[0]?.author?.name}
                    </div>
                    <div className="text-text-secondary">
                      {testimonials?.[0]?.author?.role}, {testimonials?.[0]?.author?.company}
                    </div>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-6">
                <div className="text-center p-6 bg-surface rounded-xl">
                  <div className="text-3xl font-bold text-success mb-2">
                    {testimonials?.[0]?.metrics?.roi}
                  </div>
                  <div className="text-sm text-text-secondary">ROI Increase</div>
                </div>
                
                <div className="text-center p-6 bg-surface rounded-xl">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {testimonials?.[0]?.metrics?.efficiency}
                  </div>
                  <div className="text-sm text-text-secondary">Efficiency Gain</div>
                </div>
                
                <div className="text-center p-6 bg-surface rounded-xl">
                  <div className="text-lg font-bold text-accent mb-2">
                    {testimonials?.[0]?.metrics?.timeframe}
                  </div>
                  <div className="text-sm text-text-secondary">Time to Results</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials?.slice(1)?.map((testimonial, index) => (
            <div
              key={testimonial?.id}
              className="bg-card rounded-2xl border border-border p-6 hover-lift transition-executive animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start space-x-3 mb-4">
                <Icon name="Quote" size={20} className="text-primary mt-1" />
                <blockquote className="text-text-secondary leading-relaxed">
                  {testimonial?.content}
                </blockquote>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Image
                    src={testimonial?.author?.avatar}
                    alt={testimonial?.author?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-foreground">
                      {testimonial?.author?.name}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {testimonial?.author?.role}, {testimonial?.author?.company}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-success">
                    {testimonial?.metrics?.roi}
                  </div>
                  <div className="text-xs text-text-secondary">ROI</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Media Features & Certifications */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Media Features */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center space-x-3">
              <Icon name="Newspaper" size={24} className="text-primary" />
              <span>In the News</span>
            </h3>

            <div className="space-y-4">
              {mediaFeatures?.map((feature, index) => (
                <div
                  key={feature?.id}
                  className="bg-card rounded-xl border border-border p-4 hover-lift transition-executive"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-10 bg-surface rounded-lg flex items-center justify-center overflow-hidden">
                      <Image
                        src={feature?.logo}
                        alt={feature?.publication}
                        className="w-full h-full object-contain filter grayscale"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-medium text-foreground">{feature?.publication}</span>
                        <span className="text-text-secondary">•</span>
                        <span className="text-sm text-text-secondary">{feature?.date}</span>
                      </div>
                      
                      <h4 className="font-semibold text-foreground mb-2">{feature?.title}</h4>
                      <p className="text-sm text-text-secondary">{feature?.excerpt}</p>
                    </div>
                    
                    <Icon name="ExternalLink" size={16} className="text-text-secondary" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center space-x-3">
              <Icon name="Award" size={24} className="text-warning" />
              <span>Certifications & Compliance</span>
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {certifications?.map((cert, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl border border-border p-4 hover-lift transition-executive"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${cert?.bgColor} rounded-lg flex items-center justify-center`}>
                      <Icon name={cert?.icon} size={20} className={cert?.color} />
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{cert?.name}</h4>
                      <p className="text-sm text-text-secondary">{cert?.description}</p>
                    </div>
                    
                    <Icon name="CheckCircle" size={20} className="text-success" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/20">
              <div className="flex items-center space-x-3">
                <Icon name="Shield" size={20} className="text-primary" />
                <div>
                  <div className="font-medium text-foreground">Enterprise-Grade Security</div>
                  <div className="text-sm text-text-secondary">
                    Your data and business operations are protected by industry-leading security standards.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="bg-card rounded-2xl border border-border p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              Experience the same transformative results that our clients rave about. 
              Let's discuss how we can help your business achieve its full potential.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="bg-success hover:bg-success/90 text-success-foreground"
                asChild
              >
                <Link to="/contact-multi-channel-engagement-system">
                  Schedule Free Consultation
                </Link>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                iconName="FileText"
                iconPosition="left"
                asChild
              >
                <Link to="/case-studies-success-stories-results">
                  View All Case Studies
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;