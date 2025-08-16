import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterBar = ({ 
  filters, 
  activeFilters, 
  onFilterChange, 
  onClearFilters, 
  searchTerm, 
  onSearchChange,
  sortBy,
  onSortChange 
}) => {
  const filterCategories = [
    {
      key: 'industry',
      label: 'Industry',
      icon: 'Building2',
      options: filters?.industries
    },
    {
      key: 'projectType',
      label: 'Project Type',
      icon: 'Briefcase',
      options: filters?.projectTypes
    },
    {
      key: 'companySize',
      label: 'Company Size',
      icon: 'Users',
      options: filters?.companySizes
    },
    {
      key: 'challenge',
      label: 'Challenge Type',
      icon: 'Target',
      options: filters?.challenges
    }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'roi', label: 'Highest ROI' },
    { value: 'duration', label: 'Shortest Duration' }
  ];

  const hasActiveFilters = Object.values(activeFilters)?.some(filters => filters?.length > 0);

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-8">
      {/* Search and Sort Row */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        {/* Search */}
        <div className="flex-1 relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <input
            type="text"
            placeholder="Search case studies..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-executive"
          />
        </div>

        {/* Sort */}
        <div className="lg:w-48">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e?.target?.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-executive"
          >
            {sortOptions?.map(option => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="outline"
            size="default"
            iconName="X"
            iconPosition="left"
            iconSize={16}
            onClick={onClearFilters}
            className="lg:w-auto"
          >
            Clear All
          </Button>
        )}
      </div>
      {/* Filter Categories */}
      <div className="space-y-4">
        {filterCategories?.map(category => (
          <div key={category?.key}>
            <div className="flex items-center space-x-2 mb-3">
              <Icon name={category?.icon} size={16} className="text-primary" />
              <span className="font-medium text-foreground">{category?.label}</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category?.options?.map(option => {
                const isActive = activeFilters?.[category?.key]?.includes(option);
                return (
                  <button
                    key={option}
                    onClick={() => onFilterChange(category?.key, option)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-executive ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-surface text-text-secondary hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Filter" size={16} />
            <span>
              Active filters: {Object.values(activeFilters)?.flat()?.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;