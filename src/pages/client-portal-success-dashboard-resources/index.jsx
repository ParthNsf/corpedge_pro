import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import DashboardStats from './components/DashboardStats';
import ProjectProgress from './components/ProjectProgress';
import RecentActivity from './components/RecentActivity';
import PerformanceMetrics from './components/PerformanceMetrics';
import ResourceLibrary from './components/ResourceLibrary';
import CommunicationHub from './components/CommunicationHub';
import BillingInvoicing from './components/BillingInvoicing';

const ClientPortalDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState(null);
  const [notifications, setNotifications] = useState([]);

  // Mock authentication check
  useEffect(() => {
    // Simulate user authentication
    const mockUser = {
      name: "John Anderson",
      email: "john.anderson@techcorp.com",
      company: "TechCorp Solutions",
      role: "Project Manager",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      lastLogin: new Date()?.toISOString(),
      memberSince: "2023-03-15"
    };
    setCurrentUser(mockUser);

    // Mock notifications
    const mockNotifications = [
      {
        id: 1,
        type: "milestone",
        title: "Milestone Completed",
        message: "Digital Transformation Phase 2 completed successfully",
        timestamp: new Date(Date.now() - 3600000),
        read: false
      },
      {
        id: 2,
        type: "message",
        title: "New Message",
        message: "Project manager shared updated timeline",
        timestamp: new Date(Date.now() - 7200000),
        read: false
      },
      {
        id: 3,
        type: "payment",
        title: "Payment Processed",
        message: "Invoice INV-2025-001 payment confirmed",
        timestamp: new Date(Date.now() - 86400000),
        read: true
      }
    ];
    setNotifications(mockNotifications);
  }, []);

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'projects', name: 'Projects', icon: 'Briefcase' },
    { id: 'performance', name: 'Performance', icon: 'BarChart3' },
    { id: 'resources', name: 'Resources', icon: 'BookOpen' },
    { id: 'communication', name: 'Communication', icon: 'MessageSquare' },
    { id: 'billing', name: 'Billing', icon: 'CreditCard' }
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'milestone':
        return 'CheckCircle';
      case 'message':
        return 'MessageSquare';
      case 'payment':
        return 'CreditCard';
      default:
        return 'Bell';
    }
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev?.map(notification => 
        notification?.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Loader2" size={32} className="text-primary animate-spin" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Loading Portal...</h2>
          <p className="text-muted-foreground">Please wait while we authenticate your session</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Client Portal - Success Dashboard & Resources | CorpEdge Pro</title>
        <meta name="description" content="Secure client portal with personalized dashboards, project tracking, performance analytics, resource libraries, and communication tools for CorpEdge Pro clients." />
        <meta name="keywords" content="client portal, project dashboard, performance analytics, resource library, client communication, billing invoicing" />
        <meta property="og:title" content="Client Portal - Success Dashboard & Resources | CorpEdge Pro" />
        <meta property="og:description" content="Access your personalized client dashboard with project tracking, performance metrics, and comprehensive resources." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/client-portal-success-dashboard-resources" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className="pt-16">
          <div className="flex h-screen">
            {/* Sidebar Navigation */}
            <div className="w-64 bg-card border-r border-border flex flex-col">
              {/* User Profile Section */}
              <div className="p-6 border-b border-border">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={currentUser?.avatar}
                    alt={currentUser?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{currentUser?.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{currentUser?.company}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span>Member since {new Date(currentUser.memberSince)?.getFullYear()}</span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>Online</span>
                  </div>
                </div>
              </div>

              {/* Navigation Menu */}
              <nav className="flex-1 p-4">
                <div className="space-y-2">
                  {navigationItems?.map((item) => (
                    <button
                      key={item?.id}
                      onClick={() => setActiveSection(item?.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-executive ${
                        activeSection === item?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-text-secondary hover:text-primary hover:bg-surface'
                      }`}
                    >
                      <Icon name={item?.icon} size={18} />
                      <span>{item?.name}</span>
                    </button>
                  ))}
                </div>
              </nav>

              {/* Quick Actions */}
              <div className="p-4 border-t border-border">
                <div className="space-y-2">
                  <Button variant="outline" size="sm" fullWidth iconName="HelpCircle" iconPosition="left">
                    Support
                  </Button>
                  <Button variant="ghost" size="sm" fullWidth iconName="Settings" iconPosition="left">
                    Settings
                  </Button>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Top Bar */}
              <div className="bg-card border-b border-border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground mb-1">
                      {navigationItems?.find(item => item?.id === activeSection)?.name || 'Dashboard'}
                    </h1>
                    <p className="text-muted-foreground">
                      Welcome back, {currentUser?.name?.split(' ')?.[0]}! Here's your project overview.
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {/* Notifications */}
                    <div className="relative">
                      <button className="relative p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface transition-executive">
                        <Icon name="Bell" size={20} />
                        {unreadCount > 0 && (
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground rounded-full text-xs font-medium flex items-center justify-center">
                            {unreadCount}
                          </span>
                        )}
                      </button>
                    </div>
                    
                    {/* Quick Actions */}
                    <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
                      New Request
                    </Button>
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 overflow-auto p-6">
                {activeSection === 'dashboard' && (
                  <div className="space-y-8">
                    <DashboardStats />
                    
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      <ProjectProgress />
                      <RecentActivity />
                    </div>
                  </div>
                )}

                {activeSection === 'projects' && (
                  <div className="space-y-8">
                    <ProjectProgress />
                  </div>
                )}

                {activeSection === 'performance' && (
                  <div className="space-y-8">
                    <PerformanceMetrics />
                  </div>
                )}

                {activeSection === 'resources' && (
                  <div className="space-y-8">
                    <ResourceLibrary />
                  </div>
                )}

                {activeSection === 'communication' && (
                  <div className="space-y-8">
                    <CommunicationHub />
                  </div>
                )}

                {activeSection === 'billing' && (
                  <div className="space-y-8">
                    <BillingInvoicing />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Notification Panel (Hidden by default, can be toggled) */}
        <div className="fixed top-20 right-6 w-80 bg-card rounded-xl border border-border executive-shadow z-40 hidden">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Notifications</h3>
              <button className="text-muted-foreground hover:text-foreground">
                <Icon name="X" size={16} />
              </button>
            </div>
          </div>
          
          <div className="max-h-96 overflow-auto">
            {notifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`p-4 border-b border-border cursor-pointer hover:bg-surface transition-executive ${
                  !notification?.read ? 'bg-primary/5' : ''
                }`}
                onClick={() => markNotificationAsRead(notification?.id)}
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={getNotificationIcon(notification?.type)} size={16} className="text-primary" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground text-sm">{notification?.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{notification?.message}</p>
                    <p className="text-xs text-text-secondary mt-2">
                      {notification?.timestamp?.toLocaleString()}
                    </p>
                  </div>
                  
                  {!notification?.read && (
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientPortalDashboard;