import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ConsultationForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    companySize: '',
    industry: '',
    projectType: '',
    budget: '',
    timeline: '',
    description: '',
    preferredContact: '',
    meetingType: '',
    urgency: '',
    newsletter: false,
    terms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const companySizeOptions = [
    { value: 'startup', label: 'Startup (1-10 employees)' },
    { value: 'small', label: 'Small Business (11-50 employees)' },
    { value: 'medium', label: 'Medium Business (51-200 employees)' },
    { value: 'large', label: 'Large Business (201-1000 employees)' },
    { value: 'enterprise', label: 'Enterprise (1000+ employees)' }
  ];

  const industryOptions = [
    { value: 'technology', label: 'Technology & Software' },
    { value: 'healthcare', label: 'Healthcare & Medical' },
    { value: 'finance', label: 'Finance & Banking' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'education', label: 'Education' },
    { value: 'consulting', label: 'Consulting Services' },
    { value: 'real-estate', label: 'Real Estate' },
    { value: 'other', label: 'Other' }
  ];

  const projectTypeOptions = [
    { value: 'digital-transformation', label: 'Digital Transformation' },
    { value: 'web-development', label: 'Web Development' },
    { value: 'mobile-app', label: 'Mobile App Development' },
    { value: 'cloud-migration', label: 'Cloud Migration' },
    { value: 'data-analytics', label: 'Data Analytics & BI' },
    { value: 'cybersecurity', label: 'Cybersecurity Solutions' },
    { value: 'automation', label: 'Process Automation' },
    { value: 'consulting', label: 'Strategic Consulting' },
    { value: 'other', label: 'Other Services' }
  ];

  const budgetOptions = [
    { value: 'under-25k', label: 'Under $25,000' },
    { value: '25k-50k', label: '$25,000 - $50,000' },
    { value: '50k-100k', label: '$50,000 - $100,000' },
    { value: '100k-250k', label: '$100,000 - $250,000' },
    { value: '250k-500k', label: '$250,000 - $500,000' },
    { value: 'over-500k', label: 'Over $500,000' },
    { value: 'discuss', label: 'Prefer to discuss' }
  ];

  const timelineOptions = [
    { value: 'asap', label: 'ASAP (Within 1 month)' },
    { value: '1-3-months', label: '1-3 months' },
    { value: '3-6-months', label: '3-6 months' },
    { value: '6-12-months', label: '6-12 months' },
    { value: 'over-year', label: 'Over 1 year' },
    { value: 'flexible', label: 'Timeline is flexible' }
  ];

  const contactMethodOptions = [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone Call' },
    { value: 'video', label: 'Video Conference' },
    { value: 'in-person', label: 'In-Person Meeting' }
  ];

  const meetingTypeOptions = [
    { value: 'discovery', label: 'Discovery Call (30 min)' },
    { value: 'strategy', label: 'Strategy Session (60 min)' },
    { value: 'technical', label: 'Technical Review (45 min)' },
    { value: 'proposal', label: 'Proposal Presentation (90 min)' }
  ];

  const urgencyOptions = [
    { value: 'low', label: 'Low - General inquiry' },
    { value: 'medium', label: 'Medium - Planning phase' },
    { value: 'high', label: 'High - Ready to start soon' },
    { value: 'urgent', label: 'Urgent - Need immediate assistance' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData?.email?.trim()) newErrors.email = 'Email is required';
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!formData?.company?.trim()) newErrors.company = 'Company name is required';
    if (!formData?.companySize) newErrors.companySize = 'Company size is required';
    if (!formData?.projectType) newErrors.projectType = 'Project type is required';
    if (!formData?.preferredContact) newErrors.preferredContact = 'Preferred contact method is required';
    if (!formData?.terms) newErrors.terms = 'You must agree to the terms and conditions';

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData?.email && !emailRegex?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (formData?.phone && !phoneRegex?.test(formData?.phone?.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success handling
      alert('Thank you for your consultation request! We will contact you within 2 hours to schedule your meeting.');
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        jobTitle: '',
        companySize: '',
        industry: '',
        projectType: '',
        budget: '',
        timeline: '',
        description: '',
        preferredContact: '',
        meetingType: '',
        urgency: '',
        newsletter: false,
        terms: false
      });
    } catch (error) {
      alert('There was an error submitting your request. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Schedule Your Strategic Consultation
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tell us about your project and business goals. We'll match you with the right expert and prepare a customized discussion agenda.
          </p>
        </div>

        <div className="bg-card rounded-2xl p-8 border border-border executive-shadow">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="User" size={20} className="mr-2" />
                Personal Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="First Name"
                  name="firstName"
                  type="text"
                  placeholder="Enter your first name"
                  value={formData?.firstName}
                  onChange={handleInputChange}
                  error={errors?.firstName}
                  required
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  type="text"
                  placeholder="Enter your last name"
                  value={formData?.lastName}
                  onChange={handleInputChange}
                  error={errors?.lastName}
                  required
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={formData?.email}
                  onChange={handleInputChange}
                  error={errors?.email}
                  required
                />
                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData?.phone}
                  onChange={handleInputChange}
                  error={errors?.phone}
                  required
                />
              </div>
            </div>

            {/* Company Information */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Building2" size={20} className="mr-2" />
                Company Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Company Name"
                  name="company"
                  type="text"
                  placeholder="Your Company Inc."
                  value={formData?.company}
                  onChange={handleInputChange}
                  error={errors?.company}
                  required
                />
                <Input
                  label="Job Title"
                  name="jobTitle"
                  type="text"
                  placeholder="CEO, CTO, Director, etc."
                  value={formData?.jobTitle}
                  onChange={handleInputChange}
                />
                <Select
                  label="Company Size"
                  placeholder="Select company size"
                  options={companySizeOptions}
                  value={formData?.companySize}
                  onChange={(value) => handleSelectChange('companySize', value)}
                  error={errors?.companySize}
                  required
                />
                <Select
                  label="Industry"
                  placeholder="Select your industry"
                  options={industryOptions}
                  value={formData?.industry}
                  onChange={(value) => handleSelectChange('industry', value)}
                />
              </div>
            </div>

            {/* Project Details */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Briefcase" size={20} className="mr-2" />
                Project Details
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Select
                  label="Project Type"
                  placeholder="Select project type"
                  options={projectTypeOptions}
                  value={formData?.projectType}
                  onChange={(value) => handleSelectChange('projectType', value)}
                  error={errors?.projectType}
                  required
                />
                <Select
                  label="Budget Range"
                  placeholder="Select budget range"
                  options={budgetOptions}
                  value={formData?.budget}
                  onChange={(value) => handleSelectChange('budget', value)}
                />
                <Select
                  label="Timeline"
                  placeholder="Select timeline"
                  options={timelineOptions}
                  value={formData?.timeline}
                  onChange={(value) => handleSelectChange('timeline', value)}
                />
                <Select
                  label="Urgency Level"
                  placeholder="Select urgency level"
                  options={urgencyOptions}
                  value={formData?.urgency}
                  onChange={(value) => handleSelectChange('urgency', value)}
                />
              </div>
              
              <div className="mt-6">
                <Input
                  label="Project Description"
                  name="description"
                  type="text"
                  placeholder="Tell us about your project goals, challenges, and specific requirements..."
                  value={formData?.description}
                  onChange={handleInputChange}
                  description="Optional: Help us prepare for a more productive conversation"
                />
              </div>
            </div>

            {/* Meeting Preferences */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Calendar" size={20} className="mr-2" />
                Meeting Preferences
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Select
                  label="Preferred Contact Method"
                  placeholder="How would you like us to contact you?"
                  options={contactMethodOptions}
                  value={formData?.preferredContact}
                  onChange={(value) => handleSelectChange('preferredContact', value)}
                  error={errors?.preferredContact}
                  required
                />
                <Select
                  label="Meeting Type"
                  placeholder="Select meeting type"
                  options={meetingTypeOptions}
                  value={formData?.meetingType}
                  onChange={(value) => handleSelectChange('meetingType', value)}
                />
              </div>
            </div>

            {/* Preferences */}
            <div className="space-y-4">
              <Checkbox
                label="Subscribe to our newsletter for industry insights and updates"
                checked={formData?.newsletter}
                onChange={(e) => handleInputChange(e)}
                name="newsletter"
              />
              <Checkbox
                label="I agree to the Terms of Service and Privacy Policy"
                checked={formData?.terms}
                onChange={(e) => handleInputChange(e)}
                name="terms"
                error={errors?.terms}
                required
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-border">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  loading={isSubmitting}
                  iconName="Send"
                  iconPosition="left"
                  className="bg-primary hover:bg-primary/90"
                >
                  {isSubmitting ? 'Submitting Request...' : 'Schedule Consultation'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  iconName="Phone"
                  iconPosition="left"
                >
                  Call Instead: (555) 123-4567
                </Button>
              </div>
              
              <p className="text-center text-sm text-muted-foreground mt-4">
                We'll contact you within 2 hours to confirm your consultation time.
                <br />
                All consultations include a free project assessment and strategic recommendations.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ConsultationForm;