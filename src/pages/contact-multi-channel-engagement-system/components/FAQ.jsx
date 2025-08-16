import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set([0])); // First item open by default

  const faqCategories = [
    {
      title: 'General Inquiries',
      icon: 'HelpCircle',
      questions: [
        {
          question: 'What makes CorpEdge Pro different from other consulting firms?',
          answer: `We combine enterprise-level expertise with startup agility, offering personalized solutions that scale with your business. Our approach focuses on measurable outcomes, transparent communication, and long-term partnerships rather than one-time projects.\n\nOur team includes former executives from Fortune 500 companies who understand both the challenges and opportunities of business transformation. We don't just deliver solutions – we ensure your team can maintain and evolve them.`
        },
        {
          question: 'Do you work with companies of all sizes?',
          answer: `Yes, we work with businesses ranging from growth-stage startups to large enterprises. Our solutions are tailored to your company size, budget, and specific needs.\n\nFor startups (1-50 employees): Focus on scalable foundations and rapid growth support\nFor mid-market (51-500 employees): Strategic transformation and operational efficiency\nFor enterprise (500+ employees): Complex integrations and organizational change management`
        },
        {
          question: 'What industries do you specialize in?',
          answer: `We have deep expertise across multiple industries including technology, healthcare, finance, retail, manufacturing, and professional services. Our consultants bring both cross-industry best practices and sector-specific knowledge to every engagement.\n\nOur industry-specific experience includes regulatory compliance, industry standards, and market dynamics that affect your business decisions.`
        }
      ]
    },
    {
      title: 'Services & Solutions',icon: 'Briefcase',
      questions: [
        {
          question: 'What services do you offer?',
          answer: `Our comprehensive service portfolio includes:\n\n• Digital Transformation Strategy & Implementation\n• Custom Web & Mobile Application Development\n• Cloud Migration & Infrastructure Optimization\n• Data Analytics & Business Intelligence\n• Cybersecurity Assessment & Implementation\n• Process Automation & Workflow Optimization\n• Strategic Technology Consulting\n• Change Management & Training\n\nEach service can be delivered as a standalone project or as part of a comprehensive transformation program.`
        },
        {
          question: 'Can you handle urgent or time-sensitive projects?',
          answer: `Absolutely. We maintain dedicated rapid response teams for urgent business needs. Our emergency response capabilities include:\n\n• 48-72 hour project initiation for critical needs\n• 24/7 support for business-critical systems\n• Expedited resource allocation and team scaling\n• Crisis management and business continuity planning\n\nWe understand that business doesn't wait, and neither do we when you need immediate assistance.`
        },
        {
          question: 'Do you provide ongoing support after project completion?',
          answer: `Yes, we offer comprehensive post-project support including:\n\n• 24/7 technical support and monitoring\n• Regular system maintenance and updates\n• Performance optimization and scaling\n• User training and knowledge transfer\n• Strategic advisory services\n• Emergency response and troubleshooting\n\nOur support packages are customizable based on your needs and can include everything from basic maintenance to full managed services.`
        }
      ]
    },
    {
      title: 'Pricing & Process',
      icon: 'DollarSign',
      questions: [
        {
          question: 'How do you structure your pricing?',
          answer: `We offer flexible pricing models to match your preferences and project requirements:\n\n• Fixed-price projects for well-defined scope\n• Time & materials for evolving requirements\n• Retainer agreements for ongoing services\n• Value-based pricing for strategic initiatives\n• Hybrid models combining multiple approaches\n\nAll pricing is transparent with detailed breakdowns and no hidden fees. We provide detailed estimates during our free consultation phase.`
        },
        {
          question: 'What is your typical project timeline?',
          answer: `Project timelines vary based on complexity and scope:\n\n• Quick wins & assessments: 2-4 weeks\n• Small to medium projects: 1-3 months\n• Large implementations: 3-6 months\n• Enterprise transformations: 6-18 months\n\nWe provide detailed project timelines with milestones during the planning phase. Our agile approach allows for adjustments while maintaining overall timeline commitments.`
        },
        {
          question: 'What information do you need to provide an accurate quote?',
          answer: `To provide the most accurate quote, we typically need:\n\n• Business objectives and success criteria\n• Current technology landscape and constraints\n• Project scope and specific requirements\n• Timeline expectations and critical deadlines\n• Budget parameters and approval process\n• Team structure and stakeholder involvement\n\nOur consultation process is designed to gather this information efficiently while providing immediate value and insights.`
        }
      ]
    },
    {
      title: 'Getting Started',
      icon: 'Rocket',
      questions: [
        {
          question: 'How do I schedule a consultation?',
          answer: `Scheduling a consultation is easy and can be done through multiple channels:\n\n• Fill out our consultation form above\n• Call us directly at (555) 123-4567\n• Use our live chat feature for immediate scheduling\n• Email us at hello@corpedgepro.com\n• Visit one of our office locations\n\nWe confirm all consultations within 2 hours and provide a preparation guide to maximize the value of our discussion.`
        },
        {
          question: 'What happens during the initial consultation?',
          answer: `Our initial consultation is designed to provide immediate value:\n\n• Business needs assessment and goal alignment\n• Current state analysis and opportunity identification\n• Strategic recommendations and approach options\n• Resource requirements and timeline discussion\n• Next steps planning and proposal outline\n• Q&A session for any specific concerns\n\nThe consultation is free, typically lasts 30-60 minutes, and results in actionable insights regardless of whether you proceed with our services.`
        },
        {
          question: 'What should I prepare for our first meeting?',
          answer: `To maximize the value of our consultation, please prepare:\n\n• Overview of your business goals and challenges\n• Current technology stack and systems inventory\n• Key stakeholders and decision-making process\n• Budget parameters and timeline expectations\n• Any existing documentation or previous assessments\n• Specific questions or concerns you'd like addressed\n\nDon't worry if you don't have everything – we're experts at working with incomplete information and helping you identify what's most important.`
        }
      ]
    }
  ];

  const toggleItem = (categoryIndex, questionIndex) => {
    const itemKey = `${categoryIndex}-${questionIndex}`;
    const newOpenItems = new Set(openItems);
    
    if (newOpenItems?.has(itemKey)) {
      newOpenItems?.delete(itemKey);
    } else {
      newOpenItems?.add(itemKey);
    }
    
    setOpenItems(newOpenItems);
  };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get instant answers to common questions about our services, process, and how we can help accelerate your business growth.
          </p>
        </div>

        <div className="space-y-8">
          {faqCategories?.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-card rounded-2xl border border-border overflow-hidden">
              {/* Category Header */}
              <div className="bg-primary/5 p-6 border-b border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <Icon name={category?.icon} size={20} color="white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{category?.title}</h3>
                </div>
              </div>

              {/* Questions */}
              <div className="divide-y divide-border">
                {category?.questions?.map((item, questionIndex) => {
                  const itemKey = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openItems?.has(itemKey);

                  return (
                    <div key={questionIndex}>
                      <button
                        onClick={() => toggleItem(categoryIndex, questionIndex)}
                        className="w-full p-6 text-left hover:bg-surface/50 transition-colors focus:outline-none focus:bg-surface/50"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-medium text-foreground pr-4">
                            {item?.question}
                          </h4>
                          <div className={`flex-shrink-0 transition-transform duration-200 ${
                            isOpen ? 'transform rotate-180' : ''
                          }`}>
                            <Icon name="ChevronDown" size={20} className="text-muted-foreground" />
                          </div>
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6 animate-fade-in">
                          <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                            {item?.answer}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-16 text-center">
          <div className="bg-card rounded-2xl p-8 border border-border">
            <div className="max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="MessageSquare" size={32} className="text-primary" />
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Still Have Questions?
              </h3>
              
              <p className="text-muted-foreground mb-8">
                Can't find the answer you're looking for? Our expert team is ready to provide personalized answers to your specific questions and business needs.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+15551234567"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  <Icon name="Phone" size={18} className="mr-2" />
                  Call (555) 123-4567
                </a>
                
                <a
                  href="mailto:hello@corpedgepro.com"
                  className="inline-flex items-center justify-center px-6 py-3 border border-border text-foreground rounded-lg hover:bg-surface transition-colors font-medium"
                >
                  <Icon name="Mail" size={18} className="mr-2" />
                  Email Our Team
                </a>
              </div>

              <p className="text-sm text-muted-foreground mt-4">
                Average response time: Under 2 hours during business hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;