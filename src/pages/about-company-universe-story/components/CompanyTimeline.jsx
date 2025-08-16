import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CompanyTimeline = () => {
  const [activeYear, setActiveYear] = useState(2024);

  const timelineData = [
    {
      year: 2018,
      title: "Foundation & Vision",
      description: "CorpEdge Pro was founded with a mission to bridge the gap between enterprise reliability and startup agility. Started with 3 passionate professionals in a shared workspace.",
      metrics: "3 Team Members, 5 Initial Clients",
      icon: "Rocket",
      color: "from-blue-500 to-purple-600"
    },
    {
      year: 2019,
      title: "First Major Breakthrough",
      description: "Secured our first enterprise client and developed our signature methodology for digital transformation. Expanded team to 12 professionals across multiple disciplines.",
      metrics: "12 Team Members, 25 Active Clients",
      icon: "TrendingUp",
      color: "from-green-500 to-blue-600"
    },
    {
      year: 2020,
      title: "Pandemic Pivot & Growth",
      description: "Rapidly adapted to remote-first operations and helped 100+ businesses transition to digital-first strategies during the global pandemic.",
      metrics: "25 Team Members, 100+ Clients Served",
      icon: "Shield",
      color: "from-orange-500 to-red-600"
    },
    {
      year: 2021,
      title: "Industry Recognition",
      description: "Received \'Best Digital Transformation Partner\' award and established strategic partnerships with leading technology providers.",
      metrics: "40 Team Members, 200+ Projects Completed",
      icon: "Award",
      color: "from-purple-500 to-pink-600"
    },
    {
      year: 2022,
      title: "Global Expansion",
      description: "Opened offices in three major cities and launched our proprietary client success platform. Achieved 98% client retention rate.",
      metrics: "65 Team Members, 3 Office Locations",
      icon: "Globe",
      color: "from-cyan-500 to-blue-600"
    },
    {
      year: 2023,
      title: "Innovation Leadership",
      description: "Launched AI-powered business intelligence solutions and became a certified partner with major cloud providers. Established innovation lab.",
      metrics: "85 Team Members, 500+ Successful Projects",
      icon: "Brain",
      color: "from-indigo-500 to-purple-600"
    },
    {
      year: 2024,
      title: "Future-Ready Excellence",
      description: "Celebrating 6 years of transforming businesses with cutting-edge solutions. Leading the industry in sustainable digital practices and client success.",
      metrics: "100+ Team Members, 1000+ Clients Transformed",
      icon: "Zap",
      color: "from-emerald-500 to-teal-600"
    }
  ];

  return (
    <div className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Our Journey</h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            From a small team with big dreams to an industry-leading digital transformation partner. 
            Explore the milestones that shaped our story.
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent transform -translate-y-1/2"></div>
            
            {/* Timeline Points */}
            <div className="flex justify-between items-center relative">
              {timelineData?.map((item, index) => (
                <div key={item?.year} className="flex flex-col items-center">
                  <button
                    onClick={() => setActiveYear(item?.year)}
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-executive mb-4 ${
                      activeYear === item?.year
                        ? 'bg-primary text-white executive-shadow-lg scale-110'
                        : 'bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white'
                    }`}
                  >
                    <Icon name={item?.icon} size={24} />
                  </button>
                  <span className={`text-sm font-semibold ${
                    activeYear === item?.year ? 'text-primary' : 'text-text-secondary'
                  }`}>
                    {item?.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Timeline Content */}
          <div className="mt-12">
            {timelineData?.map((item) => (
              <div
                key={item?.year}
                className={`transition-all duration-500 ${
                  activeYear === item?.year ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4 absolute'
                }`}
              >
                {activeYear === item?.year && (
                  <div className="bg-white rounded-2xl p-8 executive-shadow-lg">
                    <div className="flex items-start space-x-6">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item?.color} flex items-center justify-center flex-shrink-0`}>
                        <Icon name={item?.icon} size={32} color="white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 mb-4">
                          <h3 className="text-2xl font-bold text-primary">{item?.year}</h3>
                          <span className="text-lg font-semibold text-text-primary">{item?.title}</span>
                        </div>
                        <p className="text-text-secondary mb-4 leading-relaxed">{item?.description}</p>
                        <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-lg">
                          <Icon name="BarChart3" size={16} />
                          <span className="font-medium">{item?.metrics}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-8">
          {timelineData?.map((item, index) => (
            <div key={item?.year} className="relative">
              {index !== timelineData?.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-full bg-gradient-to-b from-primary to-secondary"></div>
              )}
              <div className="flex items-start space-x-4">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item?.color} flex items-center justify-center flex-shrink-0 relative z-10`}>
                  <Icon name={item?.icon} size={24} color="white" />
                </div>
                <div className="flex-1 bg-white rounded-xl p-6 executive-shadow">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-xl font-bold text-primary">{item?.year}</span>
                    <h3 className="text-lg font-semibold text-text-primary">{item?.title}</h3>
                  </div>
                  <p className="text-text-secondary mb-4">{item?.description}</p>
                  <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-3 py-2 rounded-lg text-sm">
                    <Icon name="BarChart3" size={14} />
                    <span className="font-medium">{item?.metrics}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyTimeline;