import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceCard = ({ service, onLearnMore, onGetQuote }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-white rounded-xl border border-border hover:executive-shadow-lg transition-executive group">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${service?.iconBg}`}>
              <Icon name={service?.icon} size={24} color="white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors">
                {service?.name}
              </h3>
              <p className="text-sm text-text-secondary">{service?.category}</p>
            </div>
          </div>
          
          {service?.isPopular && (
            <span className="bg-success/10 text-success px-2 py-1 rounded-full text-xs font-medium">
              Popular
            </span>
          )}
        </div>

        <p className="text-text-secondary leading-relaxed mb-4">
          {service?.description}
        </p>

        {/* Key Benefits */}
        <div className="flex flex-wrap gap-2 mb-4">
          {service?.benefits?.slice(0, 3)?.map((benefit, index) => (
            <span
              key={index}
              className="inline-flex items-center space-x-1 bg-surface text-text-secondary px-2 py-1 rounded-md text-xs"
            >
              <Icon name="Check" size={12} color="var(--color-success)" />
              <span>{benefit}</span>
            </span>
          ))}
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-text-primary">{service?.startingPrice}</span>
            <span className="text-text-secondary text-sm ml-1">{service?.pricingUnit}</span>
          </div>
          <button
            onClick={toggleExpanded}
            className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors"
          >
            <span className="text-sm font-medium">
              {isExpanded ? 'Less Details' : 'More Details'}
            </span>
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
        </div>
      </div>
      {/* Expanded Content */}
      {isExpanded && (
        <div className="p-6 border-b border-border bg-surface/50">
          {/* Timeline & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
                <Icon name="Clock" size={16} color="var(--color-primary)" />
                <span>Typical Timeline</span>
              </h4>
              <p className="text-text-secondary text-sm">{service?.timeline}</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
                <Icon name="Target" size={16} color="var(--color-success)" />
                <span>Expected Outcomes</span>
              </h4>
              <ul className="space-y-1">
                {service?.outcomes?.map((outcome, index) => (
                  <li key={index} className="text-text-secondary text-sm flex items-start space-x-2">
                    <Icon name="ArrowRight" size={12} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Process Steps */}
          <div className="mb-6">
            <h4 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
              <Icon name="GitBranch" size={16} color="var(--color-primary)" />
              <span>Our Process</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {service?.process?.map((step, index) => (
                <div key={index} className="flex items-center space-x-2 bg-white rounded-lg p-3 border border-border">
                  <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                  <span className="text-sm text-text-secondary">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Client Testimonial */}
          {service?.testimonial && (
            <div className="bg-white rounded-lg p-4 border border-border">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="Quote" size={16} color="white" />
                </div>
                <div>
                  <p className="text-text-secondary text-sm italic mb-2">
                    "{service?.testimonial?.quote}"
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-text-primary text-sm">
                      {service?.testimonial?.author}
                    </span>
                    <span className="text-text-secondary text-xs">
                      {service?.testimonial?.company}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {/* Actions */}
      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="default"
            size="default"
            iconName="ArrowRight"
            iconPosition="right"
            fullWidth
            onClick={() => onLearnMore(service)}
          >
            Learn More
          </Button>
          <Button
            variant="outline"
            size="default"
            iconName="Calculator"
            iconPosition="left"
            fullWidth
            onClick={() => onGetQuote(service)}
          >
            Get Quote
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;