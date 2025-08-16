import React from 'react';
import Icon from '../../../components/AppIcon';

const DashboardStats = () => {
  const stats = [
    {
      id: 1,
      title: "Active Projects",
      value: "12",
      change: "+2 this month",
      trend: "up",
      icon: "Briefcase",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      id: 2,
      title: "Completed Milestones",
      value: "47",
      change: "+8 this week",
      trend: "up",
      icon: "CheckCircle",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      id: 3,
      title: "Total ROI",
      value: "284%",
      change: "+12% vs last quarter",
      trend: "up",
      icon: "TrendingUp",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      id: 4,
      title: "Team Members",
      value: "8",
      change: "Across all projects",
      trend: "neutral",
      icon: "Users",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-card rounded-xl p-6 border border-border executive-shadow hover-lift transition-executive"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat?.bgColor} rounded-lg flex items-center justify-center`}>
              <Icon name={stat?.icon} size={24} className={stat?.color} />
            </div>
            {stat?.trend === 'up' && (
              <Icon name="ArrowUp" size={16} className="text-success" />
            )}
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-foreground">{stat?.value}</h3>
            <p className="text-sm font-medium text-text-secondary">{stat?.title}</p>
            <p className="text-xs text-muted-foreground">{stat?.change}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;