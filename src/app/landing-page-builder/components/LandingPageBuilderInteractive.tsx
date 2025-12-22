'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import ConfigurationForm from './ConfigurationForm';
import PreviewArea from './PreviewArea';
import MobileTabView from './MobileTabView';
import OnboardingTour from './OnboardingTour';
import AISuggestions from './AISuggestions';
import TutorialHelper from './TutorialHelper';
import ProgressTracker from './ProgressTracker';
import CollaborationPanel from './CollaborationPanel';
import SocialShare from './SocialShare';

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface PricingItem {
  id: string;
  name: string;
  price: string;
  features: string[];
  highlighted: boolean;
}

export interface HowItWorksItem {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface StatisticItem {
  id: string;
  value: string;
  label: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialMediaItem {
  id: string;
  platform: 'telegram' | 'instagram' | 'facebook' | 'twitter' | 'linkedin' | 'youtube' | 'tiktok' | 'whatsapp';
  url: string;
  username: string;
  enabled: boolean;
}

export interface FormData {
  companyName: string;
  title: string;
  subtitle: string;
  primaryColor: string;
  ctaButtonText: string;
  selectedTemplate: string;
  navbarVariant: 'classic' | 'centered' | 'minimal' | 'sidebar';
  heroVariant: 'centered' | 'split' | 'fullscreen' | 'video';
  services: ServiceItem[];
  features: string[];
  pricing: PricingItem[];
  howItWorks: HowItWorksItem[];
  statistics: StatisticItem[];
  testimonials: TestimonialItem[];
  faqs: FAQItem[];
  telegramBotToken: string;
  telegramChannelId: string;
  logoUrl: string;
  fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  fontFamily: 'inter' | 'roboto' | 'poppins' | 'montserrat' | 'playfair' | 'lato';
  socialMedia: SocialMediaItem[];
  enabledSections: {
    navbar: boolean;
    hero: boolean;
    services: boolean;
    features: boolean;
    pricing: boolean;
    howItWorks: boolean;
    statistics: boolean;
    testimonials: boolean;
    faqs: boolean;
    contact: boolean;
    cta: boolean;
    socialMedia: boolean;
  };
  // White Label Settings
  secondaryColor: string;
  faviconUrl: string;
  footerText: string;
  removePoweredBy: boolean;
  customDomain: string;
  // SEO Settings
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  canonicalUrl: string;
  robots: string;
}

const LandingPageBuilderInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isFirstVisit, setIsFirstVisit] = useState(false);
  const [leftPanelWidth, setLeftPanelWidth] = useState(33.33); // percentage
  const [isResizing, setIsResizing] = useState(false);
  const [isPreviewMaximized, setIsPreviewMaximized] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    title: '',
    subtitle: '',
    primaryColor: '#F97316',
    ctaButtonText: 'Get Started',
    selectedTemplate: 'modern',
    services: [
      {
        id: '1',
        icon: 'RocketLaunchIcon',
        title: 'Fast Deployment',
        description: 'Launch your landing page in minutes with our streamlined process',
      },
      {
        id: '2',
        icon: 'DevicePhoneMobileIcon',
        title: 'Mobile Responsive',
        description: 'Perfect display on all devices from desktop to mobile',
      },
      {
        id: '3',
        icon: 'PaintBrushIcon',
        title: 'Customizable Design',
        description: 'Tailor every aspect to match your brand identity',
      },
    ],
    features: [
      'Professional templates designed by experts',
      'Real-time preview of your changes',
      'Export in multiple formats',
      'SEO-optimized structure',
      'No coding required',
      'Unlimited revisions',
    ],
    pricing: [
      {
        id: '1',
        name: 'Basic',
        price: '$29',
        features: ['1 Landing Page', 'Basic Templates', 'Email Support', '1 GB Storage'],
        highlighted: false,
      },
      {
        id: '2',
        name: 'Professional',
        price: '$79',
        features: [
          '5 Landing Pages',
          'Premium Templates',
          'Priority Support',
          '10 GB Storage',
          'Custom Domain',
          'Analytics Dashboard',
        ],
        highlighted: true,
      },
      {
        id: '3',
        name: 'Enterprise',
        price: '$199',
        features: [
          'Unlimited Pages',
          'All Templates',
          '24/7 Support',
          'Unlimited Storage',
          'White Label',
          'API Access',
          'Team Collaboration',
        ],
        highlighted: false,
      },
    ],
    howItWorks: [
      {
        id: '1',
        step: '1',
        title: 'Choose Your Template',
        description: 'Select from our professionally designed templates that match your brand style and business needs.',
      },
      {
        id: '2',
        step: '2',
        title: 'Customize Everything',
        description: 'Use our intuitive editor to personalize colors, content, images, and layout to perfectly match your vision.',
      },
      {
        id: '3',
        step: '3',
        title: 'Publish Instantly',
        description: 'Launch your landing page with a single click. No technical knowledge or coding required.',
      },
    ],
    statistics: [
      { id: '1', value: '10K+', label: 'Active Users' },
      { id: '2', value: '50K+', label: 'Pages Created' },
      { id: '3', value: '99.9%', label: 'Uptime' },
      { id: '4', value: '24/7', label: 'Support' },
    ],
    testimonials: [
      {
        id: '1',
        name: 'Sarah Johnson',
        role: 'Marketing Director',
        company: 'TechCorp',
        content: 'This platform transformed how we create landing pages. The intuitive interface and powerful features saved us countless hours.',
        rating: 5,
      },
      {
        id: '2',
        name: 'Michael Chen',
        role: 'Founder',
        company: 'StartupXYZ',
        content: 'Best investment we made for our business. The templates are stunning and the customization options are endless.',
        rating: 5,
      },
      {
        id: '3',
        name: 'Emily Rodriguez',
        role: 'Product Manager',
        company: 'GrowthLabs',
        content: 'Incredible tool! We launched three campaigns in half the time it usually takes. Highly recommended.',
        rating: 5,
      },
    ],
    faqs: [
      {
        id: '1',
        question: 'Do I need coding knowledge to use this platform?',
        answer: 'No coding knowledge required! Our intuitive drag-and-drop interface makes it easy for anyone to create professional landing pages.',
      },
      {
        id: '2',
        question: 'Can I use my own custom domain?',
        answer: 'Yes, you can connect your custom domain to any landing page you create. We provide step-by-step instructions to make it simple.',
      },
      {
        id: '3',
        question: 'Are the templates mobile-responsive?',
        answer: 'Absolutely! All our templates are fully responsive and optimized for mobile, tablet, and desktop devices.',
      },
      {
        id: '4',
        question: 'What kind of support do you offer?',
        answer: 'We offer 24/7 customer support via email and live chat. Premium plans include priority support and dedicated account management.',
      },
    ],
    telegramBotToken: '',
    telegramChannelId: '',
    logoUrl: '',
    fontSize: 'medium',
    fontFamily: 'inter',
    navbarVariant: 'classic',
    heroVariant: 'centered',
    socialMedia: [
      { id: '1', platform: 'telegram', url: '', username: '', enabled: false },
      { id: '2', platform: 'instagram', url: '', username: '', enabled: false },
      { id: '3', platform: 'facebook', url: '', username: '', enabled: false },
      { id: '4', platform: 'twitter', url: '', username: '', enabled: false },
      { id: '5', platform: 'linkedin', url: '', username: '', enabled: false },
      { id: '6', platform: 'youtube', url: '', username: '', enabled: false },
      { id: '7', platform: 'tiktok', url: '', username: '', enabled: false },
      { id: '8', platform: 'whatsapp', url: '', username: '', enabled: false },
    ],
    enabledSections: {
      navbar: true,
      hero: true,
      services: true,
      features: true,
      pricing: true,
      howItWorks: true,
      statistics: true,
      testimonials: true,
      faqs: true,
      contact: true,
      cta: true,
      socialMedia: true,
    },
    // White Label Defaults
    secondaryColor: '#10B981',
    faviconUrl: '',
    footerText: '© 2025 Your Company. All rights reserved.',
    removePoweredBy: false,
    customDomain: '',
    // SEO Defaults
    seoTitle: '',
    seoDescription: '',
    seoKeywords: '',
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    canonicalUrl: '',
    robots: 'index, follow',
  });
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    setIsHydrated(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Check if first visit
    const hasVisited = localStorage.getItem('landing-page-builder-visited');
    if (!hasVisited) {
      setIsFirstVisit(true);
    }

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle mouse down on resize handle
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  // Handle mouse move during resize
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const newWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;

      // Constrain between 20% and 60%
      if (newWidth >= 20 && newWidth <= 60) {
        setLeftPanelWidth(newWidth);
      }
    },
    [isResizing]
  );

  // Handle mouse up to stop resizing
  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  // Add event listeners for resize
  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizing, handleMouseMove, handleMouseUp]);

  // Toggle preview maximize
  const togglePreviewMaximize = () => {
    setIsPreviewMaximized(!isPreviewMaximized);
    if (!isPreviewMaximized) {
      showMessage('Preview maximized. Click again to restore.');
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('landing-page-builder-visited', 'true');
    setIsFirstVisit(false);
    showMessage('Welcome! You can restart the tour anytime from the Help menu.');
  };

  const handleAISuggestion = (category: string, text: string) => {
    const updatedData = { ...formData };
    
    switch (category) {
      case 'title':
        updatedData.title = text;
        break;
      case 'subtitle':
        updatedData.subtitle = text;
        break;
      case 'cta':
        updatedData.ctaButtonText = text;
        break;
      case 'feature':
        if (!updatedData.features.includes(text)) {
          updatedData.features = [...updatedData.features, text];
        }
        break;
      case 'service':
        const newService = {
          id: Date.now().toString(),
          icon: 'SparklesIcon',
          title: text,
          description: 'AI-suggested service',
        };
        updatedData.services = [...updatedData.services, newService];
        break;
    }
    
    setFormData(updatedData);
    showMessage(`Applied AI suggestion: ${text.substring(0, 50)}...`);
  };

  const handleFormChange = (data: FormData) => {
    setFormData(data);
  };

  const showMessage = (message: string) => {
    setSuccessMessage(message);
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  const handleSaveDraft = () => {
    showMessage('Draft saved successfully!');
  };

  const handleExportHTML = () => {
    showMessage('Exporting as HTML + Tailwind CSS...');
  };

  const handleExportReact = () => {
    showMessage('Exporting as React Components...');
  };

  if (!isHydrated) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading Landing Page Builder...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      <OnboardingTour
        isFirstVisit={isFirstVisit}
        onComplete={handleOnboardingComplete}
      />

      {showSuccessMessage && (
        <div className="fixed top-20 right-6 z-[150] animate-slide-in-right">
          <div className="bg-success text-success-foreground px-6 py-3 rounded-md shadow-warm-lg flex items-center gap-3">
            <Icon name="CheckCircleIcon" size={20} />
            <span className="font-body text-sm font-medium">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Enhanced Action Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 shadow-sm">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-heading">Landing Page Builder</h1>
            {!isMobile && (
              <button
                onClick={togglePreviewMaximize}
                className="ml-4 px-3 py-1.5 text-sm font-medium text-secondary hover:text-accent hover:bg-accent/10 rounded-md transition-colors duration-250 ease-smooth flex items-center gap-2"
                title={isPreviewMaximized ? 'Restore split view' : 'Maximize preview'}
              >
                <Icon 
                  name={isPreviewMaximized ? 'ArrowsPointingInIcon' : 'ArrowsPointingOutIcon'} 
                  size={16} 
                />
                <span className="hidden sm:inline">
                  {isPreviewMaximized ? 'Restore' : 'Maximize Preview'}
                </span>
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-3 flex-wrap">
            <TutorialHelper />
            <AISuggestions onApplySuggestion={handleAISuggestion} />
            <CollaborationPanel />
            <SocialShare 
              projectTitle={formData.title || 'My Landing Page'}
              projectUrl={window.location.href}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-3 sm:p-4 md:p-6">
        {isMobile ? (
          <MobileTabView
            formData={formData}
            onFormChange={handleFormChange}
            onSaveDraft={handleSaveDraft}
            onExportHTML={handleExportHTML}
            onExportReact={handleExportReact}
          />
        ) : (
          <div 
            ref={containerRef}
            className="h-full flex gap-4 md:gap-6 relative"
          >
            {/* Left Sidebar - Configuration + Progress */}
            <div 
              className={`space-y-4 overflow-y-auto transition-all duration-300 ease-smooth ${
                isPreviewMaximized ? 'w-0 opacity-0 overflow-hidden' : ''
              }`}
              style={{ 
                width: isPreviewMaximized ? '0%' : `${leftPanelWidth}%`,
                minWidth: isPreviewMaximized ? '0' : '300px'
              }}
            >
              <ProgressTracker formData={formData} />
              <ConfigurationForm
                formData={formData}
                onFormChange={handleFormChange}
                onSaveDraft={handleSaveDraft}
                onExportHTML={handleExportHTML}
                onExportReact={handleExportReact}
              />
            </div>
            
            {/* Resize Handle */}
            {!isPreviewMaximized && (
              <div
                onMouseDown={handleMouseDown}
                className={`w-1 bg-border hover:bg-accent cursor-col-resize transition-colors duration-200 relative group ${
                  isResizing ? 'bg-accent' : ''
                }`}
                style={{ flexShrink: 0 }}
              >
                {/* Visual indicator */}
                <div className="absolute inset-y-0 -left-1 -right-1 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-1 h-12 bg-accent rounded-full shadow-md"></div>
                </div>
                {/* Tooltip */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-1 bg-card border border-border rounded text-xs text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md z-10">
                  Drag to resize
                </div>
              </div>
            )}
            
            {/* Right Side - Preview */}
            <div 
              className={`transition-all duration-300 ease-smooth ${
                isPreviewMaximized ? 'w-full' : ''
              }`}
              style={{ 
                width: isPreviewMaximized ? '100%' : `${100 - leftPanelWidth}%`,
                minWidth: isPreviewMaximized ? 'auto' : '400px'
              }}
              data-tour="preview-area"
            >
              <PreviewArea formData={formData} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPageBuilderInteractive;