import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ServiceFilter = ({ onFilterChange, activeFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const filterCategories = [
    {
      id: 'industry',
      name: 'Industry',
      icon: 'Building2',
      options: [
        { value: 'all', label: 'All Industries' },
        { value: 'healthcare', label: 'Healthcare' },
        { value: 'finance', label: 'Financial Services' },
        { value: 'retail', label: 'Retail & E-commerce' },
        { value: 'manufacturing', label: 'Manufacturing' },
        { value: 'technology', label: 'Technology' },
        { value: 'education', label: 'Education' }
      ]
    },
    {
      id: 'size',
      name: 'Company Size',
      icon: 'Users',
      options: [
        { value: 'all', label: 'All Sizes' },
        { value: 'startup', label: 'Startup (1-50)' },
        { value: 'growth', label: 'Growth (51-200)' },
        { value: 'enterprise', label: 'Enterprise (200+)' }
      ]
    },
    {
      id: 'challenge',
      name: 'Business Challenge',
      icon: 'Target',
      options: [
        { value: 'all', label: 'All Challenges' },
        { value: 'digital-transformation', label: 'Digital Transformation' },
        { value: 'process-optimization', label: 'Process Optimization' },
        { value: 'growth-scaling', label: 'Growth & Scaling' },
        { value: 'cost-reduction', label: 'Cost Reduction' },
        { value: 'compliance', label: 'Compliance & Security' }
      ]
    }
  ];

  const handleFilterChange = (category, value) => {
    onFilterChange(category, value);
  };

  return (
    <section className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-between w-full p-4 bg-white rounded-lg border border-border hover:bg-surface transition-executive"
          >
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={20} color="var(--color-primary)" />
              <span className="font-medium text-text-primary">Filter Services</span>
            </div>
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={20} 
              color="var(--color-text-secondary)" 
            />
          </button>
        </div>

        {/* Filter Options */}
        <div className={`${isExpanded ? 'block' : 'hidden'} lg:block`}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filterCategories?.map((category) => (
              <div key={category?.id} className="bg-white rounded-lg border border-border p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name={category?.icon} size={18} color="var(--color-primary)" />
                  <h3 className="font-semibold text-text-primary">{category?.name}</h3>
                </div>
                
                <div className="space-y-2">
                  {category?.options?.map((option) => (
                    <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name={category?.id}
                        value={option?.value}
                        checked={activeFilters?.[category?.id] === option?.value}
                        onChange={() => handleFilterChange(category?.id, option?.value)}
                        className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
                      />
                      <span className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                        {option?.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Active Filters */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-text-secondary">Active Filters:</span>
            {Object.entries(activeFilters)?.map(([key, value]) => {
              if (value === 'all') return null;
              const category = filterCategories?.find(cat => cat?.id === key);
              const option = category?.options?.find(opt => opt?.value === value);
              
              return (
                <span
                  key={`${key}-${value}`}
                  className="inline-flex items-center space-x-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  <span>{option?.label}</span>
                  <button
                    onClick={() => handleFilterChange(key, 'all')}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </span>
              );
            })}
            
            {Object.values(activeFilters)?.some(value => value !== 'all') && (
              <button
                onClick={() => {
                  Object.keys(activeFilters)?.forEach(key => {
                    handleFilterChange(key, 'all');
                  });
                }}
                className="text-sm text-text-secondary hover:text-primary transition-colors underline"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceFilter;