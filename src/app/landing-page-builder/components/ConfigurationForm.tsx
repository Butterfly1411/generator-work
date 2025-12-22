'use client';

import { useState, useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import type { FormData, ServiceItem, PricingItem, HowItWorksItem, StatisticItem, TestimonialItem, FAQItem, SocialMediaItem } from './LandingPageBuilderInteractive';

interface FormErrors {
  companyName?: string;
  title?: string;
  subtitle?: string;
  ctaButtonText?: string;
  telegramBotToken?: string;
  telegramChannelId?: string;
}

interface ConfigurationFormProps {
  formData: FormData;
  onFormChange: (data: FormData) => void;
  onSaveDraft: () => void;
  onExportHTML: () => void;
  onExportReact: () => void;
}

const ConfigurationForm = ({
  formData,
  onFormChange,
  onSaveDraft,
  onExportHTML,
  onExportReact,
}: ConfigurationFormProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<'basic' | 'branding' | 'layout' | 'sections' | 'services' | 'features' | 'pricing' | 'how-it-works' | 'statistics' | 'testimonials' | 'faqs' | 'telegram' | 'social-media' | 'white-label' | 'seo'>('basic');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'companyName':
        if (!value.trim()) return 'Company name is required';
        if (value.length < 2) return 'Company name must be at least 2 characters';
        if (value.length > 50) return 'Company name must be less than 50 characters';
        break;
      case 'title':
        if (!value.trim()) return 'Title is required';
        if (value.length < 5) return 'Title must be at least 5 characters';
        if (value.length > 100) return 'Title must be less than 100 characters';
        break;
      case 'subtitle':
        if (!value.trim()) return 'Subtitle is required';
        if (value.length < 10) return 'Subtitle must be at least 10 characters';
        if (value.length > 200) return 'Subtitle must be less than 200 characters';
        break;
      case 'ctaButtonText':
        if (!value.trim()) return 'CTA button text is required';
        if (value.length < 2) return 'CTA text must be at least 2 characters';
        if (value.length > 30) return 'CTA text must be less than 30 characters';
        break;
    }
    return undefined;
  };

  const handleInputChange = (field: keyof FormData, value: any) => {
    const newFormData = { ...formData, [field]: value };
    onFormChange(newFormData);

    if (touched[field]) {
      const error = validateField(field, typeof value === 'string' ? value : '');
      setErrors((prev) => ({
        ...prev,
        [field]: error,
      }));
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field as keyof FormData]);
    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size should be less than 2MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange('logoUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoRemove = () => {
    handleInputChange('logoUrl', '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const fontSizeOptions = [
    { value: 'small', label: 'Small', description: 'Compact and space-efficient' },
    { value: 'medium', label: 'Medium', description: 'Balanced and readable' },
    { value: 'large', label: 'Large', description: 'Bold and prominent' },
    { value: 'extra-large', label: 'Extra Large', description: 'Maximum impact' },
  ];

  const fontFamilyOptions = [
    { value: 'inter', label: 'Inter', description: 'Modern and clean sans-serif' },
    { value: 'roboto', label: 'Roboto', description: 'Google\'s signature font' },
    { value: 'poppins', label: 'Poppins', description: 'Geometric and friendly' },
    { value: 'montserrat', label: 'Montserrat', description: 'Professional and elegant' },
    { value: 'playfair', label: 'Playfair Display', description: 'Classic serif style' },
    { value: 'lato', label: 'Lato', description: 'Warm and approachable' },
  ];

  const addService = () => {
    const newService: ServiceItem = {
      id: Date.now().toString(),
      icon: 'RocketLaunchIcon',
      title: 'New Service',
      description: 'Service description',
    };
    handleInputChange('services', [...formData.services, newService]);
  };

  const updateService = (id: string, field: keyof ServiceItem, value: string) => {
    const updatedServices = formData.services.map((service) =>
      service.id === id ? { ...service, [field]: value } : service
    );
    handleInputChange('services', updatedServices);
  };

  const removeService = (id: string) => {
    handleInputChange('services', formData.services.filter((service) => service.id !== id));
  };

  const addFeature = () => {
    handleInputChange('features', [...formData.features, 'New feature']);
  };

  const updateFeature = (index: number, value: string) => {
    const updatedFeatures = [...formData.features];
    updatedFeatures[index] = value;
    handleInputChange('features', updatedFeatures);
  };

  const removeFeature = (index: number) => {
    handleInputChange('features', formData.features.filter((_, i) => i !== index));
  };

  const addPricing = () => {
    const newPricing: PricingItem = {
      id: Date.now().toString(),
      name: 'New Plan',
      price: '$0',
      features: ['Feature 1', 'Feature 2'],
      highlighted: false,
    };
    handleInputChange('pricing', [...formData.pricing, newPricing]);
  };

  const updatePricing = (id: string, field: keyof PricingItem, value: any) => {
    const updatedPricing = formData.pricing.map((pricing) =>
      pricing.id === id ? { ...pricing, [field]: value } : pricing
    );
    handleInputChange('pricing', updatedPricing);
  };

  const addPricingFeature = (id: string) => {
    const updatedPricing = formData.pricing.map((pricing) =>
      pricing.id === id ? { ...pricing, features: [...pricing.features, 'New feature'] } : pricing
    );
    handleInputChange('pricing', updatedPricing);
  };

  const updatePricingFeature = (pricingId: string, featureIndex: number, value: string) => {
    const updatedPricing = formData.pricing.map((pricing) => {
      if (pricing.id === pricingId) {
        const updatedFeatures = [...pricing.features];
        updatedFeatures[featureIndex] = value;
        return { ...pricing, features: updatedFeatures };
      }
      return pricing;
    });
    handleInputChange('pricing', updatedPricing);
  };

  const removePricingFeature = (pricingId: string, featureIndex: number) => {
    const updatedPricing = formData.pricing.map((pricing) => {
      if (pricing.id === pricingId) {
        return { ...pricing, features: pricing.features.filter((_, i) => i !== featureIndex) };
      }
      return pricing;
    });
    handleInputChange('pricing', updatedPricing);
  };

  const removePricing = (id: string) => {
    handleInputChange('pricing', formData.pricing.filter((pricing) => pricing.id !== id));
  };

  const addHowItWorks = () => {
    const newItem: HowItWorksItem = {
      id: Date.now().toString(),
      step: (formData.howItWorks.length + 1).toString(),
      title: 'New Step',
      description: 'Step description',
    };
    handleInputChange('howItWorks', [...formData.howItWorks, newItem]);
  };

  const updateHowItWorks = (id: string, field: keyof HowItWorksItem, value: string) => {
    const updatedItems = formData.howItWorks.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    handleInputChange('howItWorks', updatedItems);
  };

  const removeHowItWorks = (id: string) => {
    handleInputChange('howItWorks', formData.howItWorks.filter((item) => item.id !== id));
  };

  const addStatistic = () => {
    const newStat: StatisticItem = {
      id: Date.now().toString(),
      value: '0+',
      label: 'New Stat',
    };
    handleInputChange('statistics', [...formData.statistics, newStat]);
  };

  const updateStatistic = (id: string, field: keyof StatisticItem, value: string) => {
    const updatedStats = formData.statistics.map((stat) =>
      stat.id === id ? { ...stat, [field]: value } : stat
    );
    handleInputChange('statistics', updatedStats);
  };

  const removeStatistic = (id: string) => {
    handleInputChange('statistics', formData.statistics.filter((stat) => stat.id !== id));
  };

  const addTestimonial = () => {
    const newTestimonial: TestimonialItem = {
      id: Date.now().toString(),
      name: 'Customer Name',
      role: 'Job Title',
      company: 'Company Name',
      content: 'Testimonial content here...',
      rating: 5,
    };
    handleInputChange('testimonials', [...formData.testimonials, newTestimonial]);
  };

  const updateTestimonial = (id: string, field: keyof TestimonialItem, value: string | number) => {
    const updatedTestimonials = formData.testimonials.map((testimonial) =>
      testimonial.id === id ? { ...testimonial, [field]: value } : testimonial
    );
    handleInputChange('testimonials', updatedTestimonials);
  };

  const removeTestimonial = (id: string) => {
    handleInputChange('testimonials', formData.testimonials.filter((testimonial) => testimonial.id !== id));
  };

  const addFAQ = () => {
    const newFAQ: FAQItem = {
      id: Date.now().toString(),
      question: 'Your question here?',
      answer: 'Your answer here...',
    };
    handleInputChange('faqs', [...formData.faqs, newFAQ]);
  };

  const updateFAQ = (id: string, field: keyof FAQItem, value: string) => {
    const updatedFAQs = formData.faqs.map((faq) =>
      faq.id === id ? { ...faq, [field]: value } : faq
    );
    handleInputChange('faqs', updatedFAQs);
  };

  const removeFAQ = (id: string) => {
    handleInputChange('faqs', formData.faqs.filter((faq) => faq.id !== id));
  };

  const iconOptions = [
    'RocketLaunchIcon',
    'DevicePhoneMobileIcon',
    'PaintBrushIcon',
    'ChartBarIcon',
    'ShieldCheckIcon',
    'LightBulbIcon',
    'CogIcon',
    'UserGroupIcon',
  ];

  const templates = [
    { id: 'modern', name: 'Modern Business', icon: 'RectangleStackIcon', description: 'Bold design with gradient overlays' },
    { id: 'creative', name: 'Creative Agency', icon: 'SparklesIcon', description: 'Artistic layout with unique styling' },
    { id: 'minimal', name: 'Minimal Professional', icon: 'Square3Stack3DIcon', description: 'Clean and elegant simplicity' },
  ];

  const predefinedColors = [
    '#F97316',
    '#3B82F6',
    '#10B981',
    '#8B5CF6',
    '#EF4444',
    '#F59E0B',
  ];

  const updateSocialMedia = (id: string, field: keyof SocialMediaItem, value: string | boolean) => {
    const updatedSocialMedia = formData.socialMedia.map((social) =>
      social.id === id ? { ...social, [field]: value } : social
    );
    handleInputChange('socialMedia', updatedSocialMedia);
  };

  const socialMediaPlatforms = [
    { platform: 'telegram', label: 'Telegram', icon: 'ChatBubbleLeftRightIcon', color: '#0088cc', urlPrefix: 'https://t.me/' },
    { platform: 'instagram', label: 'Instagram', icon: 'CameraIcon', color: '#E4405F', urlPrefix: 'https://instagram.com/' },
    { platform: 'facebook', label: 'Facebook', icon: 'UserGroupIcon', color: '#1877F2', urlPrefix: 'https://facebook.com/' },
    { platform: 'twitter', label: 'Twitter/X', icon: 'ChatBubbleOvalLeftEllipsisIcon', color: '#1DA1F2', urlPrefix: 'https://twitter.com/' },
    { platform: 'linkedin', label: 'LinkedIn', icon: 'BriefcaseIcon', color: '#0A66C2', urlPrefix: 'https://linkedin.com/company/' },
    { platform: 'youtube', label: 'YouTube', icon: 'VideoCameraIcon', color: '#FF0000', urlPrefix: 'https://youtube.com/' },
    { platform: 'tiktok', label: 'TikTok', icon: 'MusicalNoteIcon', color: '#000000', urlPrefix: 'https://tiktok.com/@' },
    { platform: 'whatsapp', label: 'WhatsApp', icon: 'PhoneIcon', color: '#25D366', urlPrefix: 'https://wa.me/' },
  ];

  if (!isHydrated) {
    return (
      <div className="h-full bg-card rounded-lg border border-border p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-3/4"></div>
          <div className="space-y-4">
            <div className="h-10 bg-muted rounded"></div>
            <div className="h-10 bg-muted rounded"></div>
            <div className="h-10 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white rounded-xl shadow-md border border-gray-200 flex flex-col overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="font-heading text-xl font-semibold text-primary">
          Configure Your Landing Page
        </h2>
        <p className="font-caption text-sm text-muted-foreground mt-1">
          Full editing capabilities for all sections
        </p>
      </div>

      <div className="flex border-b border-gray-200 overflow-x-auto">
        {[
          { key: 'basic', label: 'Basic', icon: 'InformationCircleIcon' },
          { key: 'branding', label: 'Branding', icon: 'SwatchIcon' },
          { key: 'layout', label: 'Layout & Variants', icon: 'Squares2X2Icon' },
          { key: 'sections', label: 'Section Control', icon: 'AdjustmentsHorizontalIcon' },
          { key: 'services', label: 'Services', icon: 'BriefcaseIcon' },
          { key: 'features', label: 'Features', icon: 'SparklesIcon' },
          { key: 'pricing', label: 'Pricing', icon: 'CurrencyDollarIcon' },
          { key: 'how-it-works', label: 'How It Works', icon: 'LightBulbIcon' },
          { key: 'statistics', label: 'Statistics', icon: 'ChartBarIcon' },
          { key: 'testimonials', label: 'Testimonials', icon: 'ChatBubbleLeftIcon' },
          { key: 'faqs', label: 'FAQs', icon: 'QuestionMarkCircleIcon' },
          { key: 'telegram', label: 'Telegram', icon: 'ChatBubbleLeftRightIcon' },
          { key: 'social-media', label: 'Social Media', icon: 'ShareIcon' },
          { key: 'white-label', label: 'White Label', icon: 'BuildingOfficeIcon' },
          { key: 'seo', label: 'SEO', icon: 'MagnifyingGlassIcon' },
        ].map((section) => (
          <button
            key={section.key}
            onClick={() => setActiveSection(section.key as any)}
            className={`flex items-center gap-2 px-4 py-3 font-body text-sm font-medium border-b-2 transition-colors duration-250 ease-smooth whitespace-nowrap ${
              activeSection === section.key
                ? 'border-accent text-accent' :'border-transparent text-muted-foreground hover:text-primary'
            }`}
          >
            <Icon name={section.icon as any} size={18} />
            {section.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        {activeSection === 'basic' && (
          <>
            <div>
              <label
                htmlFor="companyName"
                className="block font-body text-sm font-medium text-primary mb-2"
              >
                Company Name <span className="text-error">*</span>
              </label>
              <input
                type="text"
                id="companyName"
                value={formData.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                onBlur={() => handleBlur('companyName')}
                className={`w-full px-4 py-2 rounded-md border ${
                  errors.companyName && touched.companyName
                    ? 'border-error focus:ring-error' :'border-input focus:ring-accent'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm text-primary`}
                placeholder="Enter your company name"
              />
              {errors.companyName && touched.companyName && (
                <p className="mt-1 font-caption text-xs text-error flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  {errors.companyName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="title"
                className="block font-body text-sm font-medium text-primary mb-2"
              >
                Main Title <span className="text-error">*</span>
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                onBlur={() => handleBlur('title')}
                className={`w-full px-4 py-2 rounded-md border ${
                  errors.title && touched.title
                    ? 'border-error focus:ring-error' :'border-input focus:ring-accent'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm text-primary`}
                placeholder="Enter your main headline"
              />
              {errors.title && touched.title && (
                <p className="mt-1 font-caption text-xs text-error flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="subtitle"
                className="block font-body text-sm font-medium text-primary mb-2"
              >
                Subtitle <span className="text-error">*</span>
              </label>
              <textarea
                id="subtitle"
                value={formData.subtitle}
                onChange={(e) => handleInputChange('subtitle', e.target.value)}
                onBlur={() => handleBlur('subtitle')}
                rows={3}
                className={`w-full px-4 py-2 rounded-md border ${
                  errors.subtitle && touched.subtitle
                    ? 'border-error focus:ring-error' :'border-input focus:ring-accent'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm text-primary resize-none`}
                placeholder="Enter a compelling subtitle"
              />
              {errors.subtitle && touched.subtitle && (
                <p className="mt-1 font-caption text-xs text-error flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  {errors.subtitle}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="ctaButtonText"
                className="block font-body text-sm font-medium text-primary mb-2"
              >
                CTA Button Text <span className="text-error">*</span>
              </label>
              <input
                type="text"
                id="ctaButtonText"
                value={formData.ctaButtonText}
                onChange={(e) => handleInputChange('ctaButtonText', e.target.value)}
                onBlur={() => handleBlur('ctaButtonText')}
                className={`w-full px-4 py-2 rounded-md border ${
                  errors.ctaButtonText && touched.ctaButtonText
                    ? 'border-error focus:ring-error' :'border-input focus:ring-accent'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm text-primary`}
                placeholder="Get Started"
              />
              {errors.ctaButtonText && touched.ctaButtonText && (
                <p className="mt-1 font-caption text-xs text-error flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  {errors.ctaButtonText}
                </p>
              )}
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-primary mb-3">
                Select Template
              </label>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'modern', name: 'Modern Business', icon: 'RectangleStackIcon', description: 'Bold design with gradient overlays' },
                  { id: 'creative', name: 'Creative Agency', icon: 'SparklesIcon', description: 'Artistic layout with unique styling' },
                  { id: 'minimal', name: 'Minimal Professional', icon: 'Square3Stack3DIcon', description: 'Clean and elegant simplicity' },
                ].map((template) => (
                  <button
                    key={template.id}
                    onClick={() => handleInputChange('selectedTemplate', template.id)}
                    className={`flex items-start gap-3 p-4 rounded-md border-2 transition-all duration-250 ease-smooth ${
                      formData.selectedTemplate === template.id
                        ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                    } focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2`}
                  >
                    <div
                      className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-md ${
                        formData.selectedTemplate === template.id
                          ? 'bg-accent text-white' :'bg-muted text-secondary'
                      }`}
                    >
                      <Icon name={template.icon as any} size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <span
                        className={`block font-body text-sm font-medium mb-1 ${
                          formData.selectedTemplate === template.id
                            ? 'text-accent' :'text-primary'
                        }`}
                      >
                        {template.name}
                      </span>
                      <span className="block font-caption text-xs text-muted-foreground">
                        {template.description}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {activeSection === 'branding' && (
          <>
            <div>
              <label className="block font-body text-sm font-medium text-primary mb-2">
                Company Logo
              </label>
              <div className="space-y-4">
                {formData.logoUrl ? (
                  <div className="relative inline-block">
                    <img
                      src={formData.logoUrl}
                      alt="Company logo preview"
                      className="w-32 h-32 object-contain border-2 border-border rounded-lg p-2 bg-white"
                    />
                    <button
                      onClick={handleLogoRemove}
                      className="absolute -top-2 -right-2 p-1.5 bg-error text-white rounded-full hover:bg-error/90 transition-colors duration-250 ease-smooth shadow-md"
                    >
                      <Icon name="XMarkIcon" size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent transition-colors duration-250 ease-smooth">
                    <Icon name="PhotoIcon" size={48} className="text-muted-foreground mx-auto mb-3" />
                    <p className="font-body text-sm text-muted-foreground mb-2">
                      No logo uploaded
                    </p>
                  </div>
                )}
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                  id="logo-upload"
                />
                <label
                  htmlFor="logo-upload"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-secondary text-secondary-foreground font-body text-sm font-medium hover:bg-secondary/90 transition-colors duration-250 ease-smooth cursor-pointer"
                >
                  <Icon name="ArrowUpTrayIcon" size={18} />
                  {formData.logoUrl ? 'Change Logo' : 'Upload Logo'}
                </label>
                <p className="font-caption text-xs text-muted-foreground">
                  Recommended: PNG or SVG, max 2MB. Square format works best.
                </p>
              </div>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-primary mb-2">
                Primary Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={formData.primaryColor}
                  onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                  className="w-12 h-12 rounded-md border border-input cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.primaryColor}
                  onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                  className="flex-1 px-4 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-mono text-sm text-primary"
                  placeholder="#F97316"
                />
              </div>
              <div className="flex gap-2 mt-3">
                {['#F97316', '#3B82F6', '#10B981', '#8B5CF6', '#EF4444', '#F59E0B'].map((color) => (
                  <button
                    key={color}
                    onClick={() => handleInputChange('primaryColor', color)}
                    className="w-8 h-8 rounded-md border-2 border-border hover:border-accent transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                    style={{ backgroundColor: color }}
                    aria-label={`Select color ${color}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-primary mb-3">
                Font Size
              </label>
              <div className="grid grid-cols-1 gap-3">
                {fontSizeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleInputChange('fontSize', option.value)}
                    className={`flex items-center justify-between p-4 rounded-md border-2 transition-all duration-250 ease-smooth ${
                      formData.fontSize === option.value
                        ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                    } focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2`}
                  >
                    <div className="flex-1 text-left">
                      <span
                        className={`block font-body text-sm font-medium mb-1 ${
                          formData.fontSize === option.value ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {option.label}
                      </span>
                      <span className="block font-caption text-xs text-muted-foreground">
                        {option.description}
                      </span>
                    </div>
                    {formData.fontSize === option.value && (
                      <Icon name="CheckCircleIcon" size={20} className="text-accent flex-shrink-0 ml-3" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-primary mb-3">
                Font Family
              </label>
              <div className="grid grid-cols-1 gap-3">
                {fontFamilyOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleInputChange('fontFamily', option.value)}
                    className={`flex items-center justify-between p-4 rounded-md border-2 transition-all duration-250 ease-smooth ${
                      formData.fontFamily === option.value
                        ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                    } focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2`}
                  >
                    <div className="flex-1 text-left">
                      <span
                        className={`block font-body text-sm font-medium mb-1 ${
                          formData.fontFamily === option.value ? 'text-accent' : 'text-primary'
                        }`}
                        style={{ fontFamily: option.value === 'inter' ? 'Inter' : option.value === 'roboto' ? 'Roboto' : option.value === 'poppins' ? 'Poppins' : option.value === 'montserrat' ? 'Montserrat' : option.value === 'playfair' ? 'Playfair Display' : 'Lato' }}
                      >
                        {option.label}
                      </span>
                      <span className="block font-caption text-xs text-muted-foreground">
                        {option.description}
                      </span>
                    </div>
                    {formData.fontFamily === option.value && (
                      <Icon name="CheckCircleIcon" size={20} className="text-accent flex-shrink-0 ml-3" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-3">Navbar Variants</h3>
              <p className="font-body text-sm text-muted-foreground mb-4">
                Choose the navigation bar style that best fits your brand
              </p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { value: 'classic', label: 'Classic', description: 'Traditional horizontal navbar with logo and links', icon: 'Bars3Icon' },
                  { value: 'centered', label: 'Centered', description: 'Logo and navigation centered for modern look', icon: 'Bars3CenterLeftIcon' },
                  { value: 'minimal', label: 'Minimal', description: 'Clean design with essential elements only', icon: 'MinusIcon' },
                  { value: 'sidebar', label: 'Sidebar', description: 'Vertical navigation panel for comprehensive menus', icon: 'Bars3BottomLeftIcon' },
                ].map((variant) => (
                  <button
                    key={variant.value}
                    onClick={() => handleInputChange('navbarVariant', variant.value)}
                    className={`flex items-start gap-3 p-4 rounded-lg border-2 transition-all duration-250 ease-smooth ${
                      formData.navbarVariant === variant.value
                        ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-md ${
                        formData.navbarVariant === variant.value
                          ? 'bg-accent text-white' :'bg-muted text-secondary'
                      }`}
                    >
                      <Icon name={variant.icon as any} size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <span
                        className={`block font-body text-sm font-medium mb-1 ${
                          formData.navbarVariant === variant.value ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {variant.label}
                      </span>
                      <span className="block font-caption text-xs text-muted-foreground">
                        {variant.description}
                      </span>
                    </div>
                    {formData.navbarVariant === variant.value && (
                      <Icon name="CheckCircleIcon" size={20} className="text-accent flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-3">Hero Section Variants</h3>
              <p className="font-body text-sm text-muted-foreground mb-4">
                Select the hero section layout that makes the best first impression
              </p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { value: 'centered', label: 'Centered', description: 'Classic centered hero with title and CTA button', icon: 'RectangleStackIcon' },
                  { value: 'split', label: 'Split Screen', description: 'Content on one side, image/visual on the other', icon: 'ViewColumnsIcon' },
                  { value: 'fullscreen', label: 'Fullscreen', description: 'Full viewport hero with background image overlay', icon: 'Square3Stack3DIcon' },
                  { value: 'video', label: 'Video Background', description: 'Hero with video background for dynamic impact', icon: 'VideoCameraIcon' },
                ].map((variant) => (
                  <button
                    key={variant.value}
                    onClick={() => handleInputChange('heroVariant', variant.value)}
                    className={`flex items-start gap-3 p-4 rounded-lg border-2 transition-all duration-250 ease-smooth ${
                      formData.heroVariant === variant.value
                        ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-md ${
                        formData.heroVariant === variant.value
                          ? 'bg-accent text-white' :'bg-muted text-secondary'
                      }`}
                    >
                      <Icon name={variant.icon as any} size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <span
                        className={`block font-body text-sm font-medium mb-1 ${
                          formData.heroVariant === variant.value ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {variant.label}
                      </span>
                      <span className="block font-caption text-xs text-muted-foreground">
                        {variant.description}
                      </span>
                    </div>
                    {formData.heroVariant === variant.value && (
                      <Icon name="CheckCircleIcon" size={20} className="text-accent flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {activeSection === 'layout' && (
          <>
            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-3">Navbar Variants</h3>
              <p className="font-body text-sm text-muted-foreground mb-4">
                Choose the navigation bar style that best fits your brand
              </p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { value: 'classic', label: 'Classic', description: 'Traditional horizontal navbar with logo and links', icon: 'Bars3Icon' },
                  { value: 'centered', label: 'Centered', description: 'Logo and navigation centered for modern look', icon: 'Bars3CenterLeftIcon' },
                  { value: 'minimal', label: 'Minimal', description: 'Clean design with essential elements only', icon: 'MinusIcon' },
                  { value: 'sidebar', label: 'Sidebar', description: 'Vertical navigation panel for comprehensive menus', icon: 'Bars3BottomLeftIcon' },
                ].map((variant) => (
                  <button
                    key={variant.value}
                    onClick={() => handleInputChange('navbarVariant', variant.value)}
                    className={`flex items-start gap-3 p-4 rounded-lg border-2 transition-all duration-250 ease-smooth ${
                      formData.navbarVariant === variant.value
                        ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-md ${
                        formData.navbarVariant === variant.value
                          ? 'bg-accent text-white' :'bg-muted text-secondary'
                      }`}
                    >
                      <Icon name={variant.icon as any} size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <span
                        className={`block font-body text-sm font-medium mb-1 ${
                          formData.navbarVariant === variant.value ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {variant.label}
                      </span>
                      <span className="block font-caption text-xs text-muted-foreground">
                        {variant.description}
                      </span>
                    </div>
                    {formData.navbarVariant === variant.value && (
                      <Icon name="CheckCircleIcon" size={20} className="text-accent flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-3">Hero Section Variants</h3>
              <p className="font-body text-sm text-muted-foreground mb-4">
                Select the hero section layout that makes the best first impression
              </p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { value: 'centered', label: 'Centered', description: 'Classic centered hero with title and CTA button', icon: 'RectangleStackIcon' },
                  { value: 'split', label: 'Split Screen', description: 'Content on one side, image/visual on the other', icon: 'ViewColumnsIcon' },
                  { value: 'fullscreen', label: 'Fullscreen', description: 'Full viewport hero with background image overlay', icon: 'Square3Stack3DIcon' },
                  { value: 'video', label: 'Video Background', description: 'Hero with video background for dynamic impact', icon: 'VideoCameraIcon' },
                ].map((variant) => (
                  <button
                    key={variant.value}
                    onClick={() => handleInputChange('heroVariant', variant.value)}
                    className={`flex items-start gap-3 p-4 rounded-lg border-2 transition-all duration-250 ease-smooth ${
                      formData.heroVariant === variant.value
                        ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-md ${
                        formData.heroVariant === variant.value
                          ? 'bg-accent text-white' :'bg-muted text-secondary'
                      }`}
                    >
                      <Icon name={variant.icon as any} size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <span
                        className={`block font-body text-sm font-medium mb-1 ${
                          formData.heroVariant === variant.value ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {variant.label}
                      </span>
                      <span className="block font-caption text-xs text-muted-foreground">
                        {variant.description}
                      </span>
                    </div>
                    {formData.heroVariant === variant.value && (
                      <Icon name="CheckCircleIcon" size={20} className="text-accent flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {activeSection === 'sections' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-2">Section Visibility</h3>
              <p className="font-body text-sm text-muted-foreground mb-6">
                Toggle sections on/off to customize your landing page layout
              </p>
            </div>

            <div className="space-y-3">
              {[
                { key: 'navbar', label: 'Navigation Bar', description: 'Top navigation menu with logo and links', icon: 'Bars3Icon' },
                { key: 'hero', label: 'Hero Section', description: 'Main headline and call-to-action area', icon: 'RocketLaunchIcon' },
                { key: 'services', label: 'Services Section', description: 'Showcase your service offerings', icon: 'BriefcaseIcon' },
                { key: 'features', label: 'Features Section', description: 'Highlight key product features', icon: 'SparklesIcon' },
                { key: 'pricing', label: 'Pricing Plans', description: 'Display pricing tiers and packages', icon: 'CurrencyDollarIcon' },
                { key: 'howItWorks', label: 'How It Works', description: 'Step-by-step process explanation', icon: 'LightBulbIcon' },
                { key: 'statistics', label: 'Statistics', description: 'Show impressive numbers and metrics', icon: 'ChartBarIcon' },
                { key: 'testimonials', label: 'Testimonials', description: 'Customer reviews and social proof', icon: 'ChatBubbleLeftIcon' },
                { key: 'faqs', label: 'FAQs', description: 'Frequently asked questions', icon: 'QuestionMarkCircleIcon' },
                { key: 'contact', label: 'Contact Form', description: 'Get in touch section with form', icon: 'EnvelopeIcon' },
                { key: 'cta', label: 'Call-to-Action', description: 'Final conversion section', icon: 'MegaphoneIcon' },
                { key: 'socialMedia', label: 'Social Media Links', description: 'Social media icons and links in footer', icon: 'ShareIcon' },
              ].map((section) => (
                <div
                  key={section.key}
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors duration-250 ease-smooth"
                >
                  <div
                    className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-md"
                    style={{ backgroundColor: `${formData.primaryColor || '#F97316'}15` }}
                  >
                    <Icon
                      name={section.icon as any}
                      size={20}
                      style={{ color: formData.primaryColor || '#F97316' }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-body text-sm font-medium text-primary">
                        {section.label}
                      </span>
                      {!formData.enabledSections[section.key as keyof typeof formData.enabledSections] && (
                        <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-caption text-xs">
                          Hidden
                        </span>
                      )}
                    </div>
                    <p className="font-caption text-xs text-muted-foreground">
                      {section.description}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.enabledSections[section.key as keyof typeof formData.enabledSections]}
                      onChange={(e) => {
                        handleInputChange('enabledSections', {
                          ...formData.enabledSections,
                          [section.key]: e.target.checked,
                        });
                      }}
                      className="sr-only peer"
                    />
                    <div
                      className="w-11 h-6 bg-muted rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                      style={{
                        backgroundColor: formData.enabledSections[section.key as keyof typeof formData.enabledSections]
                          ? formData.primaryColor || '#F97316'
                          : undefined,
                      }}
                    ></div>
                  </label>
                </div>
              ))}
            </div>

            <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
              <div className="flex gap-3">
                <Icon name="InformationCircleIcon" size={20} className="text-accent flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-body text-sm text-primary font-medium">Layout Tips:</p>
                  <ul className="font-caption text-xs text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Enable at least navbar and hero for a complete landing page</li>
                    <li>Services and features sections work great together</li>
                    <li>Add testimonials for social proof and credibility</li>
                    <li>Include contact form to capture leads effectively</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'services' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-primary">Services Section</h3>
              <button
                onClick={addService}
                className="px-4 py-2 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="PlusIcon" size={18} />
                Add Service
              </button>
            </div>

            {formData.services.map((service, index) => (
              <div key={service.id} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm font-medium text-primary">Service {index + 1}</span>
                  <button
                    onClick={() => removeService(service.id)}
                    className="p-1 text-error hover:bg-error/10 rounded transition-colors duration-250 ease-smooth"
                  >
                    <Icon name="TrashIcon" size={18} />
                  </button>
                </div>
                
                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Icon
                  </label>
                  <select
                    value={service.icon}
                    onChange={(e) => updateService(service.id, 'icon', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  >
                    {iconOptions.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon.replace('Icon', '')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={service.title}
                    onChange={(e) => updateService(service.id, 'title', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                    placeholder="Service title"
                  />
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Description
                  </label>
                  <textarea
                    value={service.description}
                    onChange={(e) => updateService(service.id, 'description', e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                    placeholder="Service description"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'features' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-primary">Key Features</h3>
              <button
                onClick={addFeature}
                className="px-4 py-2 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="PlusIcon" size={18} />
                Add Feature
              </button>
            </div>

            {formData.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="text"
                  value={feature}
                  onChange={(e) => updateFeature(index, e.target.value)}
                  className="flex-1 px-4 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  placeholder="Feature description"
                />
                <button
                  onClick={() => removeFeature(index)}
                  className="p-2 text-error hover:bg-error/10 rounded transition-colors duration-250 ease-smooth"
                >
                  <Icon name="TrashIcon" size={18} />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'pricing' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-primary">Pricing Plans</h3>
              <button
                onClick={addPricing}
                className="px-4 py-2 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="PlusIcon" size={18} />
                Add Plan
              </button>
            </div>

            {formData.pricing.map((pricing, index) => (
              <div key={pricing.id} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm font-medium text-primary">Plan {index + 1}</span>
                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-2 font-body text-xs text-muted-foreground">
                      <input
                        type="checkbox"
                        checked={pricing.highlighted}
                        onChange={(e) => updatePricing(pricing.id, 'highlighted', e.target.checked)}
                        className="rounded border-input text-accent focus:ring-accent"
                      />
                      Highlight
                    </label>
                    <button
                      onClick={() => removePricing(pricing.id)}
                      className="p-1 text-error hover:bg-error/10 rounded transition-colors duration-250 ease-smooth"
                    >
                      <Icon name="TrashIcon" size={18} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                      Plan Name
                    </label>
                    <input
                      type="text"
                      value={pricing.name}
                      onChange={(e) => updatePricing(pricing.id, 'name', e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                      placeholder="Plan name"
                    />
                  </div>

                  <div>
                    <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                      Price
                    </label>
                    <input
                      type="text"
                      value={pricing.price}
                      onChange={(e) => updatePricing(pricing.id, 'price', e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                      placeholder="$0/mo"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="font-body text-xs font-medium text-muted-foreground">
                      Features
                    </label>
                    <button
                      onClick={() => addPricingFeature(pricing.id)}
                      className="px-2 py-1 rounded text-accent hover:bg-accent/10 font-body text-xs font-medium transition-colors duration-250 ease-smooth flex items-center gap-1"
                    >
                      <Icon name="PlusIcon" size={14} />
                      Add
                    </button>
                  </div>

                  <div className="space-y-2">
                    {pricing.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={feature}
                          onChange={(e) => updatePricingFeature(pricing.id, featureIndex, e.target.value)}
                          className="flex-1 px-3 py-1.5 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-xs text-primary"
                          placeholder="Feature"
                        />
                        <button
                          onClick={() => removePricingFeature(pricing.id, featureIndex)}
                          className="p-1 text-error hover:bg-error/10 rounded transition-colors duration-250 ease-smooth"
                        >
                          <Icon name="XMarkIcon" size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'how-it-works' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-primary">How It Works Section</h3>
              <button
                onClick={addHowItWorks}
                className="px-4 py-2 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="PlusIcon" size={18} />
                Add Step
              </button>
            </div>

            {formData.howItWorks.map((item, index) => (
              <div key={item.id} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm font-medium text-primary">Step {index + 1}</span>
                  <button
                    onClick={() => removeHowItWorks(item.id)}
                    className="p-1 text-error hover:bg-error/10 rounded transition-colors duration-250 ease-smooth"
                  >
                    <Icon name="TrashIcon" size={18} />
                  </button>
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Step Number
                  </label>
                  <input
                    type="text"
                    value={item.step}
                    onChange={(e) => updateHowItWorks(item.id, 'step', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                    placeholder="1"
                  />
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateHowItWorks(item.id, 'title', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                    placeholder="Step title"
                  />
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Description
                  </label>
                  <textarea
                    value={item.description}
                    onChange={(e) => updateHowItWorks(item.id, 'description', e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                    placeholder="Step description"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'statistics' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-primary">Statistics Section</h3>
              <button
                onClick={addStatistic}
                className="px-4 py-2 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="PlusIcon" size={18} />
                Add Statistic
              </button>
            </div>

            {formData.statistics.map((stat, index) => (
              <div key={stat.id} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm font-medium text-primary">Statistic {index + 1}</span>
                  <button
                    onClick={() => removeStatistic(stat.id)}
                    className="p-1 text-error hover:bg-error/10 rounded transition-colors duration-250 ease-smooth"
                  >
                    <Icon name="TrashIcon" size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                      Value
                    </label>
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => updateStatistic(stat.id, 'value', e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                      placeholder="10K+"
                    />
                  </div>

                  <div>
                    <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                      Label
                    </label>
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => updateStatistic(stat.id, 'label', e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                      placeholder="Active Users"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'testimonials' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-primary">Testimonials Section</h3>
              <button
                onClick={addTestimonial}
                className="px-4 py-2 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="PlusIcon" size={18} />
                Add Testimonial
              </button>
            </div>

            {formData.testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm font-medium text-primary">Testimonial {index + 1}</span>
                  <button
                    onClick={() => removeTestimonial(testimonial.id)}
                    className="p-1 text-error hover:bg-error/10 rounded transition-colors duration-250 ease-smooth"
                  >
                    <Icon name="TrashIcon" size={18} />
                  </button>
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    value={testimonial.name}
                    onChange={(e) => updateTestimonial(testimonial.id, 'name', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                      Role/Title
                    </label>
                    <input
                      type="text"
                      value={testimonial.role}
                      onChange={(e) => updateTestimonial(testimonial.id, 'role', e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                      placeholder="CEO"
                    />
                  </div>

                  <div>
                    <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                      Company
                    </label>
                    <input
                      type="text"
                      value={testimonial.company}
                      onChange={(e) => updateTestimonial(testimonial.id, 'company', e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                      placeholder="Company Inc"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Testimonial Content
                  </label>
                  <textarea
                    value={testimonial.content}
                    onChange={(e) => updateTestimonial(testimonial.id, 'content', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                    placeholder="Customer testimonial..."
                  />
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Rating (1-5 stars)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={testimonial.rating}
                    onChange={(e) => updateTestimonial(testimonial.id, 'rating', parseInt(e.target.value) || 5)}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'faqs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-primary">FAQs Section</h3>
              <button
                onClick={addFAQ}
                className="px-4 py-2 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="PlusIcon" size={18} />
                Add FAQ
              </button>
            </div>

            {formData.faqs.map((faq, index) => (
              <div key={faq.id} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm font-medium text-primary">FAQ {index + 1}</span>
                  <button
                    onClick={() => removeFAQ(faq.id)}
                    className="p-1 text-error hover:bg-error/10 rounded transition-colors duration-250 ease-smooth"
                  >
                    <Icon name="TrashIcon" size={18} />
                  </button>
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Question
                  </label>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => updateFAQ(faq.id, 'question', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                    placeholder="Your question here?"
                  />
                </div>

                <div>
                  <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                    Answer
                  </label>
                  <textarea
                    value={faq.answer}
                    onChange={(e) => updateFAQ(faq.id, 'answer', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                    placeholder="Your answer here..."
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'telegram' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                Telegram Integration
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                Configure Telegram bot to receive contact form submissions directly to your channel
              </p>
            </div>

            <div>
              <label
                htmlFor="telegramBotToken"
                className="block font-body text-sm font-medium text-primary mb-2"
              >
                Telegram Bot Token <span className="text-error">*</span>
              </label>
              <input
                type="text"
                id="telegramBotToken"
                value={formData.telegramBotToken}
                onChange={(e) => handleInputChange('telegramBotToken', e.target.value)}
                onBlur={() => handleBlur('telegramBotToken')}
                className={`w-full px-4 py-2 rounded-md border ${
                  errors.telegramBotToken && touched.telegramBotToken
                    ? 'border-error focus:ring-error' :'border-input focus:ring-accent'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 font-mono text-sm text-primary`}
                placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz"
              />
              {errors.telegramBotToken && touched.telegramBotToken && (
                <p className="mt-1 font-caption text-xs text-error flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  {errors.telegramBotToken}
                </p>
              )}
              <p className="mt-2 font-caption text-xs text-muted-foreground">
                Get your bot token from{' '}
                <a
                  href="https://t.me/botfather"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  @BotFather
                </a>
              </p>
            </div>

            <div>
              <label
                htmlFor="telegramChannelId"
                className="block font-body text-sm font-medium text-primary mb-2"
              >
                Telegram Channel/Chat ID <span className="text-error">*</span>
              </label>
              <input
                type="text"
                id="telegramChannelId"
                value={formData.telegramChannelId}
                onChange={(e) => handleInputChange('telegramChannelId', e.target.value)}
                onBlur={() => handleBlur('telegramChannelId')}
                className={`w-full px-4 py-2 rounded-md border ${
                  errors.telegramChannelId && touched.telegramChannelId
                    ? 'border-error focus:ring-error' :'border-input focus:ring-accent'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 font-mono text-sm text-primary`}
                placeholder="@yourchannel or -1001234567890"
              />
              {errors.telegramChannelId && touched.telegramChannelId && (
                <p className="mt-1 font-caption text-xs text-error flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  {errors.telegramChannelId}
                </p>
              )}
              <p className="mt-2 font-caption text-xs text-muted-foreground">
                Use @username for public channels or numeric ID for private chats/channels
              </p>
            </div>

            <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
              <div className="flex gap-3">
                <Icon name="InformationCircleIcon" size={20} className="text-accent flex-shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p className="font-body text-sm text-primary font-medium">Setup Instructions:</p>
                  <ol className="font-caption text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                    <li>Create a bot using @BotFather on Telegram</li>
                    <li>Copy the bot token and paste it above</li>
                    <li>Add your bot to the target channel/chat as administrator</li>
                    <li>Get the channel/chat ID and paste it above</li>
                    <li>Contact form submissions will be sent to your Telegram</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'social-media' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                Social Media Links
              </h3>
              <p className="font-body text-sm text-muted-foreground mb-6">
                Configure your social media profiles. All fields are fully editable and can be enabled/disabled individually.
              </p>
            </div>

            <div className="space-y-4">
              {formData.socialMedia.map((social) => {
                const platformInfo = socialMediaPlatforms.find(p => p.platform === social.platform);
                if (!platformInfo) return null;

                return (
                  <div
                    key={social.id}
                    className={`p-4 rounded-lg border-2 transition-all duration-250 ease-smooth ${
                      social.enabled
                        ? 'border-accent/50 bg-accent/5' :'border-border bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg"
                        style={{ backgroundColor: `${platformInfo.color}15` }}
                      >
                        <Icon
                          name={platformInfo.icon as any}
                          size={24}
                          style={{ color: platformInfo.color }}
                        />
                      </div>

                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-body text-base font-semibold text-primary">
                              {platformInfo.label}
                            </h4>
                            <p className="font-caption text-xs text-muted-foreground mt-0.5">
                              {platformInfo.urlPrefix}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={social.enabled}
                              onChange={(e) => updateSocialMedia(social.id, 'enabled', e.target.checked)}
                              className="sr-only peer"
                            />
                            <div
                              className="w-11 h-6 bg-muted rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                              style={{
                                backgroundColor: social.enabled ? platformInfo.color : undefined,
                              }}
                            ></div>
                          </label>
                        </div>

                        {social.enabled && (
                          <>
                            <div>
                              <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                                Username/Handle
                              </label>
                              <div className="flex items-center gap-2">
                                <span
                                  className="px-3 py-2 rounded-l-md border border-r-0 border-input bg-muted font-mono text-xs text-muted-foreground"
                                  style={{ color: platformInfo.color }}
                                >
                                  @
                                </span>
                                <input
                                  type="text"
                                  value={social.username}
                                  onChange={(e) => updateSocialMedia(social.id, 'username', e.target.value)}
                                  className="flex-1 px-3 py-2 rounded-r-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                                  placeholder="yourusername"
                                  style={{ borderColor: social.username ? platformInfo.color : undefined }}
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                                Full Profile URL
                              </label>
                              <input
                                type="url"
                                value={social.url}
                                onChange={(e) => updateSocialMedia(social.id, 'url', e.target.value)}
                                className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-mono text-xs text-primary"
                                placeholder={`${platformInfo.urlPrefix}yourusername`}
                                style={{ borderColor: social.url ? platformInfo.color : undefined }}
                              />
                              <p className="mt-1 font-caption text-xs text-muted-foreground">
                                Enter complete URL including https://
                              </p>
                            </div>

                            {social.username && social.url && (
                              <div className="p-3 bg-success/10 border border-success/20 rounded-md">
                                <div className="flex items-start gap-2">
                                  <Icon name="CheckCircleIcon" size={16} className="text-success flex-shrink-0 mt-0.5" />
                                  <div>
                                    <p className="font-body text-xs text-success font-medium">
                                      {platformInfo.label} configured successfully!
                                    </p>
                                    <a
                                      href={social.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="font-caption text-xs text-success hover:underline flex items-center gap-1 mt-1"
                                    >
                                      Preview profile
                                      <Icon name="ArrowTopRightOnSquareIcon" size={12} />
                                    </a>
                                  </div>
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
              <div className="flex gap-3">
                <Icon name="InformationCircleIcon" size={20} className="text-accent flex-shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p className="font-body text-sm text-primary font-medium">Social Media Tips:</p>
                  <ul className="font-caption text-xs text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Enable only the platforms you actively use</li>
                    <li>Use complete URLs for better SEO and user experience</li>
                    <li>Keep usernames consistent across all platforms</li>
                    <li>Verify links work correctly before publishing</li>
                    <li>Social media links will appear in footer and contact sections</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="ChartBarIcon" size={18} className="text-blue-600" />
                  <h4 className="font-body text-sm font-semibold text-blue-900">Enabled</h4>
                </div>
                <p className="font-heading text-2xl font-bold text-blue-600">
                  {formData.socialMedia.filter(s => s.enabled).length}
                </p>
                <p className="font-caption text-xs text-blue-700 mt-1">
                  Active platforms
                </p>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="CheckBadgeIcon" size={18} className="text-green-600" />
                  <h4 className="font-body text-sm font-semibold text-green-900">Configured</h4>
                </div>
                <p className="font-heading text-2xl font-bold text-green-600">
                  {formData.socialMedia.filter(s => s.enabled && s.url && s.username).length}
                </p>
                <p className="font-caption text-xs text-green-700 mt-1">
                  Fully set up
                </p>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'white-label' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-2">White Label Settings</h3>
              <p className="font-body text-sm text-muted-foreground mb-6">
                Customize branding and appearance for client projects
              </p>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-primary mb-2">
                Secondary Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={formData.secondaryColor}
                  onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                  className="w-12 h-12 rounded-md border border-input cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.secondaryColor}
                  onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                  className="flex-1 px-4 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-mono text-sm text-primary"
                  placeholder="#10B981"
                />
              </div>
              <p className="mt-2 font-caption text-xs text-muted-foreground">
                Used for accents, buttons, and highlights
              </p>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-primary mb-2">
                Favicon URL
              </label>
              <input
                type="url"
                value={formData.faviconUrl}
                onChange={(e) => handleInputChange('faviconUrl', e.target.value)}
                className="w-full px-4 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                placeholder="https://example.com/favicon.ico"
              />
              <p className="mt-2 font-caption text-xs text-muted-foreground">
                Recommended: 32x32px or 64x64px (ICO or PNG format)
              </p>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-primary mb-2">
                Footer Text
              </label>
              <textarea
                value={formData.footerText}
                onChange={(e) => handleInputChange('footerText', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                placeholder="© 2025 Your Company. All rights reserved."
              />
              <p className="mt-2 font-caption text-xs text-muted-foreground">
                Displayed at the bottom of your landing page
              </p>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex-1">
                <h4 className="font-body text-sm font-medium text-primary mb-1">
                  Remove "Powered by" Badge
                </h4>
                <p className="font-caption text-xs text-muted-foreground">
                  Hide platform branding from your landing pages
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.removePoweredBy}
                  onChange={(e) => handleInputChange('removePoweredBy', e.target.checked)}
                  className="sr-only peer"
                />
                <div
                  className="w-11 h-6 bg-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                  style={{
                    backgroundColor: formData.removePoweredBy ? formData.primaryColor : undefined,
                  }}
                ></div>
              </label>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-primary mb-2">
                Custom Domain
              </label>
              <input
                type="text"
                value={formData.customDomain}
                onChange={(e) => handleInputChange('customDomain', e.target.value)}
                className="w-full px-4 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                placeholder="pages.yourcompany.com"
              />
              <p className="mt-2 font-caption text-xs text-muted-foreground">
                Enter your custom subdomain (without http:// or https://)
              </p>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex gap-3">
                <Icon name="InformationCircleIcon" size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-body text-sm font-medium text-blue-900 mb-1">
                    DNS Configuration Required
                  </h4>
                  <p className="font-caption text-xs text-blue-700">
                    To use a custom domain, you'll need to configure DNS settings. Contact support for assistance with CNAME records setup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'seo' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-2">SEO Optimization</h3>
              <p className="font-body text-sm text-muted-foreground mb-6">
                Optimize your landing page for search engines and social media
              </p>
            </div>

            {/* Basic SEO */}
            <div className="space-y-4 p-4 bg-muted rounded-lg">
              <h4 className="font-body text-base font-semibold text-primary flex items-center gap-2">
                <Icon name="DocumentTextIcon" size={20} />
                Basic SEO
              </h4>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  Page Title
                </label>
                <input
                  type="text"
                  value={formData.seoTitle}
                  onChange={(e) => handleInputChange('seoTitle', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  placeholder="Your page title (50-60 characters)"
                />
                <p className="mt-1 font-caption text-xs text-muted-foreground">
                  {formData.seoTitle.length} characters {formData.seoTitle.length < 50 ? '(too short)' : formData.seoTitle.length > 60 ? '(too long)' : '(optimal)'}
                </p>
              </div>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  Meta Description
                </label>
                <textarea
                  value={formData.seoDescription}
                  onChange={(e) => handleInputChange('seoDescription', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                  placeholder="Brief description (150-160 characters)"
                />
                <p className="mt-1 font-caption text-xs text-muted-foreground">
                  {formData.seoDescription.length} characters {formData.seoDescription.length < 150 ? '(too short)' : formData.seoDescription.length > 160 ? '(too long)' : '(optimal)'}
                </p>
              </div>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  Keywords (comma separated)
                </label>
                <input
                  type="text"
                  value={formData.seoKeywords}
                  onChange={(e) => handleInputChange('seoKeywords', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  placeholder="keyword1, keyword2, keyword3"
                />
              </div>
            </div>

            {/* Open Graph */}
            <div className="space-y-4 p-4 bg-muted rounded-lg">
              <h4 className="font-body text-base font-semibold text-primary flex items-center gap-2">
                <Icon name="ShareIcon" size={20} />
                Open Graph (Facebook/LinkedIn)
              </h4>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  OG Title
                </label>
                <input
                  type="text"
                  value={formData.ogTitle}
                  onChange={(e) => handleInputChange('ogTitle', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  placeholder="Title for social sharing"
                />
              </div>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  OG Description
                </label>
                <textarea
                  value={formData.ogDescription}
                  onChange={(e) => handleInputChange('ogDescription', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                  placeholder="Description for social media"
                />
              </div>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  OG Image URL
                </label>
                <input
                  type="url"
                  value={formData.ogImage}
                  onChange={(e) => handleInputChange('ogImage', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  placeholder="https://example.com/image.jpg"
                />
                <p className="mt-1 font-caption text-xs text-muted-foreground">
                  Recommended: 1200x630 pixels
                </p>
              </div>
            </div>

            {/* Twitter Card */}
            <div className="space-y-4 p-4 bg-muted rounded-lg">
              <h4 className="font-body text-base font-semibold text-primary flex items-center gap-2">
                <Icon name="ChatBubbleLeftRightIcon" size={20} />
                Twitter Card
              </h4>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  Twitter Title
                </label>
                <input
                  type="text"
                  value={formData.twitterTitle}
                  onChange={(e) => handleInputChange('twitterTitle', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  placeholder="Title for Twitter sharing"
                />
              </div>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  Twitter Description
                </label>
                <textarea
                  value={formData.twitterDescription}
                  onChange={(e) => handleInputChange('twitterDescription', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                  placeholder="Description for Twitter card"
                />
              </div>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  Twitter Image URL
                </label>
                <input
                  type="url"
                  value={formData.twitterImage}
                  onChange={(e) => handleInputChange('twitterImage', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  placeholder="https://example.com/image.jpg"
                />
                <p className="mt-1 font-caption text-xs text-muted-foreground">
                  Recommended: 1200x675 pixels
                </p>
              </div>
            </div>

            {/* Advanced SEO */}
            <div className="space-y-4 p-4 bg-muted rounded-lg">
              <h4 className="font-body text-base font-semibold text-primary flex items-center gap-2">
                <Icon name="Cog6ToothIcon" size={20} />
                Advanced Settings
              </h4>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  Canonical URL
                </label>
                <input
                  type="url"
                  value={formData.canonicalUrl}
                  onChange={(e) => handleInputChange('canonicalUrl', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                  placeholder="https://yourdomain.com/page"
                />
                <p className="mt-1 font-caption text-xs text-muted-foreground">
                  Helps prevent duplicate content issues
                </p>
              </div>

              <div>
                <label className="block font-body text-xs font-medium text-muted-foreground mb-1">
                  Robots Meta Tag
                </label>
                <select
                  value={formData.robots}
                  onChange={(e) => handleInputChange('robots', e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                >
                  <option value="index, follow">Index & Follow (Recommended)</option>
                  <option value="index, nofollow">Index & No Follow</option>
                  <option value="noindex, follow">No Index & Follow</option>
                  <option value="noindex, nofollow">No Index & No Follow</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex gap-3">
                <Icon name="CheckCircleIcon" size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-body text-sm font-medium text-green-900 mb-1">
                    SEO Tips
                  </h4>
                  <ul className="font-caption text-xs text-green-700 space-y-1 list-disc list-inside">
                    <li>Keep titles under 60 characters for best display</li>
                    <li>Meta descriptions should be 150-160 characters</li>
                    <li>Use unique images for social sharing (1200x630px)</li>
                    <li>Include target keywords naturally in your content</li>
                    <li>Set canonical URLs to avoid duplicate content penalties</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 p-4 bg-gray-50 space-y-2">
        <button
          onClick={onSaveDraft}
          className="w-full px-4 py-3 rounded-md bg-secondary text-secondary-foreground font-body text-sm font-medium hover:bg-secondary/90 transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 flex items-center justify-center gap-2"
        >
          <Icon name="BookmarkIcon" size={18} />
          Save Draft
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onExportHTML}
            className="px-4 py-3 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 flex items-center justify-center gap-2"
          >
            <Icon name="CodeBracketIcon" size={18} />
            Export HTML
          </button>
          <button
            onClick={onExportReact}
            className="px-4 py-3 rounded-md bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 flex items-center justify-center gap-2"
          >
            <Icon name="CommandLineIcon" size={18} />
            Export React
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfigurationForm;