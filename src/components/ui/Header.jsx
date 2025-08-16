import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    {
      name: 'Home',
      path: '/homepage-corporate-digital-headquarters',
      icon: 'Home'
    },
    {
      name: 'About',
      path: '/about-company-universe-story',
      icon: 'Building2'
    },
    {
      name: 'Services',
      path: '/services-solutions-showcase-hub',
      icon: 'Briefcase'
    },
    {
      name: 'Case Studies',
      path: '/case-studies-success-stories-results',
      icon: 'TrendingUp'
    },
    {
      name: 'Contact',
      path: '/contact-multi-channel-engagement-system',
      icon: 'MessageSquare'
    }
  ];

  const secondaryItems = [
    {
      name: 'Client Portal',
      path: '/client-portal-success-dashboard-resources',
      icon: 'Shield'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-executive ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-executive border-b border-border executive-shadow' 
          : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6 lg:px-8">
          {/* Logo */}
          <Link 
            to="/homepage-corporate-digital-headquarters" 
            className="flex items-center space-x-3 group"
            onClick={closeMenu}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center transition-executive group-hover:scale-105">
                <Icon name="Zap" size={20} color="white" strokeWidth={2.5} />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse-custom"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary font-inter">CorpEdge</span>
              <span className="text-xs font-medium text-secondary -mt-1">Pro</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-executive ${
                  isActivePath(item?.path)
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-text-secondary hover:text-primary hover:bg-surface'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.name}</span>
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              to="/client-portal-success-dashboard-resources"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-executive ${
                isActivePath('/client-portal-success-dashboard-resources')
                  ? 'text-primary' :'text-text-secondary hover:text-primary'
              }`}
            >
              <Icon name="Shield" size={16} />
              <span>Client Portal</span>
            </Link>
            
            <Button 
              variant="default" 
              size="sm"
              iconName="Calendar"
              iconPosition="left"
              iconSize={16}
              className="bg-success hover:bg-success/90 text-success-foreground"
            >
              Schedule Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface transition-executive"
            aria-label="Toggle menu"
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden transition-all duration-300 ease-executive ${
            isMenuOpen 
              ? 'max-h-screen opacity-100 border-t border-border' :'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="px-6 py-4 bg-background/95 backdrop-blur-executive">
            <nav className="space-y-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={closeMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-executive ${
                    isActivePath(item?.path)
                      ? 'bg-primary/10 text-primary border border-primary/20' :'text-text-secondary hover:text-primary hover:bg-surface'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.name}</span>
                </Link>
              ))}
              
              <div className="pt-4 border-t border-border mt-4">
                <Link
                  to="/client-portal-success-dashboard-resources"
                  onClick={closeMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-executive ${
                    isActivePath('/client-portal-success-dashboard-resources')
                      ? 'bg-primary/10 text-primary border border-primary/20' :'text-text-secondary hover:text-primary hover:bg-surface'
                  }`}
                >
                  <Icon name="Shield" size={18} />
                  <span>Client Portal</span>
                </Link>
                
                <div className="mt-4">
                  <Button 
                    variant="default" 
                    size="default"
                    iconName="Calendar"
                    iconPosition="left"
                    iconSize={18}
                    fullWidth
                    className="bg-success hover:bg-success/90 text-success-foreground"
                  >
                    Schedule Consultation
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;