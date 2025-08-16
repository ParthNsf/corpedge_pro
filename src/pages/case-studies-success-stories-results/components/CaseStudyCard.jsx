import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CaseStudyCard = ({ caseStudy, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="bg-card rounded-xl border border-border overflow-hidden hover-lift transition-executive group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={caseStudy?.image}
          alt={caseStudy?.title}
          className="w-full h-full object-cover transition-executive group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Industry Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full backdrop-blur-sm">
            {caseStudy?.industry}
          </span>
        </div>

        {/* Company Size Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-accent/90 text-accent-foreground text-xs font-medium rounded-full backdrop-blur-sm">
            {caseStudy?.companySize}
          </span>
        </div>

        {/* Client Logo */}
        <div className="absolute bottom-4 left-4">
          <div className="w-12 h-12 bg-white rounded-lg p-2 executive-shadow">
            <Image
              src={caseStudy?.clientLogo}
              alt={`${caseStudy?.client} logo`}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
      {/* Content */}
      <div className="p-6">
        {/* Title and Client */}
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-executive">
            {caseStudy?.title}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">
            {caseStudy?.client}
          </p>
        </div>

        {/* Challenge Preview */}
        <div className="mb-4">
          <p className="text-sm text-text-secondary line-clamp-3">
            {caseStudy?.challengePreview}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {caseStudy?.keyMetrics?.slice(0, 2)?.map((metric, index) => (
            <div key={index} className="text-center p-3 bg-surface rounded-lg">
              <div className="text-2xl font-bold text-primary mb-1">
                {metric?.value}
              </div>
              <div className="text-xs text-muted-foreground">
                {metric?.label}
              </div>
            </div>
          ))}
        </div>

        {/* Project Details */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
          <div className="flex items-center space-x-1">
            <Icon name="Calendar" size={14} />
            <span>{caseStudy?.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} />
            <span>{caseStudy?.teamSize} team</span>
          </div>
        </div>

        {/* Hover Details */}
        <div className={`transition-all duration-300 ${isHovered ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="border-t border-border pt-4 mb-4">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-muted-foreground">Project Type:</span>
                <div className="font-medium text-foreground">{caseStudy?.projectType}</div>
              </div>
              <div>
                <span className="text-muted-foreground">ROI:</span>
                <div className="font-medium text-success">{caseStudy?.roi}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant="outline"
          size="sm"
          fullWidth
          iconName="ArrowRight"
          iconPosition="right"
          iconSize={16}
          onClick={() => onViewDetails(caseStudy)}
          className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary"
        >
          View Full Case Study
        </Button>
      </div>
    </div>
  );
};

export default CaseStudyCard;