import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResourceLibrary = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Resources', icon: 'Grid3X3' },
    { id: 'documentation', name: 'Documentation', icon: 'FileText' },
    { id: 'training', name: 'Training', icon: 'GraduationCap' },
    { id: 'templates', name: 'Templates', icon: 'Layout' },
    { id: 'guides', name: 'Best Practices', icon: 'BookOpen' },
    { id: 'videos', name: 'Video Tutorials', icon: 'Play' }
  ];

  const resources = [
    {
      id: 1,
      title: "Digital Transformation Roadmap",
      description: "Comprehensive guide for your digital transformation journey with step-by-step implementation strategies.",
      category: "documentation",
      type: "PDF",
      size: "2.4 MB",
      downloadCount: 156,
      lastUpdated: "2025-08-10",
      tags: ["Strategy", "Implementation", "Best Practices"],
      featured: true
    },
    {
      id: 2,
      title: "Cloud Migration Checklist",
      description: "Essential checklist to ensure smooth cloud migration with minimal downtime and maximum security.",
      category: "templates",
      type: "XLSX",
      size: "1.2 MB",
      downloadCount: 89,
      lastUpdated: "2025-08-08",
      tags: ["Cloud", "Migration", "Checklist"]
    },
    {
      id: 3,
      title: "Project Management Training Series",
      description: "Complete video series covering agile methodologies, team collaboration, and project delivery excellence.",
      category: "training",
      type: "Video Series",
      size: "450 MB",
      downloadCount: 234,
      lastUpdated: "2025-08-05",
      tags: ["Training", "Agile", "Management"],
      featured: true
    },
    {
      id: 4,
      title: "API Integration Best Practices",
      description: "Technical documentation covering secure API integration patterns and implementation guidelines.",
      category: "guides",
      type: "PDF",
      size: "3.1 MB",
      downloadCount: 67,
      lastUpdated: "2025-08-12",
      tags: ["API", "Integration", "Security"]
    },
    {
      id: 5,
      title: "User Experience Design Principles",
      description: "Interactive tutorial series on modern UX design principles and user-centered design methodologies.",
      category: "videos",
      type: "MP4",
      size: "180 MB",
      downloadCount: 145,
      lastUpdated: "2025-08-07",
      tags: ["UX", "Design", "Tutorial"]
    },
    {
      id: 6,
      title: "Security Audit Template",
      description: "Comprehensive security audit template with automated checks and compliance verification tools.",
      category: "templates",
      type: "DOCX",
      size: "890 KB",
      downloadCount: 78,
      lastUpdated: "2025-08-09",
      tags: ["Security", "Audit", "Compliance"]
    }
  ];

  const filteredResources = activeCategory === 'all' 
    ? resources 
    : resources?.filter(resource => resource?.category === activeCategory);

  const getFileIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'pdf':
        return 'FileText';
      case 'xlsx':
        return 'Sheet';
      case 'docx':
        return 'FileText';
      case 'mp4': case'video series':
        return 'Play';
      default:
        return 'File';
    }
  };

  const getFileColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'pdf':
        return 'text-error bg-error/10';
      case 'xlsx':
        return 'text-success bg-success/10';
      case 'docx':
        return 'text-primary bg-primary/10';
      case 'mp4': case'video series':
        return 'text-accent bg-accent/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border executive-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Resource Library</h2>
          <Button variant="outline" size="sm" iconName="Search" iconPosition="left">
            Search Resources
          </Button>
        </div>
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-executive ${
                activeCategory === category?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredResources?.map((resource) => (
            <div
              key={resource?.id}
              className={`relative p-6 rounded-lg border transition-executive hover-lift ${
                resource?.featured 
                  ? 'border-primary/20 bg-primary/5' :'border-border bg-background'
              }`}
            >
              {resource?.featured && (
                <div className="absolute -top-2 -right-2">
                  <div className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                    Featured
                  </div>
                </div>
              )}
              
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getFileColor(resource?.type)}`}>
                  <Icon name={getFileIcon(resource?.type)} size={24} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground mb-2">{resource?.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {resource?.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {resource?.tags?.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground rounded-md text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-text-secondary mb-4">
                    <div className="flex items-center gap-4">
                      <span>{resource?.type} • {resource?.size}</span>
                      <div className="flex items-center gap-1">
                        <Icon name="Download" size={12} />
                        <span>{resource?.downloadCount} downloads</span>
                      </div>
                    </div>
                    <span>Updated {new Date(resource.lastUpdated)?.toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="default" size="sm" iconName="Download" iconPosition="left">
                      Download
                    </Button>
                    <Button variant="outline" size="sm" iconName="Eye" iconPosition="left">
                      Preview
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredResources?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="FolderOpen" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No resources found</h3>
            <p className="text-muted-foreground">Try selecting a different category or search for specific resources.</p>
          </div>
        )}
        
        <div className="flex justify-center mt-8">
          <Button variant="outline" iconName="Plus" iconPosition="left">
            Load More Resources
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResourceLibrary;