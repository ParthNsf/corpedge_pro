import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CultureShowcase = () => {
  const [activeTab, setActiveTab] = useState('values');

  const cultureValues = [
    {
      id: 'innovation',
      title: "Innovation First",
      description: "We embrace cutting-edge technologies and creative problem-solving to deliver breakthrough solutions.",
      icon: "Lightbulb",
      example: "Our AI-powered analytics platform was born from a hackathon idea that became a core product offering.",
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 'collaboration',
      title: "Collaborative Excellence",
      description: "We believe the best results come from diverse perspectives working together toward common goals.",
      icon: "Users",
      example: "Cross-functional teams on every project ensure technical excellence meets business objectives.",
      color: "from-green-500 to-blue-600"
    },
    {
      id: 'integrity',
      title: "Unwavering Integrity",
      description: "We build trust through transparency, honest communication, and ethical business practices.",
      icon: "Shield",
      example: "We proactively communicate project challenges and work with clients to find the best solutions.",
      color: "from-orange-500 to-red-600"
    },
    {
      id: 'growth',
      title: "Continuous Growth",
      description: "We invest in our people\'s development and embrace learning as a core part of our culture.",
      icon: "TrendingUp",
      example: "Every team member receives $3,000 annually for professional development and conference attendance.",
      color: "from-purple-500 to-pink-600"
    }
  ];

  const employeeStories = [
    {
      id: 1,
      name: "Alex Kumar",
      role: "Senior Developer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      story: "Joined as a junior developer 3 years ago. The mentorship and growth opportunities here are incredible. I've led 5 major projects and earned my AWS certification with company support.",
      tenure: "3 years",
      highlight: "Led digital transformation for Fortune 500 client"
    },
    {
      id: 2,
      name: "Maria Santos",
      role: "UX Design Lead",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      story: "The collaborative environment here is unlike anywhere I've worked. Designers, developers, and strategists work as one team. My ideas are heard and implemented regularly.",
      tenure: "2 years",
      highlight: "Redesigned client portal used by 10,000+ users"
    },
    {
      id: 3,
      name: "David Chen",
      role: "Project Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      story: "Work-life balance isn't just a buzzword here. Flexible hours and remote work options let me be present for my family while delivering exceptional results for clients.",
      tenure: "4 years",
      highlight: "Managed 50+ successful project deliveries"
    },
    {
      id: 4,
      name: "Jennifer Park",
      role: "Data Scientist",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
      story: "The innovation culture here is real. My research into predictive analytics became a key service offering. Leadership supports bold ideas and calculated risks.",
      tenure: "1.5 years",
      highlight: "Developed ML models improving client ROI by 40%"
    }
  ];

  const officeLife = [
    {
      id: 1,
      title: "Innovation Spaces",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      description: "Open collaboration areas designed to spark creativity and cross-team interaction."
    },
    {
      id: 2,
      title: "Team Celebrations",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop",
      description: "Regular team events, milestone celebrations, and company-wide gatherings."
    },
    {
      id: 3,
      title: "Learning & Development",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop",
      description: "Dedicated spaces for workshops, training sessions, and knowledge sharing."
    },
    {
      id: 4,
      title: "Wellness Focus",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      description: "Wellness rooms, ergonomic workstations, and healthy lifestyle initiatives."
    }
  ];

  const tabs = [
    { id: 'values', label: 'Our Values', icon: 'Heart' },
    { id: 'stories', label: 'Employee Stories', icon: 'MessageCircle' },
    { id: 'office', label: 'Office Life', icon: 'Building' }
  ];

  return (
    <div className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Our Culture</h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Culture isn't just what we say—it's how we work, grow, and succeed together. 
            Discover what makes CorpEdge Pro a place where talent thrives.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 executive-shadow">
            <div className="flex space-x-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-executive ${
                    activeTab === tab?.id
                      ? 'bg-primary text-white' :'text-text-secondary hover:text-primary hover:bg-surface'
                  }`}
                >
                  <Icon name={tab?.icon} size={18} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Values Tab */}
        {activeTab === 'values' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
            {cultureValues?.map((value) => (
              <div key={value?.id} className="bg-white rounded-2xl p-8 executive-shadow hover-lift">
                <div className="flex items-start space-x-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value?.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon name={value?.icon} size={24} color="white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary mb-3">{value?.title}</h3>
                    <p className="text-text-secondary mb-4 leading-relaxed">{value?.description}</p>
                    <div className="bg-accent/5 rounded-xl p-4">
                      <h4 className="font-semibold text-accent mb-2 flex items-center space-x-2">
                        <Icon name="Lightbulb" size={16} />
                        <span>In Action</span>
                      </h4>
                      <p className="text-text-secondary text-sm">{value?.example}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Employee Stories Tab */}
        {activeTab === 'stories' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
            {employeeStories?.map((employee) => (
              <div key={employee?.id} className="bg-white rounded-2xl p-8 executive-shadow hover-lift">
                <div className="flex items-start space-x-4 mb-6">
                  <Image
                    src={employee?.image}
                    alt={employee?.name}
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-primary">{employee?.name}</h3>
                    <p className="text-secondary font-medium">{employee?.role}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Icon name="Clock" size={14} className="text-text-secondary" />
                      <span className="text-sm text-text-secondary">{employee?.tenure}</span>
                    </div>
                  </div>
                </div>
                
                <blockquote className="text-text-secondary leading-relaxed mb-6 italic">
                  "{employee?.story}"
                </blockquote>
                
                <div className="bg-success/5 rounded-xl p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Star" size={16} className="text-success" />
                    <span className="font-semibold text-success">Key Achievement</span>
                  </div>
                  <p className="text-text-secondary text-sm mt-1">{employee?.highlight}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Office Life Tab */}
        {activeTab === 'office' && (
          <div className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {officeLife?.map((item) => (
                <div key={item?.id} className="bg-white rounded-2xl overflow-hidden executive-shadow hover-lift">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={item?.image}
                      alt={item?.title}
                      className="w-full h-full object-cover transition-executive hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-2">{item?.title}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-text-secondary leading-relaxed">{item?.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-white rounded-2xl p-8 executive-shadow">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-primary mb-4">Join Our Team</h3>
                <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
                  Ready to be part of a culture that values innovation, collaboration, and growth? 
                  Explore our current openings and discover your next career opportunity.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-executive">
                    <Icon name="Briefcase" size={18} />
                    <span>View Open Positions</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 bg-surface text-primary px-6 py-3 rounded-xl font-medium hover:bg-primary/5 transition-executive">
                    <Icon name="Users" size={18} />
                    <span>Meet the Team</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CultureShowcase;