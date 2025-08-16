import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceMetrics = () => {
  const monthlyData = [
    { month: 'Jan', projects: 8, completed: 6, revenue: 125000 },
    { month: 'Feb', projects: 12, completed: 9, revenue: 180000 },
    { month: 'Mar', projects: 15, completed: 12, revenue: 220000 },
    { month: 'Apr', projects: 18, completed: 14, revenue: 285000 },
    { month: 'May', projects: 22, completed: 18, revenue: 340000 },
    { month: 'Jun', projects: 25, completed: 21, revenue: 395000 }
  ];

  const roiData = [
    { quarter: 'Q1 2024', roi: 180 },
    { quarter: 'Q2 2024', roi: 220 },
    { quarter: 'Q3 2024', roi: 265 },
    { quarter: 'Q4 2024', roi: 284 }
  ];

  const serviceDistribution = [
    { name: 'Digital Transformation', value: 35, color: '#1e3a8a' },
    { name: 'Cloud Migration', value: 25, color: '#3b82f6' },
    { name: 'Web Development', value: 20, color: '#0ea5e9' },
    { name: 'Consulting', value: 12, color: '#059669' },
    { name: 'Support', value: 8, color: '#d97706' }
  ];

  const kpiMetrics = [
    {
      title: "Client Satisfaction",
      value: "98.5%",
      change: "+2.3%",
      trend: "up",
      icon: "Heart",
      description: "Based on latest survey"
    },
    {
      title: "Project Success Rate",
      value: "94.2%",
      change: "+1.8%",
      trend: "up",
      icon: "Target",
      description: "On-time & on-budget delivery"
    },
    {
      title: "Average Response Time",
      value: "2.4h",
      change: "-0.6h",
      trend: "up",
      icon: "Clock",
      description: "Support ticket resolution"
    },
    {
      title: "Team Utilization",
      value: "87%",
      change: "+5%",
      trend: "up",
      icon: "Users",
      description: "Resource optimization"
    }
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiMetrics?.map((metric, index) => (
          <div key={index} className="bg-card rounded-lg p-4 border border-border executive-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={metric?.icon} size={20} className="text-primary" />
              </div>
              <div className="flex items-center gap-1 text-success text-sm">
                <Icon name="ArrowUp" size={14} />
                <span>{metric?.change}</span>
              </div>
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-foreground">{metric?.value}</h3>
              <p className="text-sm font-medium text-text-secondary">{metric?.title}</p>
              <p className="text-xs text-muted-foreground">{metric?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Monthly Performance Chart */}
        <div className="bg-card rounded-xl border border-border executive-shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Monthly Performance</h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-muted-foreground">Completed</span>
              </div>
            </div>
          </div>
          <div className="w-full h-64" aria-label="Monthly Performance Bar Chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Bar dataKey="projects" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ROI Trend Chart */}
        <div className="bg-card rounded-xl border border-border executive-shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">ROI Trend</h3>
            <span className="text-sm text-muted-foreground">Quarterly Growth</span>
          </div>
          <div className="w-full h-64" aria-label="ROI Trend Line Chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={roiData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="quarter" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="roi" 
                  stroke="#0ea5e9" 
                  strokeWidth={3}
                  dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#0ea5e9', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Service Distribution */}
      <div className="bg-card rounded-xl border border-border executive-shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Service Distribution</h3>
          <span className="text-sm text-muted-foreground">Current Portfolio</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="w-full h-64" aria-label="Service Distribution Pie Chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {serviceDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            {serviceDistribution?.map((service, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: service?.color }}
                  ></div>
                  <span className="text-sm font-medium text-foreground">{service?.name}</span>
                </div>
                <span className="text-sm font-semibold text-foreground">{service?.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMetrics;