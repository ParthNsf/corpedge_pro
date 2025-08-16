import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DayInTheLife = () => {
  const [selectedRole, setSelectedRole] = useState('developer');

  const roles = [
    {
      id: 'developer',
      title: 'Senior Developer',
      name: 'Alex Kumar',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      icon: 'Code',
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 'designer',
      title: 'UX Designer',
      name: 'Maria Santos',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      icon: 'Palette',
      color: 'from-pink-500 to-rose-600'
    },
    {
      id: 'manager',
      title: 'Project Manager',
      name: 'David Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      icon: 'Users',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'strategist',
      title: 'Business Strategist',
      name: 'Jennifer Park',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
      icon: 'TrendingUp',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const schedules = {
    developer: [
      {
        time: '9:00 AM',
        activity: 'Morning Standup',
        description: 'Team sync on daily goals and blockers',
        icon: 'Users',
        type: 'meeting'
      },
      {
        time: '9:30 AM',
        activity: 'Code Review',
        description: 'Reviewing pull requests from team members',
        icon: 'GitPullRequest',
        type: 'collaboration'
      },
      {
        time: '10:30 AM',
        activity: 'Feature Development',
        description: 'Building new API endpoints for client dashboard',
        icon: 'Code',
        type: 'focus'
      },
      {
        time: '12:30 PM',
        activity: 'Lunch & Learn',
        description: 'Team presentation on new React patterns',
        icon: 'BookOpen',
        type: 'learning'
      },
      {
        time: '2:00 PM',
        activity: 'Client Demo Prep',
        description: 'Preparing demo environment for client presentation',
        icon: 'Monitor',
        type: 'client'
      },
      {
        time: '3:30 PM',
        activity: 'Architecture Discussion',
        description: 'Planning scalability improvements with senior team',
        icon: 'Building',
        type: 'planning'
      },
      {
        time: '4:30 PM',
        activity: 'Bug Fixes & Testing',
        description: 'Addressing QA feedback and writing unit tests',
        icon: 'Bug',
        type: 'quality'
      },
      {
        time: '5:30 PM',
        activity: 'Knowledge Sharing',
        description: 'Documenting solutions for team knowledge base',
        icon: 'FileText',
        type: 'documentation'
      }
    ],
    designer: [
      {
        time: '9:00 AM',
        activity: 'Design Review',
        description: 'Reviewing yesterday\'s design iterations with feedback',
        icon: 'Eye',
        type: 'review'
      },
      {
        time: '10:00 AM',
        activity: 'User Research Analysis',
        description: 'Analyzing user feedback from recent usability tests',
        icon: 'Search',
        type: 'research'
      },
      {
        time: '11:30 AM',
        activity: 'Wireframe Creation',
        description: 'Creating low-fidelity wireframes for new feature',
        icon: 'Layout',
        type: 'design'
      },
      {
        time: '1:00 PM',
        activity: 'Cross-team Collaboration',
        description: 'Working with developers on implementation feasibility',
        icon: 'Users',
        type: 'collaboration'
      },
      {
        time: '2:30 PM',
        activity: 'High-Fidelity Mockups',
        description: 'Creating detailed visual designs in Figma',
        icon: 'Palette',
        type: 'design'
      },
      {
        time: '4:00 PM',
        activity: 'Client Presentation',
        description: 'Presenting design concepts to client stakeholders',
        icon: 'Presentation',
        type: 'client'
      },
      {
        time: '5:00 PM',
        activity: 'Design System Updates',
        description: 'Updating component library with new patterns',
        icon: 'Layers',
        type: 'system'
      },
      {
        time: '5:30 PM',
        activity: 'Creative Inspiration',
        description: 'Exploring design trends and building mood boards',
        icon: 'Lightbulb',
        type: 'inspiration'
      }
    ],
    manager: [
      {
        time: '8:30 AM',
        activity: 'Project Status Review',
        description: 'Reviewing project dashboards and milestone progress',
        icon: 'BarChart3',
        type: 'planning'
      },
      {
        time: '9:30 AM',
        activity: 'Team Standups',
        description: 'Facilitating daily standups across multiple teams',
        icon: 'Users',
        type: 'meeting'
      },
      {
        time: '10:30 AM',
        activity: 'Client Check-in',
        description: 'Weekly status call with key client stakeholders',
        icon: 'Phone',
        type: 'client'
      },
      {
        time: '11:30 AM',
        activity: 'Resource Planning',
        description: 'Allocating team members to upcoming projects',
        icon: 'Calendar',
        type: 'planning'
      },
      {
        time: '1:00 PM',
        activity: 'Risk Assessment',
        description: 'Identifying and mitigating potential project risks',
        icon: 'AlertTriangle',
        type: 'analysis'
      },
      {
        time: '2:30 PM',
        activity: 'Stakeholder Meeting',
        description: 'Aligning on project priorities with leadership team',
        icon: 'Target',
        type: 'strategy'
      },
      {
        time: '4:00 PM',
        activity: 'Team Development',
        description: 'One-on-one meetings with team members',
        icon: 'UserCheck',
        type: 'development'
      },
      {
        time: '5:00 PM',
        activity: 'Process Improvement',
        description: 'Reviewing and optimizing project workflows',
        icon: 'Settings',
        type: 'optimization'
      }
    ],
    strategist: [
      {
        time: '9:00 AM',
        activity: 'Market Research',
        description: 'Analyzing industry trends and competitive landscape',
        icon: 'TrendingUp',
        type: 'research'
      },
      {
        time: '10:30 AM',
        activity: 'Data Analysis',
        description: 'Reviewing client performance metrics and KPIs',
        icon: 'BarChart',
        type: 'analysis'
      },
      {
        time: '12:00 PM',
        activity: 'Strategy Workshop',
        description: 'Collaborative session on client growth opportunities',
        icon: 'Lightbulb',
        type: 'workshop'
      },
      {
        time: '2:00 PM',
        activity: 'Client Strategy Call',
        description: 'Presenting strategic recommendations to C-suite',
        icon: 'Presentation',
        type: 'client'
      },
      {
        time: '3:30 PM',
        activity: 'ROI Modeling',
        description: 'Building financial models for proposed initiatives',
        icon: 'Calculator',
        type: 'modeling'
      },
      {
        time: '4:30 PM',
        activity: 'Cross-functional Alignment',
        description: 'Ensuring strategy aligns with technical capabilities',
        icon: 'Target',
        type: 'alignment'
      },
      {
        time: '5:30 PM',
        activity: 'Industry Networking',
        description: 'Attending virtual industry events and webinars',
        icon: 'Network',
        type: 'networking'
      },
      {
        time: '6:00 PM',
        activity: 'Strategic Planning',
        description: 'Long-term planning for client success initiatives',
        icon: 'Map',
        type: 'planning'
      }
    ]
  };

  const getActivityTypeColor = (type) => {
    const colors = {
      meeting: 'bg-blue-100 text-blue-700',
      collaboration: 'bg-green-100 text-green-700',
      focus: 'bg-purple-100 text-purple-700',
      learning: 'bg-orange-100 text-orange-700',
      client: 'bg-red-100 text-red-700',
      planning: 'bg-indigo-100 text-indigo-700',
      quality: 'bg-yellow-100 text-yellow-700',
      documentation: 'bg-gray-100 text-gray-700',
      review: 'bg-pink-100 text-pink-700',
      research: 'bg-cyan-100 text-cyan-700',
      design: 'bg-violet-100 text-violet-700',
      system: 'bg-emerald-100 text-emerald-700',
      inspiration: 'bg-rose-100 text-rose-700',
      analysis: 'bg-amber-100 text-amber-700',
      strategy: 'bg-teal-100 text-teal-700',
      development: 'bg-lime-100 text-lime-700',
      optimization: 'bg-slate-100 text-slate-700',
      workshop: 'bg-fuchsia-100 text-fuchsia-700',
      modeling: 'bg-sky-100 text-sky-700',
      alignment: 'bg-stone-100 text-stone-700',
      networking: 'bg-zinc-100 text-zinc-700'
    };
    return colors?.[type] || 'bg-gray-100 text-gray-700';
  };

  const selectedRoleData = roles?.find(role => role?.id === selectedRole);
  const currentSchedule = schedules?.[selectedRole];

  return (
    <div className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">A Day in the Life</h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Curious about what it's really like to work at CorpEdge Pro? Explore a typical day 
            for different roles and see how our team members contribute to client success.
          </p>
        </div>

        {/* Role Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {roles?.map((role) => (
            <button
              key={role?.id}
              onClick={() => setSelectedRole(role?.id)}
              className={`flex items-center space-x-3 px-6 py-4 rounded-2xl font-medium transition-executive ${
                selectedRole === role?.id
                  ? 'bg-white text-primary executive-shadow-lg'
                  : 'bg-white/50 text-text-secondary hover:bg-white hover:text-primary'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${role?.color} flex items-center justify-center`}>
                <Icon name={role?.icon} size={18} color="white" />
              </div>
              <div className="text-left">
                <div className="font-semibold">{role?.title}</div>
                <div className="text-sm opacity-75">{role?.name}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Role Profile */}
        <div className="bg-white rounded-2xl p-8 executive-shadow mb-8">
          <div className="flex items-center space-x-6 mb-6">
            <Image
              src={selectedRoleData?.avatar}
              alt={selectedRoleData?.name}
              className="w-20 h-20 rounded-2xl object-cover"
            />
            <div>
              <h3 className="text-2xl font-bold text-primary">{selectedRoleData?.name}</h3>
              <p className="text-lg text-secondary font-semibold">{selectedRoleData?.title}</p>
              <p className="text-text-secondary mt-2">
                Follow along as {selectedRoleData?.name?.split(' ')?.[0]} navigates a typical day, 
                balancing client work, team collaboration, and professional growth.
              </p>
            </div>
          </div>
        </div>

        {/* Daily Schedule */}
        <div className="bg-white rounded-2xl p-8 executive-shadow">
          <h3 className="text-xl font-bold text-primary mb-8 flex items-center space-x-2">
            <Icon name="Clock" size={20} />
            <span>Daily Schedule</span>
          </h3>

          <div className="space-y-6">
            {currentSchedule?.map((item, index) => (
              <div key={index} className="flex items-start space-x-6 group">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-executive">
                    <Icon name={item?.icon} size={20} />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-lg font-semibold text-primary">{item?.activity}</h4>
                      <p className="text-text-secondary">{item?.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-secondary">{item?.time}</div>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${getActivityTypeColor(item?.type)}`}>
                        {item?.type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <div className="bg-accent/5 rounded-xl p-6">
              <h4 className="font-semibold text-primary mb-3 flex items-center space-x-2">
                <Icon name="Heart" size={18} />
                <span>What Makes This Role Special</span>
              </h4>
              <p className="text-text-secondary">
                {selectedRole === 'developer' && "Developers at CorpEdge Pro work on cutting-edge projects with the latest technologies, collaborate closely with design and strategy teams, and have opportunities to lead technical initiatives that directly impact client success."}
                {selectedRole === 'designer' && "Designers shape user experiences that drive business results, work with real user data and feedback, and collaborate across disciplines to ensure designs are both beautiful and functional."}
                {selectedRole === 'manager' && "Project Managers orchestrate complex initiatives, build strong relationships with clients and team members, and have the satisfaction of seeing projects come to life from concept to completion."}
                {selectedRole === 'strategist' && "Business Strategists work at the intersection of data and vision, helping clients identify growth opportunities and developing actionable plans that drive measurable business outcomes."}
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-primary mb-4">Ready to Join Our Team?</h3>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            If this day-in-the-life resonates with you, we'd love to hear from you. 
            Explore our current openings and discover your next career opportunity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-executive">
              <Icon name="Briefcase" size={18} />
              <span>View Open Positions</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-surface text-primary px-6 py-3 rounded-xl font-medium hover:bg-primary/5 transition-executive">
              <Icon name="MessageCircle" size={18} />
              <span>Talk to Our Team</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DayInTheLife;