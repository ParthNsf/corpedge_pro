import React from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ThoughtLeadership = () => {
  const insights = [
    {
      id: 1,
      title: 'The Future of Digital Transformation in 2024',
      excerpt: 'Exploring emerging trends and technologies that will shape business operations in the coming year.',
      author: {
        name: 'Sarah Chen',
        role: 'Chief Technology Officer',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face'
      },
      category: 'Digital Transformation',
      readTime: '8 min read',
      publishDate: '2024-08-14',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=240&fit=crop&crop=center',
      tags: ['AI', 'Automation', 'Strategy'],
      featured: true
    },
    {
      id: 2,
      title: 'Maximizing ROI Through Strategic Process Automation',
      excerpt: 'A comprehensive guide to identifying and implementing automation opportunities that deliver measurable results.',
      author: {
        name: 'Michael Rodriguez',
        role: 'Senior Business Consultant',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face'
      },
      category: 'Business Strategy',
      readTime: '12 min read',
      publishDate: '2024-08-12',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=240&fit=crop&crop=center',
      tags: ['ROI', 'Automation', 'Efficiency']
    },
    {
      id: 3,
      title: 'Cybersecurity Best Practices for Growing Businesses',
      excerpt: 'Essential security measures and frameworks to protect your business as it scales and evolves.',
      author: {
        name: 'David Kim',
        role: 'Cybersecurity Director',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face'
      },
      category: 'Cybersecurity',
      readTime: '10 min read',
      publishDate: '2024-08-10',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=240&fit=crop&crop=center',
      tags: ['Security', 'Compliance', 'Risk Management']
    },
    {
      id: 4,
      title: 'Cloud Migration Strategies That Actually Work',
      excerpt: 'Proven methodologies and real-world case studies for successful cloud transformation initiatives.',
      author: {
        name: 'Emily Watson',
        role: 'Cloud Solutions Architect',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face'
      },
      category: 'Cloud Computing',
      readTime: '15 min read',
      publishDate: '2024-08-08',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=240&fit=crop&crop=center',
      tags: ['Cloud', 'Migration', 'Infrastructure']
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Digital Transformation Summit 2024',
      date: '2024-09-15',
      time: '10:00 AM EST',
      type: 'Webinar',
      description: 'Join industry leaders discussing the latest trends in digital transformation.',
      registrations: 847,
      maxCapacity: 1000
    },
    {
      id: 2,
      title: 'AI in Business: Practical Applications',
      date: '2024-09-22',
      time: '2:00 PM EST',
      type: 'Workshop',
      description: 'Hands-on workshop exploring real-world AI implementation strategies.',
      registrations: 156,
      maxCapacity: 200
    },
    {
      id: 3,
      title: 'Cybersecurity Masterclass',
      date: '2024-09-29',
      time: '11:00 AM EST',
      type: 'Training',
      description: 'Comprehensive training on modern cybersecurity frameworks and practices.',
      registrations: 234,
      maxCapacity: 300
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="BookOpen" size={16} />
            <span>Thought Leadership</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Latest Insights & Expertise
          </h2>
          
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Stay ahead of industry trends with our expert insights, research, and practical guidance 
            from seasoned professionals who understand your challenges.
          </p>
        </div>

        {/* Featured Insight */}
        <div className="mb-16">
          <div className="bg-card rounded-2xl border border-border overflow-hidden hover-lift transition-executive animate-fade-in">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative overflow-hidden">
                <Image
                  src={insights?.[0]?.image}
                  alt={insights?.[0]?.title}
                  className="w-full h-64 lg:h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-warning text-warning-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-sm font-medium text-accent">{insights?.[0]?.category}</span>
                  <span className="text-text-secondary">•</span>
                  <span className="text-sm text-text-secondary">{insights?.[0]?.readTime}</span>
                </div>

                <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  {insights?.[0]?.title}
                </h3>

                <p className="text-text-secondary mb-6 leading-relaxed">
                  {insights?.[0]?.excerpt}
                </p>

                {/* Author */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative">
                    <Image
                      src={insights?.[0]?.author?.avatar}
                      alt={insights?.[0]?.author?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{insights?.[0]?.author?.name}</div>
                    <div className="text-sm text-text-secondary">{insights?.[0]?.author?.role}</div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {insights?.[0]?.tags?.map((tag, index) => (
                    <span key={index} className="bg-surface text-text-secondary px-3 py-1 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  variant="default"
                  iconName="ArrowRight"
                  iconPosition="right"
                  className="w-fit"
                >
                  Read Full Article
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Insights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {insights?.slice(1)?.map((insight, index) => (
            <article
              key={insight?.id}
              className="bg-card rounded-2xl border border-border overflow-hidden hover-lift transition-executive animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <Image
                  src={insight?.image}
                  alt={insight?.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {insight?.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-sm text-text-secondary">{insight?.readTime}</span>
                  <span className="text-text-secondary">•</span>
                  <span className="text-sm text-text-secondary">{insight?.publishDate}</span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-2">
                  {insight?.title}
                </h3>

                <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                  {insight?.excerpt}
                </p>

                {/* Author */}
                <div className="flex items-center space-x-3 mb-4">
                  <Image
                    src={insight?.author?.avatar}
                    alt={insight?.author?.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-medium text-foreground">{insight?.author?.name}</div>
                    <div className="text-xs text-text-secondary">{insight?.author?.role}</div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {insight?.tags?.slice(0, 2)?.map((tag, tagIndex) => (
                    <span key={tagIndex} className="bg-surface text-text-secondary px-2 py-1 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ArrowRight"
                  iconPosition="right"
                  iconSize={14}
                  fullWidth
                >
                  Read More
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Upcoming Events */}
        <div className="bg-surface rounded-2xl p-8 animate-fade-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Upcoming Events</h3>
              <p className="text-text-secondary">Join our expert-led sessions and expand your knowledge</p>
            </div>
            <Icon name="Calendar" size={32} className="text-primary" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents?.map((event, index) => (
              <div
                key={event?.id}
                className="bg-card rounded-xl p-6 border border-border hover-lift transition-executive"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                    {event?.type}
                  </span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">{event?.date}</div>
                    <div className="text-xs text-text-secondary">{event?.time}</div>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-foreground mb-3">
                  {event?.title}
                </h4>

                <p className="text-text-secondary text-sm mb-4">
                  {event?.description}
                </p>

                {/* Registration Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-text-secondary">Registrations</span>
                    <span className="font-medium text-foreground">
                      {event?.registrations}/{event?.maxCapacity}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-success h-2 rounded-full transition-all duration-1000" 
                      style={{ width: `${(event?.registrations / event?.maxCapacity) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={14}
                  fullWidth
                >
                  Register Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThoughtLeadership;