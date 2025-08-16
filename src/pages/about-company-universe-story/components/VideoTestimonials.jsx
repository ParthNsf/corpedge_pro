import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const VideoTestimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(null);

  const testimonials = [
    {
      id: 1,
      type: 'client',
      name: 'Michael Rodriguez',
      title: 'CEO, TechFlow Solutions',
      company: 'TechFlow Solutions',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop',
      duration: '2:45',
      quote: `CorpEdge Pro transformed our entire digital infrastructure. Their team didn't just deliver a solution—they became true partners in our growth journey.`,
      fullTestimonial: `When we first approached CorpEdge Pro, we were struggling with outdated systems that were holding back our growth. Their team took the time to understand not just our technical needs, but our business goals.\n\nThe transformation they delivered exceeded our expectations. Our operational efficiency improved by 40%, and we've seen a 60% increase in customer satisfaction. But what impressed me most was their ongoing partnership approach—they're still with us, helping us scale and adapt.\n\nI've worked with many consulting firms, but CorpEdge Pro stands out for their combination of technical excellence and genuine care for client success.`,
      metrics: ['40% efficiency improvement', '60% customer satisfaction increase', '18-month partnership'],
      videoId: 'client-testimonial-1'
    },
    {
      id: 2,
      type: 'employee',
      name: 'Sarah Kim',
      title: 'Senior UX Designer',
      company: 'CorpEdge Pro',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
      duration: '3:12',
      quote: `The culture here is unlike anywhere I've worked. We're not just designing interfaces—we're solving real business problems and seeing the impact firsthand.`,fullTestimonial: `I joined CorpEdge Pro two years ago, and it's been the most rewarding experience of my career. The collaborative environment here is incredible—designers, developers, and strategists work as one integrated team.\n\nWhat I love most is the direct connection to client impact. I can see how my design decisions translate into real business results. The company invests heavily in our growth, and I've had opportunities to lead major initiatives and mentor junior designers.\n\nThe work-life balance is genuine, not just a buzzword. Flexible hours and remote work options let me do my best work while being present for my family.`,
      metrics: ['2 years tenure', '5 major projects led', '3 team members mentored'],
      videoId: 'employee-testimonial-1'
    },
    {
      id: 3,
      type: 'client',name: 'Dr. Jennifer Park',title: 'CTO, HealthTech Innovations',company: 'HealthTech Innovations',image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face',thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop',duration: '2:28',
      quote: `Their technical expertise is matched only by their ability to translate complex requirements into elegant solutions that our users love.`,
      fullTestimonial: `As a CTO in the healthcare space, I need partners who understand both cutting-edge technology and regulatory compliance. CorpEdge Pro delivered on both fronts beautifully.\n\nThey built us a patient management platform that not only meets all HIPAA requirements but also provides an intuitive experience for both our staff and patients. The system has reduced our administrative overhead by 35% while improving patient satisfaction scores.\n\nWhat sets them apart is their proactive approach to problem-solving and their commitment to staying current with industry best practices. They're not just vendors—they're strategic technology partners.`,
      metrics: ['35% admin overhead reduction', '95% patient satisfaction', 'HIPAA compliant'],
      videoId: 'client-testimonial-2'
    },
    {
      id: 4,
      type: 'employee',name: 'Marcus Thompson',title: 'Lead Developer',company: 'CorpEdge Pro',image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',thumbnail: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&h=400&fit=crop',duration: '2:56',
      quote: `The technical challenges here keep me engaged, and the learning opportunities are endless. Plus, seeing our code make a real difference for clients is incredibly motivating.`,
      fullTestimonial: `I've been with CorpEdge Pro for three years, and the growth opportunities have been exceptional. I started as a mid-level developer and now lead a team of eight engineers across multiple client projects.\n\nThe technical stack here is always evolving—we work with the latest technologies and have the freedom to propose and implement innovative solutions. The code review culture is strong, and I've learned more in three years here than in my previous five years combined.\n\nWhat really motivates me is the direct client interaction. We're not just building features in isolation—we understand the business impact and can see how our work drives real results.`,
      metrics: ['3 years growth trajectory', '8 team members led', '20+ projects delivered'],
      videoId: 'employee-testimonial-2'
    }
  ];

  const clientTestimonials = testimonials?.filter(t => t?.type === 'client');
  const employeeTestimonials = testimonials?.filter(t => t?.type === 'employee');

  const openTestimonial = (testimonial) => {
    setActiveTestimonial(testimonial);
  };

  const closeTestimonial = () => {
    setActiveTestimonial(null);
  };

  return (
    <div className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Hear From Our Community</h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Real stories from clients who've transformed their businesses and team members 
            who've grown their careers with CorpEdge Pro.
          </p>
        </div>

        {/* Client Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8 flex items-center space-x-2">
            <Icon name="Building2" size={24} />
            <span>Client Success Stories</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {clientTestimonials?.map((testimonial) => (
              <div key={testimonial?.id} className="bg-white rounded-2xl overflow-hidden executive-shadow hover-lift">
                <div className="relative">
                  <Image
                    src={testimonial?.thumbnail}
                    alt={`${testimonial?.name} testimonial`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button
                      onClick={() => openTestimonial(testimonial)}
                      className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-executive group"
                    >
                      <Icon name="Play" size={24} className="text-primary ml-1 group-hover:scale-110 transition-executive" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {testimonial?.duration}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <Image
                      src={testimonial?.image}
                      alt={testimonial?.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div>
                      <h4 className="font-semibold text-primary">{testimonial?.name}</h4>
                      <p className="text-sm text-secondary">{testimonial?.title}</p>
                      <p className="text-sm text-text-secondary">{testimonial?.company}</p>
                    </div>
                  </div>
                  
                  <blockquote className="text-text-secondary italic mb-4">
                    "{testimonial?.quote}"
                  </blockquote>
                  
                  <div className="flex flex-wrap gap-2">
                    {testimonial?.metrics?.map((metric, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Employee Testimonials */}
        <div>
          <h3 className="text-2xl font-bold text-primary mb-8 flex items-center space-x-2">
            <Icon name="Users" size={24} />
            <span>Team Member Experiences</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {employeeTestimonials?.map((testimonial) => (
              <div key={testimonial?.id} className="bg-white rounded-2xl overflow-hidden executive-shadow hover-lift">
                <div className="relative">
                  <Image
                    src={testimonial?.thumbnail}
                    alt={`${testimonial?.name} testimonial`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button
                      onClick={() => openTestimonial(testimonial)}
                      className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-executive group"
                    >
                      <Icon name="Play" size={24} className="text-primary ml-1 group-hover:scale-110 transition-executive" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {testimonial?.duration}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <Image
                      src={testimonial?.image}
                      alt={testimonial?.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div>
                      <h4 className="font-semibold text-primary">{testimonial?.name}</h4>
                      <p className="text-sm text-secondary">{testimonial?.title}</p>
                      <p className="text-sm text-text-secondary">{testimonial?.company}</p>
                    </div>
                  </div>
                  
                  <blockquote className="text-text-secondary italic mb-4">
                    "{testimonial?.quote}"
                  </blockquote>
                  
                  <div className="flex flex-wrap gap-2">
                    {testimonial?.metrics?.map((metric, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Modal */}
        {activeTestimonial && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <Image
                      src={activeTestimonial?.image}
                      alt={activeTestimonial?.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-primary">{activeTestimonial?.name}</h3>
                      <p className="text-secondary font-medium">{activeTestimonial?.title}</p>
                      <p className="text-text-secondary">{activeTestimonial?.company}</p>
                    </div>
                  </div>
                  <button
                    onClick={closeTestimonial}
                    className="w-10 h-10 bg-surface rounded-full flex items-center justify-center hover:bg-primary/10 transition-executive"
                  >
                    <Icon name="X" size={20} className="text-text-secondary" />
                  </button>
                </div>

                {/* Video Placeholder */}
                <div className="bg-gray-900 rounded-xl mb-6 relative aspect-video flex items-center justify-center">
                  <div className="text-center text-white">
                    <Icon name="Play" size={48} className="mx-auto mb-4 opacity-70" />
                    <p className="text-lg font-medium">Video Testimonial</p>
                    <p className="text-sm opacity-70">Duration: {activeTestimonial?.duration}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Full Testimonial</h4>
                    <p className="text-text-secondary leading-relaxed whitespace-pre-line">
                      {activeTestimonial?.fullTestimonial}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-primary mb-3">Key Results</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeTestimonial?.metrics?.map((metric, index) => (
                        <span
                          key={index}
                          className={`px-3 py-2 rounded-full text-sm font-medium ${
                            activeTestimonial?.type === 'client' ?'bg-success/10 text-success' :'bg-primary/10 text-primary'
                          }`}
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoTestimonials;