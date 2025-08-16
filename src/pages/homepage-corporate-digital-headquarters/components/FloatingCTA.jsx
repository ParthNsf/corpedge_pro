import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating CTA after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Mobile Floating CTA */}
      <div className="fixed bottom-6 right-6 z-50 lg:hidden">
        <div className={`transition-all duration-300 ${isExpanded ? 'w-80' : 'w-14'}`}>
          {isExpanded && (
            <div className="bg-card border border-border rounded-2xl p-4 mb-4 executive-shadow-lg animate-scale-in">
              <div className="text-center mb-4">
                <h3 className="font-semibold text-foreground mb-2">Ready to Transform?</h3>
                <p className="text-sm text-text-secondary">
                  Get your free consultation and discover how we can accelerate your growth.
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  variant="default"
                  size="sm"
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={16}
                  fullWidth
                  className="bg-success hover:bg-success/90 text-success-foreground"
                  asChild
                >
                  <Link to="/contact-multi-channel-engagement-system">
                    Schedule Consultation
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  iconName="MessageCircle"
                  iconPosition="left"
                  iconSize={16}
                  fullWidth
                  asChild
                >
                  <Link to="/contact-multi-channel-engagement-system">
                    Start Chat
                  </Link>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Phone"
                  iconPosition="left"
                  iconSize={16}
                  fullWidth
                >
                  Call Now
                </Button>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-center space-x-4 text-xs text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>Free 30min</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Shield" size={12} />
                    <span>No commitment</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={toggleExpanded}
            className={`w-14 h-14 bg-gradient-to-r from-success to-accent text-white rounded-full flex items-center justify-center executive-shadow-lg hover:scale-110 transition-all duration-300 ${
              isExpanded ? 'rotate-45' : ''
            }`}
          >
            <Icon name={isExpanded ? "X" : "MessageCircle"} size={24} />
          </button>
        </div>
      </div>

      {/* Desktop Floating CTA */}
      <div className="hidden lg:block fixed bottom-8 right-8 z-50">
        <div className="bg-card border border-border rounded-2xl p-6 executive-shadow-lg max-w-sm animate-slide-up">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-success to-accent rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Zap" size={20} color="white" />
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-2">
                Ready to Get Started?
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                Schedule your free consultation and discover how we can transform your business.
              </p>
              
              <div className="space-y-2">
                <Button
                  variant="default"
                  size="sm"
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={14}
                  fullWidth
                  className="bg-success hover:bg-success/90 text-success-foreground"
                  asChild
                >
                  <Link to="/contact-multi-channel-engagement-system">
                    Book Free Consultation
                  </Link>
                </Button>
                
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MessageCircle"
                    iconPosition="left"
                    iconSize={14}
                    className="flex-1"
                    asChild
                  >
                    <Link to="/contact-multi-channel-engagement-system">
                      Chat
                    </Link>
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Phone"
                    iconPosition="left"
                    iconSize={14}
                    className="flex-1"
                  >
                    Call
                  </Button>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>30 minutes</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Shield" size={12} />
                    <span>No obligation</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={12} />
                    <span>Free advice</span>
                  </div>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsVisible(false)}
              className="text-text-secondary hover:text-foreground transition-executive"
            >
              <Icon name="X" size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FloatingCTA;