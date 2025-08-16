import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ImpactMetrics = () => {
  const [animatedValues, setAnimatedValues] = useState({});
  const [isVisible, setIsVisible] = useState(false);

  const metrics = [
    {
      id: 'clients',
      value: 1000,
      suffix: '+',
      label: 'Clients Transformed',
      description: 'Businesses successfully digitally transformed',
      icon: 'Building2',
      color: 'from-blue-500 to-purple-600',
      trend: '+25% YoY'
    },
    {
      id: 'retention',
      value: 98,
      suffix: '%',
      label: 'Client Retention Rate',
      description: 'Clients who continue partnerships year over year',
      icon: 'Heart',
      color: 'from-green-500 to-blue-600',
      trend: '+3% vs industry avg'
    },
    {
      id: 'satisfaction',
      value: 4.9,
      suffix: '/5',
      label: 'Client Satisfaction',
      description: 'Average rating from client feedback surveys',
      icon: 'Star',
      color: 'from-yellow-500 to-orange-600',
      trend: 'Consistently high'
    },
    {
      id: 'projects',
      value: 2500,
      suffix: '+',
      label: 'Projects Completed',
      description: 'Successful project deliveries across all services',
      icon: 'CheckCircle',
      color: 'from-emerald-500 to-teal-600',
      trend: '+40% YoY'
    },
    {
      id: 'team',
      value: 100,
      suffix: '+',
      label: 'Team Members',
      description: 'Talented professionals across multiple disciplines',
      icon: 'Users',
      color: 'from-purple-500 to-pink-600',
      trend: '+30% growth'
    },
    {
      id: 'revenue',
      value: 250,
      suffix: 'M+',
      label: 'Client Revenue Impact',
      description: 'Additional revenue generated for clients through our solutions',
      icon: 'TrendingUp',
      color: 'from-indigo-500 to-purple-600',
      trend: 'Measurable ROI'
    }
  ];

  const achievements = [
    {
      id: 1,
      title: "Industry Recognition",
      items: [
        "Best Digital Transformation Partner 2023",
        "Top Workplace Culture Award",
        "Innovation Excellence Recognition",
        "Client Choice Award - 3 Years Running"
      ],
      icon: "Award"
    },
    {
      id: 2,
      title: "Community Impact",
      items: [
        "50+ Pro Bono Projects for Nonprofits",
        "1000+ Hours of Volunteer Tech Support",
        "25 Scholarships for Underrepresented Students",
        "Carbon Neutral Operations Since 2022"
      ],
      icon: "Globe"
    },
    {
      id: 3,
      title: "Employee Excellence",
      items: [
        "95% Employee Satisfaction Rate",
        "Average Tenure: 3.5 Years",
        "100% Health Insurance Coverage",
        "$300K Annual Learning & Development Investment"
      ],
      icon: "Users"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('impact-metrics');
    if (element) {
      observer?.observe(element);
    }

    return () => {
      if (element) {
        observer?.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      metrics?.forEach((metric) => {
        let start = 0;
        const end = metric?.value;
        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            start = end;
            clearInterval(timer);
          }
          setAnimatedValues(prev => ({
            ...prev,
            [metric?.id]: metric?.id === 'satisfaction' ? start?.toFixed(1) : Math.floor(start)
          }));
        }, 16);
      });
    }
  }, [isVisible]);

  return (
    <div id="impact-metrics" className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Our Impact</h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Numbers tell a story of consistent excellence, meaningful relationships, and measurable results. 
            Here's how we're making a difference for our clients and community.
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {metrics?.map((metric) => (
            <div key={metric?.id} className="bg-white rounded-2xl p-8 executive-shadow hover-lift">
              <div className="flex items-start justify-between mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${metric?.color} flex items-center justify-center`}>
                  <Icon name={metric?.icon} size={24} color="white" />
                </div>
                <div className="text-right">
                  <div className="text-3xl lg:text-4xl font-bold text-primary">
                    {animatedValues?.[metric?.id] || 0}{metric?.suffix}
                  </div>
                  <div className="text-sm text-success font-medium mt-1">{metric?.trend}</div>
                </div>
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">{metric?.label}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{metric?.description}</p>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {achievements?.map((achievement) => (
            <div key={achievement?.id} className="bg-surface rounded-2xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <Icon name={achievement?.icon} size={20} color="white" />
                </div>
                <h3 className="text-xl font-bold text-primary">{achievement?.title}</h3>
              </div>
              <div className="space-y-4">
                {achievement?.items?.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Icon name="CheckCircle" size={16} className="text-success flex-shrink-0 mt-0.5" />
                    <span className="text-text-secondary text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Ready to Be Part of Our Success Story?
          </h3>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Join the growing list of businesses that have transformed their operations and achieved 
            measurable results with CorpEdge Pro as their trusted partner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center space-x-2 bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-executive">
              <Icon name="Calendar" size={18} />
              <span>Schedule Consultation</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-executive">
              <Icon name="FileText" size={18} />
              <span>View Case Studies</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactMetrics;