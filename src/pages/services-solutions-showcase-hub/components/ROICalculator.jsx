import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ROICalculator = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    companySize: '',
    industry: '',
    currentRevenue: '',
    currentCosts: '',
    serviceType: '',
    timeline: '12'
  });
  const [results, setResults] = useState(null);

  const companySizeOptions = [
    { value: 'startup', label: 'Startup (1-50 employees)' },
    { value: 'growth', label: 'Growth Stage (51-200 employees)' },
    { value: 'enterprise', label: 'Enterprise (200+ employees)' }
  ];

  const industryOptions = [
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'finance', label: 'Financial Services' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'technology', label: 'Technology' },
    { value: 'education', label: 'Education' }
  ];

  const serviceTypeOptions = [
    { value: 'digital-transformation', label: 'Digital Transformation' },
    { value: 'process-optimization', label: 'Process Optimization' },
    { value: 'consulting', label: 'Strategic Consulting' },
    { value: 'technology-implementation', label: 'Technology Implementation' }
  ];

  const timelineOptions = [
    { value: '6', label: '6 months' },
    { value: '12', label: '12 months' },
    { value: '24', label: '24 months' },
    { value: '36', label: '36 months' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateROI = () => {
    const revenue = parseFloat(formData?.currentRevenue) || 0;
    const costs = parseFloat(formData?.currentCosts) || 0;
    const timeline = parseInt(formData?.timeline) || 12;

    // Mock ROI calculation based on service type and company size
    let improvementMultiplier = 1.15; // Base 15% improvement
    
    // Adjust based on service type
    switch (formData?.serviceType) {
      case 'digital-transformation':
        improvementMultiplier = 1.25;
        break;
      case 'process-optimization':
        improvementMultiplier = 1.20;
        break;
      case 'consulting':
        improvementMultiplier = 1.18;
        break;
      case 'technology-implementation':
        improvementMultiplier = 1.22;
        break;
      default:
        improvementMultiplier = 1.15;
    }

    // Adjust based on company size
    switch (formData?.companySize) {
      case 'startup':
        improvementMultiplier += 0.05;
        break;
      case 'growth':
        improvementMultiplier += 0.03;
        break;
      case 'enterprise':
        improvementMultiplier += 0.02;
        break;
    }

    const projectedRevenue = revenue * improvementMultiplier;
    const projectedCosts = costs * 0.92; // 8% cost reduction
    const investmentCost = revenue * 0.08; // 8% of revenue as investment
    
    const totalBenefit = (projectedRevenue - revenue) + (costs - projectedCosts);
    const netBenefit = totalBenefit - investmentCost;
    const roiPercentage = ((netBenefit / investmentCost) * 100)?.toFixed(1);
    const paybackMonths = Math.ceil((investmentCost / (totalBenefit / timeline)) * timeline);

    setResults({
      currentRevenue: revenue,
      projectedRevenue: projectedRevenue,
      currentCosts: costs,
      projectedCosts: projectedCosts,
      investmentCost: investmentCost,
      totalBenefit: totalBenefit,
      netBenefit: netBenefit,
      roiPercentage: roiPercentage,
      paybackMonths: paybackMonths,
      timeline: timeline
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(amount);
  };

  return (
    <section className="bg-gradient-to-br from-surface to-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full mb-4">
            <Icon name="Calculator" size={16} />
            <span className="text-sm font-medium">ROI Calculator</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Calculate Your Potential Return
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            See how our solutions can impact your bottom line with our interactive ROI calculator
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {!isOpen ? (
            <div className="text-center">
              <Button
                variant="default"
                size="lg"
                iconName="Calculator"
                iconPosition="left"
                onClick={() => setIsOpen(true)}
                className="bg-success hover:bg-success/90 text-success-foreground"
              >
                Start ROI Calculation
              </Button>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-border executive-shadow-lg overflow-hidden">
              {/* Calculator Form */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <Select
                    label="Company Size"
                    options={companySizeOptions}
                    value={formData?.companySize}
                    onChange={(value) => handleInputChange('companySize', value)}
                    placeholder="Select company size"
                    required
                  />

                  <Select
                    label="Industry"
                    options={industryOptions}
                    value={formData?.industry}
                    onChange={(value) => handleInputChange('industry', value)}
                    placeholder="Select industry"
                    required
                  />

                  <Input
                    label="Annual Revenue"
                    type="number"
                    placeholder="Enter annual revenue"
                    value={formData?.currentRevenue}
                    onChange={(e) => handleInputChange('currentRevenue', e?.target?.value)}
                    required
                  />

                  <Input
                    label="Annual Operating Costs"
                    type="number"
                    placeholder="Enter operating costs"
                    value={formData?.currentCosts}
                    onChange={(e) => handleInputChange('currentCosts', e?.target?.value)}
                    required
                  />

                  <Select
                    label="Service Type"
                    options={serviceTypeOptions}
                    value={formData?.serviceType}
                    onChange={(value) => handleInputChange('serviceType', value)}
                    placeholder="Select service type"
                    required
                  />

                  <Select
                    label="Timeline"
                    options={timelineOptions}
                    value={formData?.timeline}
                    onChange={(value) => handleInputChange('timeline', value)}
                    required
                  />
                </div>

                <div className="flex justify-center">
                  <Button
                    variant="default"
                    size="lg"
                    iconName="BarChart3"
                    iconPosition="left"
                    onClick={calculateROI}
                    disabled={!formData?.companySize || !formData?.currentRevenue || !formData?.serviceType}
                    className="bg-success hover:bg-success/90 text-success-foreground"
                  >
                    Calculate ROI
                  </Button>
                </div>
              </div>

              {/* Results */}
              {results && (
                <div className="bg-surface/50 border-t border-border p-8">
                  <h3 className="text-2xl font-bold text-text-primary mb-6 text-center">
                    Your Projected ROI Results
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg p-6 border border-border text-center">
                      <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Icon name="TrendingUp" size={24} color="var(--color-success)" />
                      </div>
                      <div className="text-2xl font-bold text-success mb-1">
                        {results?.roiPercentage}%
                      </div>
                      <div className="text-sm text-text-secondary">ROI</div>
                    </div>

                    <div className="bg-white rounded-lg p-6 border border-border text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Icon name="DollarSign" size={24} color="var(--color-primary)" />
                      </div>
                      <div className="text-2xl font-bold text-primary mb-1">
                        {formatCurrency(results?.netBenefit)}
                      </div>
                      <div className="text-sm text-text-secondary">Net Benefit</div>
                    </div>

                    <div className="bg-white rounded-lg p-6 border border-border text-center">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Icon name="Clock" size={24} color="var(--color-accent)" />
                      </div>
                      <div className="text-2xl font-bold text-accent mb-1">
                        {results?.paybackMonths}
                      </div>
                      <div className="text-sm text-text-secondary">Months to Payback</div>
                    </div>

                    <div className="bg-white rounded-lg p-6 border border-border text-center">
                      <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Icon name="Target" size={24} color="var(--color-warning)" />
                      </div>
                      <div className="text-2xl font-bold text-warning mb-1">
                        {formatCurrency(results?.totalBenefit)}
                      </div>
                      <div className="text-sm text-text-secondary">Total Benefit</div>
                    </div>
                  </div>

                  {/* Detailed Breakdown */}
                  <div className="bg-white rounded-lg border border-border p-6">
                    <h4 className="font-semibold text-text-primary mb-4">Detailed Breakdown</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-medium text-text-primary mb-3">Current State</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-text-secondary">Annual Revenue:</span>
                            <span className="font-medium">{formatCurrency(results?.currentRevenue)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-text-secondary">Operating Costs:</span>
                            <span className="font-medium">{formatCurrency(results?.currentCosts)}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="font-medium text-text-primary mb-3">Projected State</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-text-secondary">Projected Revenue:</span>
                            <span className="font-medium text-success">{formatCurrency(results?.projectedRevenue)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-text-secondary">Optimized Costs:</span>
                            <span className="font-medium text-success">{formatCurrency(results?.projectedCosts)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-6">
                    <Button
                      variant="default"
                      size="lg"
                      iconName="MessageSquare"
                      iconPosition="left"
                    >
                      Discuss These Results
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;