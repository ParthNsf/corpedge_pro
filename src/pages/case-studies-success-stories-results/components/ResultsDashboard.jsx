import React from 'react';
import Icon from '../../../components/AppIcon';

const ResultsDashboard = ({ aggregatedResults }) => {
  const metrics = [
    {
      icon: 'TrendingUp',
      label: 'Average Efficiency Improvement',
      value: aggregatedResults?.averageEfficiency,
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      icon: 'DollarSign',
      label: 'Total Cost Savings',
      value: aggregatedResults?.totalSavings,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: 'Clock',
      label: 'Average Project Duration',
      value: aggregatedResults?.averageDuration,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      icon: 'Users',
      label: 'Clients Served',
      value: aggregatedResults?.clientsServed,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      icon: 'Award',
      label: 'Success Rate',
      value: aggregatedResults?.successRate,
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      icon: 'Repeat',
      label: 'Client Retention',
      value: aggregatedResults?.retentionRate,
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-8 mb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Results Dashboard
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Aggregated outcomes across all our client projects, demonstrating consistent value delivery and measurable business impact.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics?.map((metric, index) => (
          <div
            key={index}
            className="relative p-6 bg-background border border-border rounded-xl hover-lift transition-executive group"
          >
            {/* Icon */}
            <div className={`w-12 h-12 ${metric?.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-executive`}>
              <Icon name={metric?.icon} size={24} className={metric?.color} />
            </div>

            {/* Content */}
            <div>
              <div className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-executive">
                {metric?.value}
              </div>
              <div className="text-sm text-muted-foreground leading-relaxed">
                {metric?.label}
              </div>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-executive rounded-xl pointer-events-none" />
          </div>
        ))}
      </div>
      {/* Additional Stats */}
      <div className="mt-8 pt-8 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-primary mb-1">
              {aggregatedResults?.totalProjects}
            </div>
            <div className="text-sm text-muted-foreground">
              Projects Completed
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-secondary mb-1">
              {aggregatedResults?.industriesServed}
            </div>
            <div className="text-sm text-muted-foreground">
              Industries Served
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent mb-1">
              {aggregatedResults?.averageTeamSize}
            </div>
            <div className="text-sm text-muted-foreground">
              Average Team Size
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-success mb-1">
              {aggregatedResults?.onTimeDelivery}
            </div>
            <div className="text-sm text-muted-foreground">
              On-Time Delivery
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;