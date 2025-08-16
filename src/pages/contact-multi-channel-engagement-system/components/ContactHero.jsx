import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Icon name="MessageSquare" size={16} color="white" />
              <span className="text-white/90 text-sm font-medium">Multi-Channel Support</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Let's Start Your
              <span className="block text-accent font-accent">Success Story</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              Connect with our expert team through your preferred channel. From quick questions to comprehensive consultations, we're here to accelerate your business growth.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">&lt;2hrs</div>
                <div className="text-white/80 text-sm">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">98%</div>
                <div className="text-white/80 text-sm">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">24/7</div>
                <div className="text-white/80 text-sm">Support Available</div>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                variant="default" 
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="bg-white text-primary hover:bg-white/90"
              >
                Schedule Consultation
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                iconName="Phone"
                iconPosition="left"
                className="border-white text-white hover:bg-white/10"
              >
                Call Now: (555) 123-4567
              </Button>
            </div>
          </div>

          {/* Contact Methods Preview */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-6">Choose Your Preferred Method</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                    <Icon name="Video" size={20} color="white" />
                  </div>
                  <div>
                    <div className="text-white font-medium">Video Consultation</div>
                    <div className="text-white/70 text-sm">Face-to-face strategy sessions</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
                    <Icon name="Phone" size={20} color="white" />
                  </div>
                  <div>
                    <div className="text-white font-medium">Phone Call</div>
                    <div className="text-white/70 text-sm">Direct line to our experts</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="w-10 h-10 bg-warning rounded-lg flex items-center justify-center">
                    <Icon name="Mail" size={20} color="white" />
                  </div>
                  <div>
                    <div className="text-white font-medium">Email Support</div>
                    <div className="text-white/70 text-sm">Detailed project discussions</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <Icon name="MessageCircle" size={20} color="white" />
                  </div>
                  <div>
                    <div className="text-white font-medium">Live Chat</div>
                    <div className="text-white/70 text-sm">Instant answers to quick questions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;