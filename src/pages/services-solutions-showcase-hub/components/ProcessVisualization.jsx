import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProcessVisualization = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedProcess, setSelectedProcess] = useState('consulting');

  const processTypes = [
    {
      id: 'consulting',
      name: 'Strategic Consulting',
      icon: 'Lightbulb',
      duration: '8-12 weeks',
      description: 'Comprehensive business strategy development and implementation planning'
    },
    {
      id: 'digital-transformation',
      name: 'Digital Transformation',
      icon: 'Zap',
      duration: '12-24 weeks',
      description: 'End-to-end digital transformation with technology implementation'
    },
    {
      id: 'process-optimization',
      name: 'Process Optimization',
      icon: 'Settings',
      duration: '6-16 weeks',
      description: 'Business process analysis, redesign, and optimization implementation'
    }
  ];

  const processSteps = {
    consulting: [
      {
        phase: 'Discovery & Assessment',
        duration: '2 weeks',
        icon: 'Search',
        description: 'Comprehensive analysis of current business state, challenges, and opportunities',
        activities: [
          'Stakeholder interviews and workshops',
          'Current state analysis and documentation',
          'Market and competitive research',
          'SWOT analysis and gap identification'
        ],
        deliverables: [
          'Current State Assessment Report',
          'Stakeholder Analysis',
          'Opportunity Matrix'
        ]
      },
      {
        phase: 'Strategy Development',
        duration: '3 weeks',
        icon: 'Target',
        description: 'Strategic planning and roadmap creation based on assessment findings',
        activities: [
          'Strategic framework development',
          'Goal setting and KPI definition',
          'Roadmap creation and prioritization',
          'Resource requirement planning'
        ],
        deliverables: [
          'Strategic Plan Document',
          'Implementation Roadmap',
          'Success Metrics Framework'
        ]
      },
      {
        phase: 'Implementation Planning',
        duration: '2 weeks',
        icon: 'Calendar',
        description: 'Detailed planning for strategy execution with timelines and resources',
        activities: [
          'Project planning and scheduling',
          'Resource allocation and budgeting',
          'Risk assessment and mitigation',
          'Change management planning'
        ],
        deliverables: [
          'Implementation Plan',
          'Resource Allocation Matrix',
          'Risk Management Plan'
        ]
      },
      {
        phase: 'Execution Support',
        duration: '3-5 weeks',
        icon: 'Play',
        description: 'Hands-on support during initial implementation phase',
        activities: [
          'Implementation oversight and guidance',
          'Team training and capability building',
          'Progress monitoring and reporting',
          'Issue resolution and course correction'
        ],
        deliverables: [
          'Progress Reports',
          'Training Materials',
          'Performance Dashboard'
        ]
      }
    ],
    'digital-transformation': [
      {
        phase: 'Digital Readiness Assessment',
        duration: '3 weeks',
        icon: 'Scan',
        description: 'Comprehensive evaluation of current digital capabilities and infrastructure',
        activities: [
          'Technology stack assessment',
          'Digital maturity evaluation',
          'Data architecture review',
          'Security and compliance audit'
        ],
        deliverables: [
          'Digital Readiness Report',
          'Technology Gap Analysis',
          'Security Assessment'
        ]
      },
      {
        phase: 'Digital Strategy & Architecture',
        duration: '4 weeks',
        icon: 'Layers',
        description: 'Design of target digital architecture and transformation strategy',
        activities: [
          'Target architecture design',
          'Technology selection and evaluation',
          'Integration planning',
          'Migration strategy development'
        ],
        deliverables: [
          'Digital Architecture Blueprint',
          'Technology Recommendations',
          'Migration Roadmap'
        ]
      },
      {
        phase: 'Implementation & Integration',
        duration: '8-12 weeks',
        icon: 'Wrench',
        description: 'Phased implementation of digital solutions with system integration',
        activities: [
          'System deployment and configuration',
          'Data migration and integration',
          'Custom development and testing',
          'User acceptance testing'
        ],
        deliverables: [
          'Deployed Systems',
          'Integration Documentation',
          'Test Results and Reports'
        ]
      },
      {
        phase: 'Training & Optimization',
        duration: '3-5 weeks',
        icon: 'GraduationCap',
        description: 'User training, system optimization, and ongoing support setup',
        activities: [
          'User training and documentation',
          'Performance optimization',
          'Support process establishment',
          'Continuous improvement planning'
        ],
        deliverables: [
          'Training Programs',
          'User Documentation',
          'Support Procedures'
        ]
      }
    ],
    'process-optimization': [
      {
        phase: 'Process Mapping & Analysis',
        duration: '2-3 weeks',
        icon: 'GitBranch',
        description: 'Detailed mapping and analysis of current business processes',
        activities: [
          'Current process documentation',
          'Workflow analysis and mapping',
          'Bottleneck identification',
          'Efficiency measurement'
        ],
        deliverables: [
          'Process Maps',
          'Efficiency Analysis Report',
          'Bottleneck Assessment'
        ]
      },
      {
        phase: 'Process Redesign',
        duration: '3-4 weeks',
        icon: 'Shuffle',
        description: 'Redesign of processes for optimal efficiency and effectiveness',
        activities: [
          'Process redesign and optimization',
          'Automation opportunity identification',
          'Quality control integration',
          'Performance metrics definition'
        ],
        deliverables: [
          'Optimized Process Designs',
          'Automation Recommendations',
          'Quality Framework'
        ]
      },
      {
        phase: 'Implementation & Testing',
        duration: '4-6 weeks',
        icon: 'TestTube',
        description: 'Pilot implementation and testing of optimized processes',
        activities: [
          'Pilot program execution',
          'Process testing and validation',
          'Performance measurement',
          'Feedback collection and analysis'
        ],
        deliverables: [
          'Pilot Results',
          'Performance Metrics',
          'Validation Reports'
        ]
      },
      {
        phase: 'Full Rollout & Monitoring',
        duration: '3-6 weeks',
        icon: 'BarChart3',
        description: 'Organization-wide rollout with continuous monitoring and improvement',
        activities: [
          'Full-scale implementation',
          'Team training and adoption',
          'Performance monitoring setup',
          'Continuous improvement processes'
        ],
        deliverables: [
          'Implementation Guide',
          'Monitoring Dashboard',
          'Improvement Framework'
        ]
      }
    ]
  };

  const currentProcess = processSteps?.[selectedProcess];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Icon name="GitBranch" size={16} />
            <span className="text-sm font-medium">Process Visualization</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Our Proven Engagement Process
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Transparent, structured approach from initial consultation through project completion and ongoing support
          </p>
        </div>

        {/* Process Type Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {processTypes?.map((type) => (
            <button
              key={type?.id}
              onClick={() => {
                setSelectedProcess(type?.id);
                setActiveStep(0);
              }}
              className={`p-6 rounded-xl border-2 transition-executive text-left ${
                selectedProcess === type?.id
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 bg-white'
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  selectedProcess === type?.id ? 'bg-primary' : 'bg-surface'
                }`}>
                  <Icon 
                    name={type?.icon} 
                    size={24} 
                    color={selectedProcess === type?.id ? 'white' : 'var(--color-primary)'} 
                  />
                </div>
                <div>
                  <h3 className={`font-bold ${
                    selectedProcess === type?.id ? 'text-primary' : 'text-text-primary'
                  }`}>
                    {type?.name}
                  </h3>
                  <p className="text-sm text-text-secondary">{type?.duration}</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {type?.description}
              </p>
            </button>
          ))}
        </div>

        {/* Process Steps */}
        <div className="bg-surface rounded-xl p-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-text-primary">
                {processTypes?.find(p => p?.id === selectedProcess)?.name} Process
              </h3>
              <span className="text-sm text-text-secondary">
                Step {activeStep + 1} of {currentProcess?.length}
              </span>
            </div>
            
            <div className="relative">
              <div className="flex items-center justify-between">
                {currentProcess?.map((step, index) => (
                  <div key={index} className="flex flex-col items-center relative z-10">
                    <button
                      onClick={() => setActiveStep(index)}
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-executive ${
                        index <= activeStep
                          ? 'bg-primary border-primary text-white' :'bg-white border-border text-text-secondary hover:border-primary'
                      }`}
                    >
                      <Icon name={step?.icon} size={20} />
                    </button>
                    <span className={`text-xs mt-2 text-center max-w-20 ${
                      index <= activeStep ? 'text-primary font-medium' : 'text-text-secondary'
                    }`}>
                      {step?.phase?.split(' ')?.[0]}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Progress Line */}
              <div className="absolute top-6 left-6 right-6 h-0.5 bg-border -z-0">
                <div 
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${(activeStep / (currentProcess?.length - 1)) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Active Step Details */}
          <div className="bg-white rounded-xl p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center">
                    <Icon name={currentProcess?.[activeStep]?.icon} size={28} color="white" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-text-primary">
                      {currentProcess?.[activeStep]?.phase}
                    </h4>
                    <p className="text-text-secondary">
                      Duration: {currentProcess?.[activeStep]?.duration}
                    </p>
                  </div>
                </div>

                <p className="text-text-secondary leading-relaxed mb-6">
                  {currentProcess?.[activeStep]?.description}
                </p>

                {/* Activities */}
                <div className="mb-6">
                  <h5 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
                    <Icon name="CheckSquare" size={16} color="var(--color-primary)" />
                    <span>Key Activities</span>
                  </h5>
                  <ul className="space-y-2">
                    {currentProcess?.[activeStep]?.activities?.map((activity, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                        <Icon name="ArrowRight" size={14} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column */}
              <div>
                {/* Deliverables */}
                <div className="bg-surface rounded-lg p-6 mb-6">
                  <h5 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
                    <Icon name="Package" size={16} color="var(--color-success)" />
                    <span>Deliverables</span>
                  </h5>
                  <ul className="space-y-2">
                    {currentProcess?.[activeStep]?.deliverables?.map((deliverable, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <Icon name="FileText" size={14} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
                        <span className="text-text-primary font-medium">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Timeline Visualization */}
                <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-6">
                  <h5 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
                    <Icon name="Clock" size={16} color="var(--color-primary)" />
                    <span>Timeline Overview</span>
                  </h5>
                  <div className="space-y-3">
                    {currentProcess?.map((step, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          index <= activeStep ? 'bg-primary' : 'bg-border'
                        }`}></div>
                        <div className="flex-1 flex items-center justify-between">
                          <span className={`text-sm ${
                            index <= activeStep ? 'text-text-primary font-medium' : 'text-text-secondary'
                          }`}>
                            {step?.phase}
                          </span>
                          <span className="text-xs text-text-secondary">
                            {step?.duration}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
              <Button
                variant="outline"
                size="default"
                iconName="ChevronLeft"
                iconPosition="left"
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
              >
                Previous Step
              </Button>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="default"
                  iconName="Download"
                  iconPosition="left"
                >
                  Download Process Guide
                </Button>
                <Button
                  variant="default"
                  size="default"
                  iconName="Calendar"
                  iconPosition="left"
                >
                  Schedule Consultation
                </Button>
              </div>

              <Button
                variant="outline"
                size="default"
                iconName="ChevronRight"
                iconPosition="right"
                onClick={() => setActiveStep(Math.min(currentProcess?.length - 1, activeStep + 1))}
                disabled={activeStep === currentProcess?.length - 1}
              >
                Next Step
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessVisualization;