'use client';

import Icon from '@/components/ui/AppIcon';
import type { FormData } from '../LandingPageBuilderInteractive';

interface TemplateProps {
  formData: FormData;
}

const ModernTemplate = ({ formData }: TemplateProps) => {
  const getFontSizeClasses = () => {
    switch (formData.fontSize) {
      case 'small':
        return {
          hero: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl',
          heroSub: 'text-sm sm:text-base md:text-lg lg:text-xl',
          heading: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl',
          subheading: 'text-base sm:text-lg md:text-xl lg:text-2xl',
          body: 'text-xs sm:text-sm md:text-base',
          small: 'text-xs',
        };
      case 'large':
        return {
          hero: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl',
          heroSub: 'text-lg sm:text-xl md:text-2xl lg:text-3xl',
          heading: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl',
          subheading: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl',
          body: 'text-base sm:text-lg md:text-xl',
          small: 'text-sm',
        };
      case 'extra-large':
        return {
          hero: 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl',
          heroSub: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl',
          heading: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl',
          subheading: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl',
          body: 'text-lg sm:text-xl md:text-2xl',
          small: 'text-base',
        };
      default: // medium
        return {
          hero: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl',
          heroSub: 'text-base sm:text-lg md:text-xl lg:text-2xl',
          heading: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl',
          subheading: 'text-sm sm:text-base md:text-lg lg:text-xl',
          body: 'text-sm sm:text-base md:text-base',
          small: 'text-xs sm:text-sm',
        };
    }
  };

  const getFontFamily = () => {
    switch (formData.fontFamily) {
      case 'roboto':
        return 'font-[Roboto,sans-serif]';
      case 'poppins':
        return 'font-[Poppins,sans-serif]';
      case 'montserrat':
        return 'font-[Montserrat,sans-serif]';
      case 'playfair':
        return 'font-[Playfair_Display,serif]';
      case 'lato':
        return 'font-[Lato,sans-serif]';
      default: // inter
        return 'font-[Inter,sans-serif]';
    }
  };

  const fontSizes = getFontSizeClasses();
  const fontFamily = getFontFamily();

  const renderNavbar = () => {
    if (!formData.enabledSections?.navbar) return null;

    const navLinks = ['Features', 'Pricing', 'About', 'Contact'];

    switch (formData.navbarVariant) {
      case 'centered':
        return (
          <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border animate-fade-in-down shadow-warm-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center py-4 gap-4">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-10 w-auto object-contain animate-fade-in"
                  />
                )}
                <div className="flex items-center gap-6">
                  {navLinks.map((link, index) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      className="font-body text-sm text-primary hover:text-accent transition-all duration-300 ease-smooth relative group"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {link}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  ))}
                  <button
                    className="px-4 py-2 rounded-md text-white font-body text-sm font-medium hover:shadow-warm-lg transition-all duration-300 ease-smooth transform hover:scale-105 active:scale-95"
                    style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                  >
                    {formData.ctaButtonText || 'Get Started'}
                  </button>
                </div>
              </div>
            </div>
          </nav>
        );

      case 'minimal':
        return (
          <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-warm-sm animate-fade-in-down">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-8 w-auto object-contain animate-fade-in"
                  />
                )}
                <button
                  className="px-6 py-2 rounded-md text-white font-body text-sm font-medium hover:shadow-warm-lg transition-all duration-300 ease-smooth transform hover:scale-105 active:scale-95"
                  style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                >
                  {formData.ctaButtonText || 'Get Started'}
                </button>
              </div>
            </div>
          </nav>
        );

      case 'sidebar':
        return (
          <>
            <div className="hidden lg:block fixed left-0 top-0 h-screen w-64 bg-white border-r border-border z-50 overflow-y-auto shadow-warm-lg animate-slide-in-left">
              <div className="p-6 space-y-8">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-12 w-auto object-contain animate-fade-in"
                  />
                )}
                <nav className="space-y-4">
                  {navLinks.map((link, index) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      className="block font-body text-sm text-primary hover:text-accent transition-all duration-300 ease-smooth py-2 relative group pl-4"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-8 bg-accent transition-all duration-300 group-hover:w-1 rounded-r"></span>
                      {link}
                    </a>
                  ))}
                </nav>
                <button
                  className="w-full px-4 py-3 rounded-md text-white font-body text-sm font-medium hover:shadow-warm-lg transition-all duration-300 ease-smooth transform hover:scale-105 active:scale-95"
                  style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                >
                  {formData.ctaButtonText || 'Get Started'}
                </button>
              </div>
            </div>
            <div className="lg:pl-64">{/* Content wrapper for sidebar layout */}</div>
          </>
        );

      default: // classic
        return (
          <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-warm-sm animate-fade-in-down">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-8">
                  {formData.logoUrl && (
                    <img
                      src={formData.logoUrl}
                      alt={`${formData.companyName || 'Company'} logo`}
                      className="h-10 w-auto object-contain animate-fade-in"
                    />
                  )}
                  <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link, index) => (
                      <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        className="font-body text-sm text-primary hover:text-accent transition-all duration-300 ease-smooth relative group"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {link}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                      </a>
                    ))}
                  </div>
                </div>
                <button
                  className="px-4 py-2 rounded-md text-white font-body text-sm font-medium hover:shadow-warm-lg transition-all duration-300 ease-smooth transform hover:scale-105 active:scale-95"
                  style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                >
                  {formData.ctaButtonText || 'Get Started'}
                </button>
              </div>
            </div>
          </nav>
        );
    }
  };

  const renderHero = () => {
    if (!formData.enabledSections?.hero) return null;

    const heroContent = (
      <>
        <h1 className={`font-heading ${fontSizes.hero} font-bold text-white mb-4 sm:mb-6 md:mb-8 leading-tight animate-fade-in-up`}>
          {formData.title || 'Your Amazing Product Title'}
        </h1>
        <p className={`${fontSizes.heroSub} text-white/95 mb-8 sm:mb-10 md:mb-12 max-w-3xl leading-relaxed animate-fade-in-up`} style={{ animationDelay: '200ms' }}>
          {formData.subtitle || 'Create stunning landing pages in minutes without any coding knowledge.'}
        </p>
        <button
          className={`px-8 sm:px-10 md:px-12 lg:px-14 py-3.5 sm:py-4 rounded-lg bg-white ${fontSizes.body} font-semibold hover:shadow-warm-2xl transition-all duration-300 ease-smooth transform hover:scale-105 active:scale-95 animate-fade-in-up`}
          style={{ color: formData.primaryColor || '#F97316', animationDelay: '400ms' }}
        >
          {formData.ctaButtonText || 'Get Started'}
        </button>
      </>
    );

    switch (formData.heroVariant) {
      case 'split':
        return (
          <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="text-left animate-fade-in-up">
                  {heroContent}
                </div>
                <div className="relative h-[300px] md:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 animate-fade-in-up group" style={{ animationDelay: '300ms' }}>
                  <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <Icon name="PhotoIcon" size={80} className="text-muted-foreground" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'fullscreen':
        return (
          <section
            className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
            style={{ backgroundColor: formData.primaryColor || '#F97316' }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/20"></div>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMDktMS43OTEtNC00LTRzLTQgMS43OTEtNCA0IDEuNzkxIDQgNCA0IDQtMS43OTEgNC00em0wLTI4YzAtMi4yMDktMS43OTEtNC00LTRzLTQgMS43OTEtNCA0IDEuNzkxIDQgNCA0IDQtMS43OTEgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
            <div className="relative z-10 max-w-5xl mx-auto">
              {heroContent}
            </div>
          </section>
        );

      case 'video':
        return (
          <section className="relative py-24 sm:py-32 md:py-40 lg:py-48 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-gray-900 to-black">
              <div className="absolute inset-0 opacity-20">
                <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6bTAtMjhjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6TTYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
              </div>
            </div>
            <div className="relative z-10 max-w-5xl mx-auto">
              {heroContent}
            </div>
          </section>
        );

      default: // centered
        return (
          <section
            className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
            style={{ backgroundColor: formData.primaryColor || '#F97316' }}
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse-glow"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2 animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
            </div>
            <div className="max-w-5xl mx-auto relative z-10">
              {formData.logoUrl && (
                <div className="mb-6 sm:mb-8 flex justify-center animate-fade-in">
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain drop-shadow-2xl"
                  />
                </div>
              )}
              {heroContent}
            </div>
          </section>
        );
    }
  };

  return (
    <div className={`bg-white ${fontFamily}`}>
      {renderNavbar()}
      {renderHero()}

      {/* Services Section */}
      {formData.enabledSections?.services && formData.services?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-3 sm:mb-4 md:mb-5 animate-fade-in-up`}>
              Our Services
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20 max-w-2xl mx-auto px-4 leading-relaxed animate-fade-in-up`} style={{ animationDelay: '200ms' }}>
              Comprehensive solutions designed to help you succeed
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 md:gap-8 lg:gap-10">
              {formData.services.map((service, index) => (
                <div
                  key={service.id}
                  className="group text-center p-7 sm:p-8 md:p-9 lg:p-10 rounded-2xl border border-border hover:shadow-warm-2xl transition-all duration-500 ease-smooth hover:-translate-y-2 active:translate-y-0 bg-white animate-scale-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div
                    className="w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-2xl flex items-center justify-center mx-auto mb-5 sm:mb-6 md:mb-7 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500"
                    style={{ backgroundColor: `${formData.primaryColor || '#F97316'}15` }}
                  >
                    <Icon
                      name={service.icon as any}
                      size={window.innerWidth < 640 ? 36 : window.innerWidth < 768 ? 40 : 44}
                      style={{ color: formData.primaryColor || '#F97316' }}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <h3 className={`font-heading ${fontSizes.subheading} font-semibold text-primary mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-accent`}>
                    {service.title}
                  </h3>
                  <p className={`${fontSizes.body} text-muted-foreground leading-relaxed`}>
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      {formData.enabledSections?.features && formData.features?.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-muted">
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-3 sm:mb-4`}>
              Key Features
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-8 sm:mb-12 lg:mb-16 max-w-2xl mx-auto px-4`}>
              Everything you need to create amazing landing pages
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto">
              {formData.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-lg">
                  <div
                    className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center mt-0.5"
                    style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                  >
                    <Icon name="CheckIcon" size={window.innerWidth < 640 ? 16 : 18} className="text-white" />
                  </div>
                  <span className={`${fontSizes.body} text-primary leading-relaxed`}>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works Section */}
      {formData.enabledSections?.howItWorks && formData.howItWorks?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-3 sm:mb-4 md:mb-5`}>
              How It Works
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20 max-w-2xl mx-auto px-4 leading-relaxed`}>
              Get started in simple steps
            </p>
            <div className={`grid grid-cols-1 ${formData.howItWorks.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-8 sm:gap-10 md:gap-12 lg:gap-16`}>
              {formData.howItWorks.map((item, index) => (
                <div key={item.id} className="relative text-center">
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-7 md:mb-8 text-white text-3xl sm:text-4xl md:text-5xl font-bold"
                    style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                  >
                    {item.step}
                  </div>
                  {index < formData.howItWorks.length - 1 && (
                    <div className="hidden md:block absolute top-14 left-3/4 w-full h-0.5 bg-border"></div>
                  )}
                  <h3 className={`font-heading ${fontSizes.subheading} font-semibold text-primary mb-3 sm:mb-4`}>
                    {item.title}
                  </h3>
                  <p className={`${fontSizes.body} text-muted-foreground leading-relaxed px-4`}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Statistics Section */}
      {formData.enabledSections?.statistics && formData.statistics?.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-8 sm:mb-12 lg:mb-16`}>
              Our Impact in Numbers
            </h2>
            <div className={`grid ${formData.statistics.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'} gap-6 sm:gap-8 lg:gap-10`}>
              {formData.statistics.map((stat, index) => (
                <div key={stat.id} className="text-center">
                  <div
                    className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-3"
                    style={{ color: formData.primaryColor || '#F97316' }}
                  >
                    {stat.value}
                  </div>
                  <div className={`${fontSizes.body} text-muted-foreground font-medium`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing Section */}
      {formData.enabledSections?.pricing && formData.pricing?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-muted">
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-3 sm:mb-4 md:mb-5`}>
              Pricing Plans
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20 max-w-2xl mx-auto px-4 leading-relaxed`}>
              Choose the perfect plan for your needs
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 md:gap-10 max-w-6xl mx-auto">
              {formData.pricing.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative p-7 sm:p-8 md:p-9 lg:p-10 rounded-2xl transition-all duration-300 ease-smooth ${
                    plan.highlighted
                      ? 'bg-white shadow-warm-2xl border-2 transform scale-100 lg:scale-105'
                      : 'bg-white border border-border hover:shadow-warm-xl'
                  }`}
                  style={plan.highlighted ? { borderColor: formData.primaryColor || '#F97316' } : {}}
                >
                  {plan.highlighted && (
                    <div
                      className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-5 sm:px-6 py-2 rounded-full text-white font-body text-sm font-semibold"
                      style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                    >
                      POPULAR
                    </div>
                  )}
                  
                  <div className="text-center mb-7 sm:mb-8 md:mb-9">
                    <h3 className={`font-heading ${fontSizes.heading} font-bold text-primary mb-3`}>
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline justify-center gap-2">
                      <span
                        className="font-heading text-5xl sm:text-6xl md:text-6xl font-bold"
                        style={{ color: formData.primaryColor || '#F97316' }}
                      >
                        {plan.price.split('/')[0]}
                      </span>
                      {plan.price.includes('/') && (
                        <span className={`${fontSizes.body} text-muted-foreground`}>
                          /{plan.price.split('/')[1]}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-4 sm:space-y-5 mb-7 sm:mb-8 md:mb-9">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div
                          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                          style={{ backgroundColor: `${formData.primaryColor || '#F97316'}20` }}
                        >
                          <Icon
                            name="CheckIcon"
                            size={16}
                            style={{ color: formData.primaryColor || '#F97316' }}
                          />
                        </div>
                        <span className={`${fontSizes.body} text-primary`}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3.5 sm:py-4 rounded-lg font-body text-base sm:text-lg font-semibold transition-all duration-300 ease-smooth ${
                      plan.highlighted
                        ? 'text-white hover:opacity-90' :'border-2 hover:bg-opacity-5'
                    }`}
                    style={
                      plan.highlighted
                        ? { backgroundColor: formData.primaryColor || '#F97316' }
                        : {
                            borderColor: formData.primaryColor || '#F97316',
                            color: formData.primaryColor || '#F97316',
                          }
                    }
                  >
                    Choose Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {formData.enabledSections?.testimonials && formData.testimonials?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-3 sm:mb-4 md:mb-5`}>
              What Our Customers Say
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20 max-w-2xl mx-auto px-4 leading-relaxed`}>
              Join thousands of satisfied customers worldwide
            </p>
            <div className={`grid grid-cols-1 ${formData.testimonials.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6 sm:gap-7 md:gap-8 lg:gap-10`}>
              {formData.testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="p-7 sm:p-8 md:p-9 rounded-2xl bg-muted hover:shadow-warm-lg transition-all duration-300 ease-smooth"
                >
                  <div className="flex gap-1 mb-5 sm:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Icon
                        key={i}
                        name="StarIcon"
                        size={20}
                        style={{ color: formData.primaryColor || '#F97316', fill: formData.primaryColor || '#F97316' }}
                      />
                    ))}
                  </div>
                  <p className={`${fontSizes.body} text-primary mb-6 sm:mb-7 leading-relaxed`}>
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className={`font-heading ${fontSizes.subheading} font-semibold text-primary`}>
                      {testimonial.name}
                    </p>
                    <p className={`${fontSizes.body} text-muted-foreground`}>
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {formData.enabledSections?.faqs && formData.faqs?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-muted">
          <div className="max-w-4xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-3 sm:mb-4 md:mb-5`}>
              Frequently Asked Questions
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-10 sm:mb-14 md:mb-16 max-w-2xl mx-auto px-4 leading-relaxed`}>
              Find answers to common questions about our platform
            </p>
            <div className="space-y-5 sm:space-y-6 md:space-y-7">
              {formData.faqs.map((faq, index) => (
                <div
                  key={faq.id}
                  className="p-6 sm:p-7 md:p-8 rounded-2xl bg-white border border-border"
                >
                  <h3 className={`font-heading ${fontSizes.subheading} font-semibold text-primary mb-3 sm:mb-4`}>
                    {faq.question}
                  </h3>
                  <p className={`${fontSizes.body} text-muted-foreground leading-relaxed`}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      {formData.enabledSections?.cta && (
        <section
          className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 text-center"
          style={{ backgroundColor: formData.primaryColor || '#F97316' }}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-white mb-3 sm:mb-5`}>
              Ready to Get Started?
            </h2>
            <p className={`${fontSizes.subheading} text-white/95 mb-6 sm:mb-8 lg:mb-10 leading-relaxed px-4`}>
              Join thousands of businesses creating professional landing pages with our platform
            </p>
            <button
              className={`px-6 sm:px-8 lg:px-10 py-3 sm:py-3.5 lg:py-4 rounded-lg bg-white ${fontSizes.body} font-semibold hover:bg-white/95 transition-all duration-250 ease-smooth shadow-warm-lg`}
              style={{ color: formData.primaryColor || '#F97316' }}
            >
              {formData.ctaButtonText || 'Get Started'}
            </button>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {formData.enabledSections?.contact && (
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-3 sm:mb-4`}>
              Get In Touch
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-8 sm:mb-12 px-4`}>
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
            <form className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block font-body text-xs sm:text-sm font-medium text-primary mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-input focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm sm:text-base text-primary"
                    style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block font-body text-xs sm:text-sm font-medium text-primary mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-input focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm sm:text-base text-primary"
                    style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block font-body text-xs sm:text-sm font-medium text-primary mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-input focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm sm:text-base text-primary"
                  style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block font-body text-xs sm:text-sm font-medium text-primary mb-2">
                  Your Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-input focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm sm:text-base text-primary resize-none"
                  style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="button"
                className={`w-full px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-white font-body text-sm sm:text-base font-semibold hover:opacity-90 transition-all duration-250 ease-smooth shadow-warm-md`}
                style={{ backgroundColor: formData.primaryColor || '#F97316' }}
              >
                Send Message
              </button>
              {formData.telegramBotToken && formData.telegramChannelId && (
                <p className={`${fontSizes.small} text-center font-caption text-muted-foreground`}>
                  Your message will be sent directly to our Telegram channel
                </p>
              )}
            </form>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8 bg-primary text-center border-t border-border">
        <div className="max-w-7xl mx-auto">
          {formData.logoUrl && (
            <div className="mb-4 flex justify-center">
              <img
                src={formData.logoUrl}
                alt={`${formData.companyName || 'Company'} logo`}
                className="h-8 sm:h-10 w-auto object-contain opacity-90"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </div>
          )}
          <p className={`${fontSizes.body} text-white/90 mb-2`}>
            {formData.companyName || 'Your Company Name'}
          </p>
          <p className={`${fontSizes.small} text-white/70`}>
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ModernTemplate;