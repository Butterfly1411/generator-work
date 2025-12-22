'use client';

import Icon from '@/components/ui/AppIcon';
import type { FormData } from '../LandingPageBuilderInteractive';

interface TemplateProps {
  formData: FormData;
}

const CreativeTemplate = ({ formData }: TemplateProps) => {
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
          <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center py-4 gap-4">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-10 w-auto object-contain brightness-0 invert"
                  />
                )}
                <div className="flex items-center gap-6">
                  {navLinks.map((link) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      className="font-body text-sm hover:text-white/80 transition-colors duration-250"
                    >
                      {link}
                    </a>
                  ))}
                  <button className="px-4 py-2 rounded-full bg-white text-purple-600 font-body text-sm font-medium hover:bg-white/90 transition-opacity">
                    {formData.ctaButtonText || 'Get Started'}
                  </button>
                </div>
              </div>
            </div>
          </nav>
        );

      case 'minimal':
        return (
          <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-8 w-auto object-contain"
                  />
                )}
                <button
                  className="px-6 py-2 rounded-full text-white font-body text-sm font-medium hover:opacity-90"
                  style={{ background: `linear-gradient(135deg, ${formData.primaryColor || '#F97316'}, #ec4899)` }}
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
            <div className="hidden lg:block fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-purple-600 to-pink-600 text-white z-50 overflow-y-auto">
              <div className="p-6 space-y-8">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-12 w-auto object-contain brightness-0 invert"
                  />
                )}
                <nav className="space-y-4">
                  {navLinks.map((link) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      className="block font-body text-sm hover:text-white/80 transition-colors py-2"
                    >
                      {link}
                    </a>
                  ))}
                </nav>
                <button className="w-full px-4 py-3 rounded-full bg-white text-purple-600 font-body text-sm font-medium hover:bg-white/90">
                  {formData.ctaButtonText || 'Get Started'}
                </button>
              </div>
            </div>
            <div className="lg:pl-64">{/* Content wrapper */}</div>
          </>
        );

      default: // classic
        return (
          <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-8">
                  {formData.logoUrl && (
                    <img
                      src={formData.logoUrl}
                      alt={`${formData.companyName || 'Company'} logo`}
                      className="h-10 w-auto object-contain brightness-0 invert"
                    />
                  )}
                  <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                      <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        className="font-body text-sm hover:text-white/80 transition-colors"
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>
                <button className="px-4 py-2 rounded-full bg-white text-purple-600 font-body text-sm font-medium hover:bg-white/90">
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

    return (
      <section className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMDktMS43OTEtNC00LTRzLTQgMS43OTEtNCA0IDEuNzkxIDQgNCA0IDQtMS43OTEgNC00ek02IDM0YzAtMi4yMDktMS43OTEtNC00LTRzLTQgMS43OTEtNCA0IDEuNzkxIDQgNCA0IDQtMS43OTEgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          {formData.logoUrl && (
            <div className="mb-6 sm:mb-8 flex justify-center animate-bounce-subtle">
              <img
                src={formData.logoUrl}
                alt={`${formData.companyName || 'Company'} logo`}
                className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain drop-shadow-2xl"
              />
            </div>
          )}
          
          <h1 
            className={`font-heading ${fontSizes.hero} font-bold mb-4 sm:mb-6 md:mb-8 leading-tight animate-fade-in-up`}
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            {formData.title || 'Your Amazing Product Title'}
          </h1>
          <p className={`${fontSizes.heroSub} text-white/95 mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed px-2 animate-fade-in-up`} style={{ animationDelay: '200ms' }}>
            {formData.subtitle || 'Create stunning landing pages in minutes'}
          </p>
          <button
            className={`px-8 sm:px-10 md:px-12 lg:px-14 py-3.5 sm:py-4 md:py-4.5 rounded-full text-white font-body text-base sm:text-lg font-semibold hover:shadow-warm-2xl transition-all duration-500 ease-smooth transform hover:scale-110 active:scale-95 animate-fade-in-up group relative overflow-hidden`}
            style={{ backgroundColor: formData.primaryColor || '#F97316', animationDelay: '400ms' }}
          >
            <span className="relative z-10">{formData.ctaButtonText || 'Get Started'} →</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
          </button>
        </div>
      </section>
    );
  };

  return (
    <div className={`bg-white ${fontFamily}`}>
      {renderNavbar()}
      {renderHero()}
      
      {/* Wrap all sections with visibility checks */}
      {formData.enabledSections?.services && formData.services?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20">
              <span 
                className="inline-block font-body text-sm sm:text-base font-semibold uppercase tracking-wider mb-4 sm:mb-5 animate-fade-in-down"
                style={{ color: formData.primaryColor || '#F97316' }}
              >
                What We Offer
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-3 sm:mb-4 md:mb-5 animate-fade-in-up">
                Our Services
              </h2>
              <p className="font-body text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-4 leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                Comprehensive solutions designed to help you succeed
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 md:gap-9 lg:gap-10">
              {formData.services.map((service, index) => (
                <div
                  key={service.id}
                  className="group p-7 sm:p-8 md:p-9 lg:p-10 rounded-3xl bg-gradient-to-br from-white to-slate-50 border border-border hover:shadow-creative-lg transition-all duration-500 ease-smooth hover:-translate-y-3 hover:rotate-1 animate-scale-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6">
                    <div
                      className="flex-shrink-0 w-18 h-18 sm:w-20 sm:h-20 md:w-22 md:h-22 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 ease-smooth relative overflow-hidden"
                      style={{ backgroundColor: `${formData.primaryColor || '#F97316'}20` }}
                    >
                      <div className="absolute inset-0 bg-shimmer-gradient bg-[length:200%_100%] group-hover:animate-shimmer"></div>
                      <Icon
                        name={service.icon as any}
                        size={window.innerWidth < 640 ? 32 : window.innerWidth < 768 ? 36 : 40}
                        style={{ color: formData.primaryColor || '#F97316' }}
                        className="relative z-10 transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-xl sm:text-2xl md:text-2xl font-bold text-primary mb-3 sm:mb-4 group-hover:text-accent transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="font-body text-sm sm:text-base md:text-base text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section - Grid with Icons */}
      {formData.enabledSections?.features && formData.features?.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
              <span 
                className="inline-block font-body text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4"
                style={{ color: formData.primaryColor || '#F97316' }}
              >
                Why Choose Us
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold text-primary mb-3 sm:mb-4">
                Key Features
              </h2>
              <p className="font-body text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
                Everything you need to create amazing landing pages
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {formData.features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 sm:gap-4 p-5 sm:p-6 bg-white rounded-2xl shadow-warm-sm hover:shadow-warm-lg transition-all duration-250 ease-smooth"
                >
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                  >
                    <Icon name="CheckIcon" size={18} className="text-white" />
                  </div>
                  <span className="font-body text-sm sm:text-base text-primary leading-relaxed flex-1">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works Section */}
      {formData.enabledSections?.howItWorks && formData.howItWorks?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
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
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-7 md:mb-8 text-white text-3xl sm:text-4xl md:text-5xl font-bold shadow-creative"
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
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-bold text-primary text-center mb-8 sm:mb-12 lg:mb-16`}>
              Our Impact in Numbers
            </h2>
            <div className={`grid ${formData.statistics.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'} gap-6 sm:gap-8 lg:gap-10`}>
              {formData.statistics.map((stat, index) => (
                <div key={stat.id} className="text-center transform transition-transform duration-300 hover:scale-105">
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

      {/* Pricing Section with improved mobile responsiveness */}
      {formData.enabledSections?.pricing && formData.pricing?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20">
              <span 
                className="inline-block font-body text-sm sm:text-base font-semibold uppercase tracking-wider mb-4 sm:mb-5"
                style={{ color: formData.primaryColor || '#F97316' }}
              >
                Simple Pricing
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-3 sm:mb-4 md:mb-5">
                Pricing Plans
              </h2>
              <p className="font-body text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-4 leading-relaxed">
                Choose the perfect plan for your needs
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 md:gap-10 max-w-6xl mx-auto">
              {formData.pricing.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative p-7 sm:p-8 md:p-9 lg:p-10 rounded-3xl transition-all duration-500 ease-smooth ${
                    plan.highlighted
                      ? 'bg-gradient-to-br from-white to-slate-50 shadow-warm-2xl border-2 transform scale-100 lg:scale-105 hover:scale-100 lg:hover:scale-110'
                      : 'bg-white border border-border hover:shadow-warm-xl'
                  }`}
                  style={plan.highlighted ? { borderColor: formData.primaryColor || '#F97316' } : {}}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div
                        className="px-5 sm:px-7 py-2 rounded-full text-white font-body text-sm sm:text-base font-semibold shadow-warm-lg"
                        style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                      >
                        ⭐ Most Popular
                      </div>
                    </div>
                  )}
                  
                  <div className="text-center mb-7 sm:mb-8 md:mb-9 mt-2">
                    <h3 className="font-heading text-2xl sm:text-3xl md:text-3xl font-bold text-primary mb-4 sm:mb-5">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline justify-center gap-2">
                      <span
                        className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold"
                        style={{ color: formData.primaryColor || '#F97316' }}
                      >
                        {plan.price.split('/')[0]}
                      </span>
                      {plan.price.includes('/') && (
                        <span className="font-body text-lg sm:text-xl md:text-2xl text-muted-foreground">
                          /{plan.price.split('/')[1]}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-4 sm:space-y-5 mb-7 sm:mb-8 md:mb-9">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 sm:gap-4">
                        <div
                          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                          style={{ backgroundColor: formData.primaryColor || '#F97316' }}
                        >
                          <Icon name="CheckIcon" size={14} className="text-white" />
                        </div>
                        <span className="font-body text-sm sm:text-base flex-1">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3.5 sm:py-4 rounded-full font-body text-base sm:text-lg font-semibold transition-all duration-300 ease-smooth ${
                      plan.highlighted
                        ? 'text-white hover:opacity-90 shadow-warm-lg'
                        : 'border-2 hover:shadow-warm-md'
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
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {formData.enabledSections?.testimonials && formData.testimonials?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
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
                  className="p-7 sm:p-8 md:p-9 rounded-3xl bg-white border-2 border-border shadow-creative hover:shadow-creative-lg transition-all duration-300 ease-smooth transform hover:-translate-y-2"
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
                  <p className={`${fontSizes.body} text-primary mb-6 sm:mb-7 leading-relaxed italic`}>
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className={`font-heading ${fontSizes.subheading} font-bold text-primary`}>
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
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-gray-50">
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
                  className="p-6 sm:p-7 md:p-8 rounded-3xl bg-white border-2 border-border shadow-creative hover:shadow-creative-lg transition-all duration-300 ease-smooth"
                >
                  <h3 className={`font-heading ${fontSizes.subheading} font-bold text-primary mb-3 sm:mb-4`}>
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

      {/* CTA Section - Creative */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div 
          className="max-w-5xl mx-auto p-8 sm:p-10 lg:p-16 rounded-3xl text-center relative overflow-hidden"
          style={{ backgroundColor: formData.primaryColor || '#F97316' }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 translate-y-1/2"></div>
          </div>
          
          <div className="relative z-10">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
              Ready to Get Started?
            </h2>
            <p className="font-body text-base sm:text-lg lg:text-xl text-white/95 mb-6 sm:mb-8 lg:mb-10 leading-relaxed px-4 max-w-2xl mx-auto">
              Join thousands of businesses creating professional landing pages with our platform
            </p>
            <button
              className="px-6 sm:px-8 lg:px-12 py-3 sm:py-3.5 lg:py-4 rounded-full bg-white font-body text-sm sm:text-base font-semibold hover:bg-white/95 transition-all duration-250 ease-smooth shadow-warm-xl hover:shadow-warm-2xl transform hover:scale-105"
              style={{ color: formData.primaryColor || '#F97316' }}
            >
              {formData.ctaButtonText || 'Get Started'} →
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <span 
              className="inline-block font-body text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4"
              style={{ color: formData.primaryColor || '#F97316' }}
            >
              Contact Us
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold text-primary mb-3 sm:mb-4">
              Get In Touch
            </h2>
            <p className="font-body text-sm sm:text-base lg:text-lg text-muted-foreground px-4">
              Have questions? We'd love to hear from you.
            </p>
          </div>
          
          <form className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block font-body text-xs sm:text-sm font-medium text-primary mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl border border-input focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm sm:text-base text-primary"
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
                  className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl border border-input focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm sm:text-base text-primary"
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
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl border border-input focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm sm:text-base text-primary"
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
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl border border-input focus:outline-none focus:ring-2 focus:ring-offset-2 font-body text-sm sm:text-base text-primary resize-none"
                style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                placeholder="Tell us about your project..."
              />
            </div>
            <button
              type="button"
              className="w-full px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-white font-body text-sm sm:text-base font-semibold hover:opacity-90 transition-all duration-250 ease-smooth shadow-warm-lg"
              style={{ backgroundColor: formData.primaryColor || '#F97316' }}
            >
              Send Message
            </button>
            {formData.telegramBotToken && formData.telegramChannelId && (
              <p className="text-center font-caption text-xs text-muted-foreground">
                Your message will be sent directly to our Telegram channel
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-900 via-pink-900 to-orange-900 text-center">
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

export default CreativeTemplate;