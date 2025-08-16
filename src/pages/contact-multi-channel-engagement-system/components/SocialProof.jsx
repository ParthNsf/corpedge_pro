import React from 'react';
import Icon from '../../../components/AppIcon';

const SocialProof = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "CTO",
      company: "TechFlow Solutions",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `The consultation process was incredibly thorough and insightful. Within the first 30 minutes, they identified optimization opportunities we hadn't considered. Their response time is exceptional - they got back to us within an hour of our initial inquiry.`,
      responseTime: "1 hour",
      projectValue: "$150K"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "CEO",
      company: "Growth Dynamics Inc",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `What impressed me most was their multi-channel approach. We could reach them via phone, email, or their chat system, and every interaction was consistent and professional. They made the entire consultation process seamless.`,
      responseTime: "45 minutes",
      projectValue: "$280K"
    },
    {
      id: 3,
      name: "Jennifer Park",
      title: "Operations Director",
      company: "Retail Innovations",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `Their consultation booking system is fantastic. We scheduled a video call within 24 hours, and they came prepared with preliminary research about our industry. The follow-up was immediate and actionable.`,
      responseTime: "2 hours",
      projectValue: "$95K"
    }
  ];

  const responseStats = [
    {
      metric: "< 2 Hours",
      description: "Average Response Time",
      icon: "Clock",
      color: "text-success"
    },
    {
      metric: "98%",
      description: "Client Satisfaction",
      icon: "Star",
      color: "text-warning"
    },
    {
      metric: "24/7",
      description: "Support Availability",
      icon: "Shield",
      color: "text-primary"
    },
    {
      metric: "500+",
      description: "Successful Consultations",
      icon: "Users",
      color: "text-accent"
    }
  ];

  const communicationChannels = [
    {
      channel: "Phone Support",
      satisfaction: 99,
      avgResponse: "Immediate",
      icon: "Phone",
      color: "bg-success"
    },
    {
      channel: "Email Support",
      satisfaction: 97,
      avgResponse: "< 2 hours",
      icon: "Mail",
      color: "bg-primary"
    },
    {
      channel: "Live Chat",
      satisfaction: 96,
      avgResponse: "< 1 minute",
      icon: "MessageCircle",
      color: "bg-accent"
    },
    {
      channel: "Video Consultation",
      satisfaction: 100,
      avgResponse: "Same day",
      icon: "Video",
      color: "bg-warning"
    }
  ];

  const certifications = [
    {
      name: "ISO 27001 Certified",
      description: "Information Security Management",
      icon: "Shield"
    },
    {
      name: "SOC 2 Type II",
      description: "Security & Availability",
      icon: "Lock"
    },
    {
      name: "GDPR Compliant",
      description: "Data Protection Standards",
      icon: "FileText"
    },
    {
      name: "24/7 SLA Guarantee",
      description: "Service Level Agreement",
      icon: "Clock"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Response Time Stats */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted Communication Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Our clients consistently rate our communication and response times as exceptional. Here's what you can expect when you reach out.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {responseStats?.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon name={stat?.icon} size={28} className={stat?.color} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat?.metric}</div>
                <div className="text-muted-foreground">{stat?.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Testimonials */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              What Our Clients Say About Our Communication
            </h3>
            <p className="text-muted-foreground">
              Real feedback from business leaders who've experienced our consultation process
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial) => (
              <div key={testimonial?.id} className="bg-card rounded-2xl p-6 border border-border hover:executive-shadow-lg transition-all duration-300">
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial?.rating)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial?.text}"
                </p>

                {/* Client Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial?.avatar}
                      alt={testimonial?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-foreground">{testimonial?.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial?.title}, {testimonial?.company}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Response Stats */}
                <div className="mt-4 pt-4 border-t border-border flex justify-between text-sm">
                  <div>
                    <span className="text-muted-foreground">Response: </span>
                    <span className="font-medium text-success">{testimonial?.responseTime}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Project: </span>
                    <span className="font-medium text-foreground">{testimonial?.projectValue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Communication Channel Performance */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Multi-Channel Performance Metrics
            </h3>
            <p className="text-muted-foreground">
              Consistent excellence across all communication channels
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {communicationChannels?.map((channel, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border text-center">
                <div className={`w-12 h-12 ${channel?.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <Icon name={channel?.icon} size={24} color="white" />
                </div>
                
                <h4 className="font-semibold text-foreground mb-2">{channel?.channel}</h4>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Satisfaction:</span>
                    <span className="font-medium text-success">{channel?.satisfaction}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Response:</span>
                    <span className="font-medium text-foreground">{channel?.avgResponse}</span>
                  </div>
                </div>

                {/* Satisfaction Bar */}
                <div className="mt-4">
                  <div className="w-full bg-surface rounded-full h-2">
                    <div 
                      className="bg-success h-2 rounded-full transition-all duration-300"
                      style={{ width: `${channel?.satisfaction}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust & Security */}
        <div className="bg-surface rounded-2xl p-8 border border-border">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Security & Compliance Guarantees
            </h3>
            <p className="text-muted-foreground">
              Your information is protected by industry-leading security standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name={cert?.icon} size={24} className="text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-1">{cert?.name}</h4>
                <p className="text-sm text-muted-foreground">{cert?.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              All communications are encrypted and confidential. We never share your information with third parties.
              <br />
              <span className="font-medium text-foreground">100% Privacy Guaranteed</span> • 
              <span className="font-medium text-foreground"> GDPR Compliant</span> • 
              <span className="font-medium text-foreground"> SOC 2 Certified</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;