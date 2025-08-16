import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ImpactDashboard = () => {
  const [animatedMetrics, setAnimatedMetrics] = useState({
    projects: 0,
    satisfaction: 0,
    recognition: 0,
    savings: 0
  });

  const targetMetrics = {
    projects: 1247,
    satisfaction: 98.5,
    recognition: 15,
    savings: 24.7
  };

  const recentAchievements = [
    {
      id: 1,
      title: 'Industry Excellence Award 2024',
      description: 'Recognized for outstanding digital transformation solutions',
      icon: 'Award',
      color: 'text-warning',
      date: '2024-08-10',
      category: 'Recognition'
    },
    {
      id: 2,
      title: 'Client Milestone: 500+ Projects',
      description: 'Successfully completed our 500th client project',
      icon: 'Target',
      color: 'text-success',
      date: '2024-08-05',
      category: 'Milestone'
    },
    {
      id: 3,
      title: 'New Partnership: CloudTech Alliance',
      description: 'Strategic partnership to enhance cloud service offerings',
      icon: 'Handshake',
      color: 'text-primary',
      date: '2024-07-28',
      category: 'Partnership'
    },
    {
      id: 4,
      title: 'Team Expansion: 50+ New Experts',
      description: 'Growing our team to serve clients better',
      icon: 'Users',
      color: 'text-accent',
      date: '2024-07-15',
      category: 'Growth'
    }
  ];

  const liveMetrics = [
    {
      label: 'Active Projects',
      value: '47',
      change: '+12%',
      trend: 'up',
      icon: 'Activity'
    },
    {
      label: 'Client Satisfaction',
      value: '98.5%',
      change: '+2.1%',
      trend: 'up',
      icon: 'Heart'
    },
    {
      label: 'Response Time',
      value: '< 2hrs',
      change: '-15%',
      trend: 'up',
      icon: 'Clock'
    },
    {
      label: 'Team Utilization',
      value: '94%',
      change: '+5%',
      trend: 'up',
      icon: 'TrendingUp'
    }
  ];

  useEffect(() => {
    const animateMetrics = () => {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setAnimatedMetrics({
          projects: Math.floor(targetMetrics?.projects * progress),
          satisfaction: Math.floor(targetMetrics?.satisfaction * progress * 10) / 10,
          recognition: Math.floor(targetMetrics?.recognition * progress),
          savings: Math.floor(targetMetrics?.savings * progress * 10) / 10
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          setAnimatedMetrics(targetMetrics);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    };

    const timer = setTimeout(animateMetrics, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live Impact Dashboard</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Real-Time Company Impact
          </h2>
          
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Track our continuous growth and the measurable impact we're creating 
            for businesses worldwide through innovative solutions.
          </p>
        </div>

        {/* Main Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Projects Completed */}
          <div className="bg-card rounded-2xl p-6 border border-border hover-lift transition-executive animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon name="CheckCircle" size={24} className="text-primary" />
              </div>
              <div className="text-xs text-success font-medium bg-success/10 px-2 py-1 rounded-full">
                +23% this quarter
              </div>
            </div>
            
            <div className="text-3xl font-bold text-foreground mb-2">
              {animatedMetrics?.projects?.toLocaleString()}
            </div>
            
            <div className="text-sm text-text-secondary mb-3">
              Projects Completed
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full transition-all duration-1000" style={{ width: '87%' }}></div>
            </div>
          </div>

          {/* Client Satisfaction */}
          <div className="bg-card rounded-2xl p-6 border border-border hover-lift transition-executive animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                <Icon name="Heart" size={24} className="text-success" />
              </div>
              <div className="text-xs text-success font-medium bg-success/10 px-2 py-1 rounded-full">
                +2.1% vs last year
              </div>
            </div>
            
            <div className="text-3xl font-bold text-foreground mb-2">
              {animatedMetrics?.satisfaction}%
            </div>
            
            <div className="text-sm text-text-secondary mb-3">
              Client Satisfaction
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-success h-2 rounded-full transition-all duration-1000" style={{ width: '98.5%' }}></div>
            </div>
          </div>

          {/* Industry Recognition */}
          <div className="bg-card rounded-2xl p-6 border border-border hover-lift transition-executive animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
                <Icon name="Award" size={24} className="text-warning" />
              </div>
              <div className="text-xs text-success font-medium bg-success/10 px-2 py-1 rounded-full">
                +3 this year
              </div>
            </div>
            
            <div className="text-3xl font-bold text-foreground mb-2">
              {animatedMetrics?.recognition}
            </div>
            
            <div className="text-sm text-text-secondary mb-3">
              Industry Awards
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-warning h-2 rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
            </div>
          </div>

          {/* Cost Savings Generated */}
          <div className="bg-card rounded-2xl p-6 border border-border hover-lift transition-executive animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                <Icon name="DollarSign" size={24} className="text-accent" />
              </div>
              <div className="text-xs text-success font-medium bg-success/10 px-2 py-1 rounded-full">
                +18% growth
              </div>
            </div>
            
            <div className="text-3xl font-bold text-foreground mb-2">
              ${animatedMetrics?.savings}M
            </div>
            
            <div className="text-sm text-text-secondary mb-3">
              Client Savings Generated
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-accent h-2 rounded-full transition-all duration-1000" style={{ width: '92%' }}></div>
            </div>
          </div>
        </div>

        {/* Live Metrics & Recent Achievements */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Live Metrics */}
          <div className="bg-card rounded-2xl p-6 border border-border animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">Live Metrics</h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-xs text-success font-medium">Real-time</span>
              </div>
            </div>

            <div className="space-y-4">
              {liveMetrics?.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-surface rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={metric?.icon} size={16} className="text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{metric?.label}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-foreground">{metric?.value}</span>
                    <div className={`flex items-center space-x-1 text-xs font-medium ${
                      metric?.trend === 'up' ? 'text-success' : 'text-error'
                    }`}>
                      <Icon name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={12} />
                      <span>{metric?.change}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="bg-card rounded-2xl p-6 border border-border animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">Recent Achievements</h3>
              <Icon name="Calendar" size={20} className="text-text-secondary" />
            </div>

            <div className="space-y-4">
              {recentAchievements?.map((achievement, index) => (
                <div key={achievement?.id} className="flex space-x-4 p-3 bg-surface rounded-lg hover:bg-muted/50 transition-executive">
                  <div className={`w-10 h-10 bg-${achievement?.color?.split('-')?.[1]}/10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon name={achievement?.icon} size={18} className={achievement?.color} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-sm font-medium text-foreground truncate">{achievement?.title}</h4>
                      <span className="text-xs text-text-secondary ml-2">{achievement?.date}</span>
                    </div>
                    
                    <p className="text-xs text-text-secondary mb-2">{achievement?.description}</p>
                    
                    <div className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {achievement?.category}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactDashboard;