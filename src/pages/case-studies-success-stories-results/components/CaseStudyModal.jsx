import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CaseStudyModal = ({ caseStudy, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !caseStudy) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Eye' },
    { id: 'challenge', label: 'Challenge', icon: 'AlertTriangle' },
    { id: 'solution', label: 'Solution', icon: 'Lightbulb' },
    { id: 'results', label: 'Results', icon: 'TrendingUp' },
    { id: 'timeline', label: 'Timeline', icon: 'Clock' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-background rounded-2xl executive-shadow-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="relative h-64 overflow-hidden">
            <Image
              src={caseStudy?.image}
              alt={caseStudy?.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-executive"
            >
              <Icon name="X" size={20} />
            </button>

            {/* Header Content */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {caseStudy?.title}
                  </h2>
                  <p className="text-white/90 text-lg">
                    {caseStudy?.client}
                  </p>
                </div>
                <div className="w-16 h-16 bg-white rounded-xl p-3 executive-shadow">
                  <Image
                    src={caseStudy?.clientLogo}
                    alt={`${caseStudy?.client} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-border bg-surface/50">
            <div className="flex overflow-x-auto">
              {tabs?.map(tab => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-executive ${
                    activeTab === tab?.id
                      ? 'text-primary border-b-2 border-primary bg-background' :'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 max-h-96 overflow-y-auto">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {caseStudy?.keyMetrics?.map((metric, index) => (
                    <div key={index} className="text-center p-4 bg-surface rounded-lg">
                      <div className="text-3xl font-bold text-primary mb-2">
                        {metric?.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {metric?.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Project Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Industry:</span>
                        <span className="text-foreground">{caseStudy?.industry}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="text-foreground">{caseStudy?.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Team Size:</span>
                        <span className="text-foreground">{caseStudy?.teamSize}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Company Info</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Size:</span>
                        <span className="text-foreground">{caseStudy?.companySize}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <span className="text-foreground">{caseStudy?.projectType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">ROI:</span>
                        <span className="text-success font-medium">{caseStudy?.roi}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {caseStudy?.technologies?.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'challenge' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">The Challenge</h3>
                  <p className="text-text-secondary leading-relaxed mb-6">
                    {caseStudy?.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Key Pain Points</h4>
                  <ul className="space-y-2">
                    {caseStudy?.painPoints?.map((point, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Icon name="AlertCircle" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                        <span className="text-text-secondary">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'solution' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Our Solution</h3>
                  <p className="text-text-secondary leading-relaxed mb-6">
                    {caseStudy?.solution}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Implementation Steps</h4>
                  <div className="space-y-4">
                    {caseStudy?.implementationSteps?.map((step, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <h5 className="font-medium text-foreground mb-1">{step?.title}</h5>
                          <p className="text-text-secondary text-sm">{step?.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'results' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Results Achieved</h3>
                  <p className="text-text-secondary leading-relaxed mb-6">
                    {caseStudy?.results}
                  </p>
                </div>

                {/* Before/After Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-error/5 border border-error/20 rounded-lg">
                    <h4 className="font-semibold text-error mb-3 flex items-center space-x-2">
                      <Icon name="TrendingDown" size={16} />
                      <span>Before</span>
                    </h4>
                    <ul className="space-y-2">
                      {caseStudy?.beforeAfter?.before?.map((item, index) => (
                        <li key={index} className="text-sm text-text-secondary">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                    <h4 className="font-semibold text-success mb-3 flex items-center space-x-2">
                      <Icon name="TrendingUp" size={16} />
                      <span>After</span>
                    </h4>
                    <ul className="space-y-2">
                      {caseStudy?.beforeAfter?.after?.map((item, index) => (
                        <li key={index} className="text-sm text-text-secondary">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Project Timeline</h3>
                
                <div className="relative">
                  {caseStudy?.timeline?.map((milestone, index) => (
                    <div key={index} className="flex items-start space-x-4 pb-8 last:pb-0">
                      <div className="relative">
                        <div className="w-4 h-4 bg-primary rounded-full border-4 border-background executive-shadow"></div>
                        {index < caseStudy?.timeline?.length - 1 && (
                          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-border"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-foreground">{milestone?.title}</h4>
                          <span className="text-sm text-muted-foreground">{milestone?.date}</span>
                        </div>
                        <p className="text-sm text-text-secondary">{milestone?.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-border p-6 bg-surface/50">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="text-sm text-muted-foreground">
                Similar challenge? Let's discuss your project.
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="MessageSquare"
                  iconPosition="left"
                  iconSize={16}
                >
                  Contact Us
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={16}
                  className="bg-success hover:bg-success/90 text-success-foreground"
                >
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;