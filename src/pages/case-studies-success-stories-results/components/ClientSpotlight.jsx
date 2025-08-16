import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ClientSpotlight = ({ spotlightClients }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % spotlightClients?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, spotlightClients?.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + spotlightClients?.length) % spotlightClients?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % spotlightClients?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentClient = spotlightClients?.[currentIndex];

  return (
    <div className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 rounded-2xl p-8 mb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Client Spotlight
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Featuring our ongoing relationships and long-term partnerships that continue to drive mutual success.
        </p>
      </div>
      <div className="relative">
        {/* Main Content */}
        <div className="bg-background rounded-xl executive-shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Section */}
            <div className="relative h-64 lg:h-auto">
              <Image
                src={currentClient?.image}
                alt={currentClient?.company}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r" />
              
              {/* Company Logo */}
              <div className="absolute bottom-6 left-6">
                <div className="w-16 h-16 bg-white rounded-xl p-3 executive-shadow">
                  <Image
                    src={currentClient?.logo}
                    alt={`${currentClient?.company} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {currentClient?.company}
                </h3>
                <p className="text-primary font-medium mb-4">
                  {currentClient?.industry} • {currentClient?.partnership}
                </p>
                <p className="text-text-secondary leading-relaxed">
                  {currentClient?.description}
                </p>
              </div>

              {/* Key Achievements */}
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Key Achievements</h4>
                <div className="grid grid-cols-2 gap-4">
                  {currentClient?.achievements?.map((achievement, index) => (
                    <div key={index} className="text-center p-3 bg-surface rounded-lg">
                      <div className="text-xl font-bold text-primary mb-1">
                        {achievement?.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {achievement?.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div className="mb-6 p-4 bg-primary/5 border-l-4 border-primary rounded-r-lg">
                <p className="text-text-secondary italic mb-3">
                  "{currentClient?.testimonial}"
                </p>
                <div className="flex items-center space-x-3">
                  <Image
                    src={currentClient?.contactPhoto}
                    alt={currentClient?.contactName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-foreground text-sm">
                      {currentClient?.contactName}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {currentClient?.contactTitle}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Button
                variant="outline"
                size="sm"
                iconName="ExternalLink"
                iconPosition="right"
                iconSize={16}
                className="hover:bg-primary hover:text-primary-foreground hover:border-primary"
              >
                View Full Case Study
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-6">
          {/* Previous/Next Buttons */}
          <div className="flex space-x-2">
            <button
              onClick={goToPrevious}
              className="w-10 h-10 bg-background border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-executive"
            >
              <Icon name="ChevronLeft" size={20} />
            </button>
            <button
              onClick={goToNext}
              className="w-10 h-10 bg-background border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-executive"
            >
              <Icon name="ChevronRight" size={20} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {spotlightClients?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-executive ${
                  index === currentIndex
                    ? 'bg-primary' :'bg-border hover:bg-muted-foreground'
                }`}
              />
            ))}
          </div>

          {/* Auto-play Toggle */}
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className={`w-10 h-10 border border-border rounded-full flex items-center justify-center transition-executive ${
              isAutoPlaying
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background text-muted-foreground hover:text-primary hover:border-primary'
            }`}
          >
            <Icon name={isAutoPlaying ? "Pause" : "Play"} size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientSpotlight;