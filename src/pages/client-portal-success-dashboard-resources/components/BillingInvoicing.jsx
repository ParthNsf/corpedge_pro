import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BillingInvoicing = () => {
  const [activeView, setActiveView] = useState('overview');

  const billingOverview = {
    currentBalance: 0,
    totalPaid: 1250000,
    pendingAmount: 85000,
    nextPaymentDate: "2025-09-15",
    paymentMethod: "Bank Transfer",
    billingCycle: "Monthly"
  };

  const invoices = [
    {
      id: "INV-2025-001",
      date: "2025-08-01",
      dueDate: "2025-08-31",
      amount: 45000,
      status: "paid",
      project: "Digital Transformation Initiative",
      description: "Phase 2 - User Research & Analysis",
      paymentDate: "2025-08-28"
    },
    {
      id: "INV-2025-002",
      date: "2025-08-15",
      dueDate: "2025-09-15",
      amount: 85000,
      status: "pending",
      project: "Cloud Migration Project",
      description: "Infrastructure Setup & Configuration",
      paymentDate: null
    },
    {
      id: "INV-2025-003",
      date: "2025-07-01",
      dueDate: "2025-07-31",
      amount: 62000,
      status: "paid",
      project: "E-commerce Platform Redesign",
      description: "UI/UX Design & Development",
      paymentDate: "2025-07-25"
    },
    {
      id: "INV-2025-004",
      date: "2025-06-01",
      dueDate: "2025-06-30",
      amount: 38000,
      status: "paid",
      project: "Security Audit & Compliance",
      description: "Comprehensive Security Assessment",
      paymentDate: "2025-06-28"
    }
  ];

  const budgetTracking = [
    {
      project: "Digital Transformation Initiative",
      totalBudget: 250000,
      spent: 195000,
      remaining: 55000,
      utilization: 78,
      status: "on-track"
    },
    {
      project: "Cloud Migration Project",
      totalBudget: 180000,
      spent: 85000,
      remaining: 95000,
      utilization: 47,
      status: "on-track"
    },
    {
      project: "E-commerce Platform Redesign",
      totalBudget: 120000,
      spent: 118000,
      remaining: 2000,
      utilization: 98,
      status: "near-complete"
    }
  ];

  const paymentHistory = [
    {
      id: 1,
      date: "2025-08-28",
      amount: 45000,
      method: "Bank Transfer",
      invoice: "INV-2025-001",
      status: "completed"
    },
    {
      id: 2,
      date: "2025-07-25",
      amount: 62000,
      method: "Bank Transfer",
      invoice: "INV-2025-003",
      status: "completed"
    },
    {
      id: 3,
      date: "2025-06-28",
      amount: 38000,
      method: "Bank Transfer",
      invoice: "INV-2025-004",
      status: "completed"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': case'completed':
        return 'text-success bg-success/10';
      case 'pending':
        return 'text-warning bg-warning/10';
      case 'overdue':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getBudgetStatusColor = (status) => {
    switch (status) {
      case 'on-track':
        return 'text-success';
      case 'near-complete':
        return 'text-warning';
      case 'over-budget':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const views = [
    { id: 'overview', name: 'Overview', icon: 'BarChart3' },
    { id: 'invoices', name: 'Invoices', icon: 'FileText' },
    { id: 'budget', name: 'Budget Tracking', icon: 'PieChart' },
    { id: 'payments', name: 'Payment History', icon: 'CreditCard' }
  ];

  return (
    <div className="bg-card rounded-xl border border-border executive-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Billing & Invoicing</h2>
          <Button variant="default" size="sm" iconName="Download" iconPosition="left">
            Export Report
          </Button>
        </div>
        
        {/* View Navigation */}
        <div className="flex flex-wrap gap-2">
          {views?.map((view) => (
            <button
              key={view?.id}
              onClick={() => setActiveView(view?.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-executive ${
                activeView === view?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              <Icon name={view?.icon} size={16} />
              <span>{view?.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {/* Overview */}
        {activeView === 'overview' && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                <div className="flex items-center gap-3 mb-2">
                  <Icon name="CheckCircle" size={20} className="text-success" />
                  <span className="text-sm font-medium text-success">Current Balance</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(billingOverview?.currentBalance)}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-3 mb-2">
                  <Icon name="DollarSign" size={20} className="text-primary" />
                  <span className="text-sm font-medium text-primary">Total Paid</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(billingOverview?.totalPaid)}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-warning/5 border border-warning/20">
                <div className="flex items-center gap-3 mb-2">
                  <Icon name="Clock" size={20} className="text-warning" />
                  <span className="text-sm font-medium text-warning">Pending Amount</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(billingOverview?.pendingAmount)}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                <div className="flex items-center gap-3 mb-2">
                  <Icon name="Calendar" size={20} className="text-accent" />
                  <span className="text-sm font-medium text-accent">Next Payment</span>
                </div>
                <p className="text-lg font-bold text-foreground">
                  {new Date(billingOverview.nextPaymentDate)?.toLocaleDateString()}
                </p>
              </div>
            </div>
            
            {/* Account Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg border border-border bg-background">
                <h3 className="text-lg font-semibold text-foreground mb-4">Account Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Method</span>
                    <span className="font-medium text-foreground">{billingOverview?.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Billing Cycle</span>
                    <span className="font-medium text-foreground">{billingOverview?.billingCycle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Account Status</span>
                    <span className="px-2 py-1 bg-success/10 text-success rounded-md text-sm font-medium">
                      Active
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 rounded-lg border border-border bg-background">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button variant="outline" fullWidth iconName="Download" iconPosition="left">
                    Download Latest Invoice
                  </Button>
                  <Button variant="outline" fullWidth iconName="CreditCard" iconPosition="left">
                    Update Payment Method
                  </Button>
                  <Button variant="outline" fullWidth iconName="Settings" iconPosition="left">
                    Billing Preferences
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Invoices */}
        {activeView === 'invoices' && (
          <div className="space-y-4">
            {invoices?.map((invoice) => (
              <div
                key={invoice?.id}
                className="p-6 rounded-lg border border-border bg-background hover:border-primary/20 transition-executive"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-foreground">{invoice?.id}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice?.status)}`}>
                        {invoice?.status?.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{invoice?.project}</p>
                    <p className="text-sm text-text-secondary">{invoice?.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{formatCurrency(invoice?.amount)}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <div className="flex items-center gap-4">
                    <span>Issued: {new Date(invoice.date)?.toLocaleDateString()}</span>
                    <span>Due: {new Date(invoice.dueDate)?.toLocaleDateString()}</span>
                    {invoice?.paymentDate && (
                      <span>Paid: {new Date(invoice.paymentDate)?.toLocaleDateString()}</span>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" iconName="Eye" iconPosition="left">
                      View
                    </Button>
                    <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Budget Tracking */}
        {activeView === 'budget' && (
          <div className="space-y-6">
            {budgetTracking?.map((budget, index) => (
              <div
                key={index}
                className="p-6 rounded-lg border border-border bg-background"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{budget?.project}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Budget Utilization:</span>
                      <span className={`text-sm font-medium ${getBudgetStatusColor(budget?.status)}`}>
                        {budget?.utilization}%
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    budget?.status === 'on-track' ? 'bg-success/10 text-success' :
                    budget?.status === 'near-complete'? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                  }`}>
                    {budget?.status?.replace('-', ' ')?.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Budget</p>
                    <p className="text-lg font-semibold text-foreground">{formatCurrency(budget?.totalBudget)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Amount Spent</p>
                    <p className="text-lg font-semibold text-foreground">{formatCurrency(budget?.spent)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Remaining</p>
                    <p className="text-lg font-semibold text-foreground">{formatCurrency(budget?.remaining)}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-foreground">{budget?.utilization}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3">
                    <div
                      className={`rounded-full h-3 transition-all duration-500 ${
                        budget?.utilization >= 90 ? 'bg-warning' :
                        budget?.utilization >= 100 ? 'bg-error': 'bg-primary'
                      }`}
                      style={{ width: `${Math.min(budget?.utilization, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Payment History */}
        {activeView === 'payments' && (
          <div className="space-y-4">
            {paymentHistory?.map((payment) => (
              <div
                key={payment?.id}
                className="p-6 rounded-lg border border-border bg-background"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                      <Icon name="CreditCard" size={24} className="text-success" />
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-foreground">{formatCurrency(payment?.amount)}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(payment?.status)}`}>
                          {payment?.status?.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{payment?.method}</span>
                        <span>•</span>
                        <span>Invoice: {payment?.invoice}</span>
                        <span>•</span>
                        <span>{new Date(payment.date)?.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" iconName="Receipt" iconPosition="left">
                    Receipt
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BillingInvoicing;