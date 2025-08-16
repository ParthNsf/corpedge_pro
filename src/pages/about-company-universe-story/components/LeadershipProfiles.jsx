import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LeadershipProfiles = () => {
  const [expandedProfile, setExpandedProfile] = useState(null);

  const leaders = [
    {
      id: 1,
      name: "Sarah Chen",
      position: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      shortBio: "Visionary leader with 15+ years in digital transformation",
      fullBio: `Sarah founded CorpEdge Pro with a vision to democratize enterprise-level digital solutions for growing businesses. With over 15 years of experience in technology consulting and business strategy, she has led digital transformations for Fortune 500 companies and high-growth startups alike.\n\nPrior to founding CorpEdge Pro, Sarah was a Senior Director at McKinsey & Company, where she specialized in digital strategy and organizational transformation. She holds an MBA from Stanford Graduate School of Business and a BS in Computer Science from MIT.\n\nSarah is passionate about building inclusive teams and sustainable business practices. She serves on the board of TechForward, a non-profit focused on increasing diversity in technology leadership.`,
      expertise: ["Digital Strategy", "Business Transformation", "Team Leadership"],
      achievements: ["Forbes 40 Under 40", "TechCrunch Disruptor Award", "MIT Technology Review Innovator"],
      linkedin: "https://linkedin.com/in/sarahchen",
      personalInsight: "I believe the best solutions come from understanding not just what technology can do, but what people need it to do."
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      position: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      shortBio: "Full-stack architect passionate about scalable solutions",
      fullBio: `Marcus brings deep technical expertise and a passion for building scalable, secure systems that drive business growth. With 12+ years in software architecture and engineering leadership, he has designed and implemented solutions serving millions of users.\n\nBefore joining CorpEdge Pro as a co-founder, Marcus was Lead Architect at Stripe, where he built payment infrastructure used by thousands of businesses globally. He previously held senior engineering roles at Google and Amazon, focusing on distributed systems and cloud architecture.\n\nMarcus holds a MS in Computer Science from Carnegie Mellon University and is a certified AWS Solutions Architect. He's an active contributor to open-source projects and speaks regularly at technology conferences.`,
      expertise: ["Cloud Architecture", "System Design", "DevOps & Security"],
      achievements: ["AWS Hero", "Google Developer Expert", "Open Source Contributor"],
      linkedin: "https://linkedin.com/in/marcusrodriguez",
      personalInsight: "Great technology should be invisible to users but transformative for businesses. That\'s the standard we build to."
    },
    {
      id: 3,
      name: "Dr. Priya Patel",
      position: "Chief Strategy Officer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
      shortBio: "Strategic thinker with expertise in market analysis and growth",
      fullBio: `Dr. Priya Patel combines analytical rigor with creative problem-solving to drive CorpEdge Pro's strategic initiatives and market expansion. With a PhD in Business Strategy and 10+ years of consulting experience, she helps organizations navigate complex market dynamics.\n\nPriya previously led strategy consulting at Bain & Company, where she worked with technology companies on growth strategy, market entry, and operational excellence. She has advised over 50 companies on digital transformation and business model innovation.\n\nShe holds a PhD in Strategic Management from Wharton School and an MS in Data Science from Stanford. Priya is a frequent speaker on business strategy and digital innovation, and her research has been published in Harvard Business Review and MIT Sloan Management Review.`,
      expertise: ["Business Strategy", "Market Analysis", "Innovation Management"],
      achievements: ["Wharton Alumni Award", "HBR Contributor", "Strategy Excellence Award"],
      linkedin: "https://linkedin.com/in/priyapatel",
      personalInsight: "Strategy without execution is just planning. Execution without strategy is just activity. We excel at both."
    },
    {
      id: 4,
      name: "James Thompson",
      position: "Chief Operations Officer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      shortBio: "Operations excellence leader focused on client success",
      fullBio: `James ensures that CorpEdge Pro delivers exceptional client experiences through operational excellence and continuous improvement. With 14+ years in operations management and client success, he has built scalable processes that support rapid growth while maintaining quality.\n\nBefore joining CorpEdge Pro, James was VP of Operations at Salesforce, where he led global client success initiatives and operational transformation programs. He previously held leadership roles at Accenture and IBM, focusing on service delivery and process optimization.\n\nJames holds an MBA from Kellogg School of Management and is certified in Six Sigma Black Belt and Lean Management. He's passionate about building high-performing teams and creating systems that scale.`,
      expertise: ["Operations Management", "Client Success", "Process Optimization"],
      achievements: ["Salesforce Excellence Award", "Six Sigma Master Black Belt", "Operations Leader of the Year"],
      linkedin: "https://linkedin.com/in/jamesthompson",
      personalInsight: "Excellence is not a destination, it's a continuous journey. Every process can be improved, every client experience can be better."
    }
  ];

  const toggleProfile = (profileId) => {
    setExpandedProfile(expandedProfile === profileId ? null : profileId);
  };

  return (
    <div className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Leadership Team</h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Meet the visionary leaders driving CorpEdge Pro's mission to transform businesses 
            through innovative digital solutions and exceptional client partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leaders?.map((leader) => (
            <div key={leader?.id} className="bg-white rounded-2xl executive-shadow hover-lift transition-executive">
              <div className="p-8">
                <div className="flex items-start space-x-6 mb-6">
                  <div className="relative flex-shrink-0">
                    <Image
                      src={leader?.image}
                      alt={leader?.name}
                      className="w-24 h-24 rounded-2xl object-cover"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full flex items-center justify-center">
                      <Icon name="CheckCircle" size={16} color="white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary mb-1">{leader?.name}</h3>
                    <p className="text-secondary font-semibold mb-2">{leader?.position}</p>
                    <p className="text-text-secondary text-sm">{leader?.shortBio}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {leader?.expertise?.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => toggleProfile(leader?.id)}
                  className="flex items-center justify-between w-full p-4 bg-surface rounded-xl hover:bg-primary/5 transition-executive"
                >
                  <span className="font-medium text-primary">
                    {expandedProfile === leader?.id ? 'Show Less' : 'Learn More'}
                  </span>
                  <Icon
                    name={expandedProfile === leader?.id ? "ChevronUp" : "ChevronDown"}
                    size={20}
                    className="text-primary"
                  />
                </button>

                {expandedProfile === leader?.id && (
                  <div className="mt-6 space-y-6 animate-fade-in">
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Background & Experience</h4>
                      <p className="text-text-secondary leading-relaxed whitespace-pre-line">
                        {leader?.fullBio}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-3">Key Achievements</h4>
                      <div className="space-y-2">
                        {leader?.achievements?.map((achievement, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <Icon name="Award" size={16} className="text-accent flex-shrink-0" />
                            <span className="text-text-secondary">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-accent/5 rounded-xl p-4">
                      <h4 className="font-semibold text-primary mb-2 flex items-center space-x-2">
                        <Icon name="Quote" size={16} />
                        <span>Personal Insight</span>
                      </h4>
                      <p className="text-text-secondary italic">"{leader?.personalInsight}"</p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <a
                        href={leader?.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-primary hover:text-secondary transition-executive"
                      >
                        <Icon name="Linkedin" size={18} />
                        <span className="font-medium">Connect on LinkedIn</span>
                      </a>
                      <div className="flex items-center space-x-2 text-text-secondary">
                        <Icon name="MapPin" size={16} />
                        <span className="text-sm">San Francisco, CA</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeadershipProfiles;