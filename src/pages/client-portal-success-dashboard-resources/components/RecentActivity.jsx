import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: "milestone",
      title: "Milestone Completed",
      description: "User Interface Design phase completed for E-commerce Platform",
      timestamp: "2 hours ago",
      icon: "CheckCircle",
      iconColor: "text-success",
      iconBg: "bg-success/10",
      user: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face"
      }
    },
    {
      id: 2,
      type: "message",
      title: "New Message",
      description: "Project manager shared updated timeline for Cloud Migration",
      timestamp: "4 hours ago",
      icon: "MessageSquare",
      iconColor: "text-primary",
      iconBg: "bg-primary/10",
      user: {
        name: "Michael Chen",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
      }
    },
    {
      id: 3,
      type: "document",
      title: "Document Uploaded",
      description: "Technical specifications document added to Digital Transformation project",
      timestamp: "6 hours ago",
      icon: "FileText",
      iconColor: "text-accent",
      iconBg: "bg-accent/10",
      user: {
        name: "Emily Rodriguez",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face"
      }
    },
    {
      id: 4,
      type: "meeting",
      title: "Meeting Scheduled",
      description: "Weekly review meeting scheduled for tomorrow at 2:00 PM",
      timestamp: "8 hours ago",
      icon: "Calendar",
      iconColor: "text-warning",
      iconBg: "bg-warning/10",
      user: {
        name: "David Park",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
      }
    },
    {
      id: 5,
      type: "approval",
      title: "Approval Required",
      description: "Design mockups ready for client review and approval",
      timestamp: "1 day ago",
      icon: "Clock",
      iconColor: "text-error",
      iconBg: "bg-error/10",
      user: {
        name: "Lisa Thompson",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=face"
      }
    }
  ];

  return (
    <div className="bg-card rounded-xl border border-border executive-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
          <button className="text-primary hover:text-primary/80 text-sm font-medium transition-executive">
            View All
          </button>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities?.map((activity, index) => (
            <div key={activity?.id} className="flex items-start gap-4">
              <div className={`w-10 h-10 ${activity?.iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <Icon name={activity?.icon} size={18} className={activity?.iconColor} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground text-sm">{activity?.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {activity?.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <img
                        src={activity?.user?.avatar}
                        alt={activity?.user?.name}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <span className="text-xs text-text-secondary">{activity?.user?.name}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{activity?.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {activity?.type === 'approval' && (
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-success text-success-foreground rounded-md text-xs font-medium hover:bg-success/90 transition-executive">
                    Approve
                  </button>
                  <button className="px-3 py-1 bg-muted text-muted-foreground rounded-md text-xs font-medium hover:bg-muted/80 transition-executive">
                    Review
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;