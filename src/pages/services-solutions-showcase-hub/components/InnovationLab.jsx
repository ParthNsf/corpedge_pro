import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InnovationLab = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Innovations', icon: 'Sparkles' },
    { id: 'ai', name: 'AI & Machine Learning', icon: 'Brain' },
    { id: 'automation', name: 'Process Automation', icon: 'Zap' },
    { id: 'analytics', name: 'Advanced Analytics', icon: 'BarChart3' },
    { id: 'integration', name: 'System Integration', icon: 'GitBranch' }
  ];

  const innovations = [
    {
      id: 1,
      category: 'ai',
      title: 'Intelligent Document Processing',
      description: 'AI-powered system that automatically extracts, categorizes, and processes business documents with 99.2% accuracy.',
      status: 'beta',
      impact: 'Reduces document processing time by 85%',
      timeline: 'Available Q2 2025',
      features: [
        'OCR with natural language understanding',
        'Automated data extraction and validation',
        'Smart categorization and routing',
        'Integration with existing workflows'
      ],
      metrics: {
        accuracy: '99.2%',
        timeReduction: '85%',
        costSaving: '$50K/year'
      },
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      category: 'automation',
      title: 'Smart Workflow Orchestration',
      description: 'Next-generation workflow automation that adapts to changing business conditions and optimizes processes in real-time.',
      status: 'preview',
      impact: 'Improves operational efficiency by 60%',
      timeline: 'Limited preview available',
      features: [
        'Dynamic workflow adaptation',
        'Real-time process optimization',
        'Predictive bottleneck detection',
        'Cross-platform integration'
      ],
      metrics: {
        efficiency: '60%',
        errorReduction: '75%',
        setupTime: '2 hours'
      },
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      category: 'analytics',
      title: 'Predictive Business Intelligence',
      description: 'Advanced analytics platform that forecasts business trends and provides actionable insights using machine learning.',
      status: 'development',
      impact: 'Increases forecast accuracy by 40%',
      timeline: 'Development phase - Q3 2025',
      features: [
        'Predictive trend analysis',
        'Automated insight generation',
        'Custom dashboard creation',
        'Real-time data visualization'
      ],
      metrics: {
        accuracy: '40%',
        insights: '500+',
        dataPoints: '1M+'
      },
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
    },
    {
      id: 4,
      category: 'integration',
      title: 'Universal API Gateway',
      description: 'Seamless integration platform that connects any business system with intelligent data mapping and transformation.',
      status: 'beta',
      impact: 'Reduces integration time by 70%',
      timeline: 'Beta testing in progress',
      features: [
        'No-code integration builder',
        'Intelligent data mapping',
        'Real-time synchronization',
        'Enterprise security standards'
      ],
      metrics: {
        integrations: '200+',
        setupTime: '30 min',
        uptime: '99.9%'
      },
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop'
    },
    {
      id: 5,
      category: 'ai',
      title: 'Conversational Business Assistant',
      description: 'AI-powered virtual assistant that handles customer inquiries, schedules meetings, and manages routine business tasks.',
      status: 'preview',
      impact: 'Handles 80% of routine inquiries automatically',
      timeline: 'Preview access available',
      features: [
        'Natural language processing',
        'Multi-channel communication',
        'Learning from interactions',
        'Seamless human handoff'
      ],
      metrics: {
        automation: '80%',
        satisfaction: '94%',
        responseTime: '< 2 sec'
      },
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=250&fit=crop'
    },
    {
      id: 6,
      category: 'automation',
      title: 'Intelligent Resource Allocation',
      description: 'Smart system that automatically allocates resources based on project demands, team capacity, and business priorities.',
      status: 'development',
      impact: 'Optimizes resource utilization by 45%',
      timeline: 'Research and development',
      features: [
        'Dynamic resource matching',
        'Capacity planning automation',
        'Priority-based allocation',
        'Performance optimization'
      ],
      metrics: {
        utilization: '45%',
        efficiency: '35%',
        conflicts: '-90%'
      },
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
    }
  ];

  const filteredInnovations = selectedCategory === 'all' 
    ? innovations 
    : innovations?.filter(innovation => innovation?.category === selectedCategory);

  const getStatusColor = (status) => {
    switch (status) {
      case 'beta':
        return 'bg-success/10 text-success border-success/20';
      case 'preview':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'development':
        return 'bg-accent/10 text-accent border-accent/20';
      default:
        return 'bg-surface text-text-secondary border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'beta':
        return 'TestTube';
      case 'preview':
        return 'Eye';
      case 'development':
        return 'Wrench';
      default:
        return 'Clock';
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-surface to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
            <Icon name="Beaker" size={16} />
            <span className="text-sm font-medium">Innovation Lab</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            The Future of Business Solutions
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Explore cutting-edge innovations and beta features that will shape the next generation of business operations
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setSelectedCategory(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-executive ${
                selectedCategory === category?.id
                  ? 'bg-primary text-white border-primary' :'bg-white text-text-secondary border-border hover:border-primary hover:text-primary'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span className="font-medium">{category?.name}</span>
            </button>
          ))}
        </div>

        {/* Innovation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredInnovations?.map((innovation) => (
            <div
              key={innovation?.id}
              className="bg-white rounded-xl border border-border hover:executive-shadow-lg transition-executive group overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={innovation?.image}
                  alt={innovation?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(innovation?.status)}`}>
                    <Icon name={getStatusIcon(innovation?.status)} size={12} />
                    <span className="capitalize">{innovation?.status}</span>
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                  {innovation?.title}
                </h3>
                
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                  {innovation?.description}
                </p>

                {/* Impact */}
                <div className="bg-surface rounded-lg p-3 mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                    <span className="font-medium text-text-primary text-sm">Impact</span>
                  </div>
                  <p className="text-success text-sm font-medium">{innovation?.impact}</p>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {Object.entries(innovation?.metrics)?.map(([key, value], index) => (
                    <div key={index} className="text-center">
                      <div className="text-lg font-bold text-primary">{value}</div>
                      <div className="text-xs text-text-secondary capitalize">
                        {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Timeline */}
                <div className="flex items-center space-x-2 mb-4">
                  <Icon name="Calendar" size={14} color="var(--color-text-secondary)" />
                  <span className="text-sm text-text-secondary">{innovation?.timeline}</span>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-medium text-text-primary text-sm mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {innovation?.features?.slice(0, 3)?.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2 text-xs text-text-secondary">
                        <Icon name="Check" size={12} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Info"
                    iconPosition="left"
                    fullWidth
                  >
                    Learn More
                  </Button>
                  {innovation?.status === 'beta' || innovation?.status === 'preview' ? (
                    <Button
                      variant="default"
                      size="sm"
                      iconName="Rocket"
                      iconPosition="left"
                      fullWidth
                    >
                      Try Beta
                    </Button>
                  ) : (
                    <Button
                      variant="secondary"
                      size="sm"
                      iconName="Bell"
                      iconPosition="left"
                      fullWidth
                    >
                      Notify Me
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Beta Program CTA */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <Icon name="Rocket" size={48} color="white" className="mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Join Our Innovation Beta Program</h3>
            <p className="text-white/90 mb-6 leading-relaxed">
              Get early access to cutting-edge features, provide feedback that shapes the future, 
              and gain a competitive advantage with next-generation business solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="UserPlus"
                iconPosition="left"
                className="bg-white text-primary hover:bg-white/90"
              >
                Apply for Beta Access
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Schedule Innovation Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationLab;