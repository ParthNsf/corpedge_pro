import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommunicationHub = () => {
  const [activeTab, setActiveTab] = useState('messages');

  const messages = [
    {
      id: 1,
      sender: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      role: "Project Manager",
      subject: "Weekly Progress Update - Digital Transformation",
      preview: "Hi team, I wanted to share the latest progress on our digital transformation initiative. We've successfully completed the user research phase and are moving into the design sprint...",
      timestamp: "2 hours ago",
      unread: true,
      priority: "high",
      attachments: 2
    },
    {
      id: 2,
      sender: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      role: "UX Designer",
      subject: "Design Review Feedback",
      preview: "Thank you for the detailed feedback on the wireframes. I\'ve incorporated most of the suggestions and have updated the design files in the shared folder...",
      timestamp: "5 hours ago",
      unread: true,
      priority: "medium",
      attachments: 0
    },
    {
      id: 3,
      sender: "David Park",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      role: "Technical Lead",
      subject: "Cloud Migration Status",
      preview: "The infrastructure setup is progressing well. We\'ve completed the initial server configuration and are now working on the data migration scripts...",
      timestamp: "1 day ago",
      unread: false,
      priority: "medium",
      attachments: 1
    }
  ];

  const meetings = [
    {
      id: 1,
      title: "Weekly Project Review",
      date: "2025-08-17",
      time: "2:00 PM - 3:00 PM",
      type: "recurring",
      attendees: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
      ],
      status: "upcoming",
      location: "Virtual Meeting Room"
    },
    {
      id: 2,
      title: "Design Sprint Planning",
      date: "2025-08-19",
      time: "10:00 AM - 12:00 PM",
      type: "workshop",
      attendees: [
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face"
      ],
      status: "upcoming",
      location: "Conference Room A"
    },
    {
      id: 3,
      title: "Client Presentation",
      date: "2025-08-22",
      time: "3:00 PM - 4:30 PM",
      type: "presentation",
      attendees: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face"
      ],
      status: "upcoming",
      location: "Client Office"
    }
  ];

  const files = [
    {
      id: 1,
      name: "Project_Requirements_v2.pdf",
      size: "2.4 MB",
      type: "pdf",
      uploadedBy: "Michael Chen",
      uploadDate: "2025-08-15",
      shared: true
    },
    {
      id: 2,
      name: "Design_Mockups_Final.fig",
      size: "15.7 MB",
      type: "figma",
      uploadedBy: "Sarah Johnson",
      uploadDate: "2025-08-14",
      shared: false
    },
    {
      id: 3,
      name: "Technical_Specifications.docx",
      size: "1.8 MB",
      type: "doc",
      uploadedBy: "David Park",
      uploadDate: "2025-08-13",
      shared: true
    }
  ];

  const tabs = [
    { id: 'messages', name: 'Messages', icon: 'MessageSquare', count: 3 },
    { id: 'meetings', name: 'Meetings', icon: 'Calendar', count: 3 },
    { id: 'files', name: 'Files', icon: 'Folder', count: 12 }
  ];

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

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf':
        return 'FileText';
      case 'figma':
        return 'Figma';
      case 'doc':
        return 'FileText';
      default:
        return 'File';
    }
  };

  const getMeetingIcon = (type) => {
    switch (type) {
      case 'recurring':
        return 'RotateCcw';
      case 'workshop':
        return 'Users';
      case 'presentation':
        return 'Presentation';
      default:
        return 'Calendar';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border executive-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Communication Hub</h2>
          <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
            New Message
          </Button>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-executive ${
                activeTab === tab?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.name}</span>
              <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs">
                {tab?.count}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            {messages?.map((message) => (
              <div
                key={message?.id}
                className={`p-4 rounded-lg border transition-executive hover:border-primary/20 cursor-pointer ${
                  message?.unread ? 'bg-primary/5 border-primary/10' : 'bg-background border-border'
                }`}
              >
                <div className="flex items-start gap-4">
                  <img
                    src={message?.avatar}
                    alt={message?.sender}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{message?.sender}</h3>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{message?.role}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(message?.priority)}`}>
                          {message?.priority?.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        {message?.attachments > 0 && (
                          <div className="flex items-center gap-1">
                            <Icon name="Paperclip" size={12} />
                            <span>{message?.attachments}</span>
                          </div>
                        )}
                        <span>{message?.timestamp}</span>
                      </div>
                    </div>
                    
                    <h4 className="font-medium text-foreground mb-2">{message?.subject}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-2">{message?.preview}</p>
                    
                    <div className="flex items-center gap-2 mt-3">
                      <Button variant="outline" size="sm" iconName="Reply" iconPosition="left">
                        Reply
                      </Button>
                      <Button variant="ghost" size="sm" iconName="Forward" iconPosition="left">
                        Forward
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Meetings Tab */}
        {activeTab === 'meetings' && (
          <div className="space-y-4">
            {meetings?.map((meeting) => (
              <div
                key={meeting?.id}
                className="p-4 rounded-lg border border-border bg-background hover:border-primary/20 transition-executive"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Icon name={getMeetingIcon(meeting?.type)} size={20} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{meeting?.title}</h3>
                      <p className="text-sm text-muted-foreground">{meeting?.location}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-medium">
                    {meeting?.status?.toUpperCase()}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Icon name="Calendar" size={14} />
                      <span>{new Date(meeting.date)?.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="Clock" size={14} />
                      <span>{meeting?.time}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {meeting?.attendees?.map((avatar, index) => (
                        <img
                          key={index}
                          src={avatar}
                          alt={`Attendee ${index + 1}`}
                          className="w-6 h-6 rounded-full border-2 border-background object-cover"
                        />
                      ))}
                    </div>
                    <Button variant="outline" size="sm" iconName="Video" iconPosition="left">
                      Join
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Files Tab */}
        {activeTab === 'files' && (
          <div className="space-y-4">
            {files?.map((file) => (
              <div
                key={file?.id}
                className="p-4 rounded-lg border border-border bg-background hover:border-primary/20 transition-executive"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={getFileIcon(file?.type)} size={20} className="text-primary" />
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-foreground">{file?.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{file?.size}</span>
                        <span>•</span>
                        <span>Uploaded by {file?.uploadedBy}</span>
                        <span>•</span>
                        <span>{new Date(file.uploadDate)?.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {file?.shared && (
                      <span className="px-2 py-1 bg-success/10 text-success rounded-md text-xs font-medium">
                        Shared
                      </span>
                    )}
                    <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="flex justify-center pt-4">
              <Button variant="outline" iconName="Plus" iconPosition="left">
                Upload File
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunicationHub;