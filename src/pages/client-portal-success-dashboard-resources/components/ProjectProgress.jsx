import React from 'react';
import Icon from '../../../components/AppIcon';

const ProjectProgress = () => {
  const projects = [
    {
      id: 1,
      name: "Digital Transformation Initiative",
      client: "TechCorp Solutions",
      progress: 78,
      status: "On Track",
      dueDate: "2025-09-15",
      team: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
      ],
      priority: "high",
      nextMilestone: "User Testing Phase"
    },
    {
      id: 2,
      name: "Cloud Migration Project",
      client: "Global Enterprises",
      progress: 45,
      status: "In Progress",
      dueDate: "2025-10-30",
      team: [
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face"
      ],
      priority: "medium",
      nextMilestone: "Infrastructure Setup"
    },
    {
      id: 3,
      name: "E-commerce Platform Redesign",
      client: "RetailMax Inc",
      progress: 92,
      status: "Near Completion",
      dueDate: "2025-08-25",
      team: [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=40&h=40&fit=crop&crop=face"
      ],
      priority: "high",
      nextMilestone: "Final Review & Launch"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Track':
        return 'text-success bg-success/10';
      case 'In Progress':
        return 'text-warning bg-warning/10';
      case 'Near Completion':
        return 'text-accent bg-accent/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-error bg-error/10';
      case 'medium':
        return 'text-warning bg-warning/10';
      case 'low':
        return 'text-success bg-success/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border executive-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Active Projects</h2>
          <button className="text-primary hover:text-primary/80 text-sm font-medium transition-executive">
            View All
          </button>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {projects?.map((project) => (
          <div key={project?.id} className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-foreground">{project?.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(project?.priority)}`}>
                    {project?.priority?.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{project?.client}</p>
                <div className="flex items-center gap-4 text-sm text-text-secondary">
                  <div className="flex items-center gap-1">
                    <Icon name="Calendar" size={14} />
                    <span>Due: {new Date(project.dueDate)?.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Target" size={14} />
                    <span>{project?.nextMilestone}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project?.status)}`}>
                  {project?.status}
                </span>
                <div className="flex -space-x-2">
                  {project?.team?.map((avatar, index) => (
                    <img
                      key={index}
                      src={avatar}
                      alt={`Team member ${index + 1}`}
                      className="w-8 h-8 rounded-full border-2 border-background object-cover"
                    />
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium text-foreground">{project?.progress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary rounded-full h-2 transition-all duration-500"
                  style={{ width: `${project?.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectProgress;