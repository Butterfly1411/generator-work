'use client';

import Icon from '@/components/ui/AppIcon';
import type { FormData } from '../LandingPageBuilderInteractive';

interface TemplateProps {
  formData: FormData;
}

const MinimalTemplate = ({ formData }: TemplateProps) => {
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
          <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center py-6 gap-6">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-8 w-auto object-contain"
                  />
                )}
                <div className="flex items-center gap-8">
                  {navLinks.map((link) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      className="font-body text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        );

      case 'minimal':
        return (
          <nav className="sticky top-0 z-50 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex items-center justify-between">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-6 w-auto object-contain"
                  />
                )}
                <a
                  href="#contact"
                  className="font-body text-sm text-gray-600 hover:text-gray-900 transition-colors underline underline-offset-4"
                >
                  {formData.ctaButtonText || 'Get Started'}
                </a>
              </div>
            </div>
          </nav>
        );

      case 'sidebar':
        return (
          <>
            <div className="hidden lg:block fixed left-0 top-0 h-screen w-56 bg-gray-50 border-r border-gray-100 z-50 overflow-y-auto">
              <div className="p-8 space-y-12">
                {formData.logoUrl && (
                  <img
                    src={formData.logoUrl}
                    alt={`${formData.companyName || 'Company'} logo`}
                    className="h-8 w-auto object-contain"
                  />
                )}
                <nav className="space-y-6">
                  {navLinks.map((link) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      className="block font-body text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      {link}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
            <div className="lg:pl-56">{/* Content wrapper */}</div>
          </>
        );

      default: // classic
        return (
          <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-20">
                <div className="flex items-center gap-12">
                  {formData.logoUrl && (
                    <img
                      src={formData.logoUrl}
                      alt={`${formData.companyName || 'Company'} logo`}
                      className="h-8 w-auto object-contain"
                    />
                  )}
                  <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                      <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        className="font-body text-sm text-gray-600 hover:text-gray-900 transition-colors"
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>
                <a
                  href="#contact"
                  className="font-body text-sm text-gray-600 hover:text-gray-900 transition-colors underline underline-offset-4"
                >
                  {formData.ctaButtonText || 'Get Started'}
                </a>
              </div>
            </div>
          </nav>
        );
    }
  };

  const renderHero = () => {
    if (!formData.enabledSections?.hero) return null;

    return (
      <section className="py-24 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          {formData.logoUrl && (
            <div className="mb-8 sm:mb-10 flex justify-center animate-fade-in">
              <img
                src={formData.logoUrl}
                alt={`${formData.companyName || 'Company'} logo`}
                className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}
          
          <h1 className={`font-heading ${fontSizes.hero} font-light text-gray-900 mb-6 sm:mb-8 leading-tight tracking-tight animate-fade-in-up`}>
            {formData.title || 'Your Amazing Product Title'}
          </h1>
          <p className={`${fontSizes.heroSub} text-gray-600 mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up`} style={{ animationDelay: '200ms' }}>
            {formData.subtitle || 'Create stunning landing pages in minutes'}
          </p>
          <button
            className="group px-10 sm:px-12 md:px-14 lg:px-16 py-3.5 sm:py-4 md:py-4.5 border-2 font-body text-base sm:text-lg font-medium hover:bg-opacity-5 transition-all duration-500 ease-smooth hover:shadow-warm-lg active:scale-95 animate-fade-in-up relative overflow-hidden"
            style={{ 
              borderColor: formData.primaryColor || '#F97316',
              color: formData.primaryColor || '#F97316',
              animationDelay: '400ms'
            }}
          >
            <span className="relative z-10">{formData.ctaButtonText || 'Get Started'}</span>
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
              style={{ backgroundColor: formData.primaryColor || '#F97316' }}
            ></div>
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
        <section className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-light text-primary text-center mb-16 sm:mb-20 md:mb-24 lg:mb-28 tracking-tight animate-fade-in-up`}>
              Our Services
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 md:gap-14 lg:gap-16">
              {formData.services.map((service, index) => (
                <div key={service.id} className="group animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                  <div 
                    className="mb-5 sm:mb-6 md:mb-7 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 flex items-center justify-center transition-all duration-500 ease-smooth group-hover:scale-110 group-hover:-translate-y-2"
                    style={{ 
                      color: formData.primaryColor || '#F97316',
                      borderBottom: `2px solid ${formData.primaryColor || '#F97316'}20`
                    }}
                  >
                    <Icon
                      name={service.icon as any}
                      size={window.innerWidth < 640 ? 28 : window.innerWidth < 768 ? 32 : 36}
                      style={{ color: formData.primaryColor || '#F97316' }}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <h3 className={`font-heading ${fontSizes.subheading} font-medium text-primary mb-4 sm:mb-5 transition-colors duration-300 group-hover:text-accent`}>
                    {service.title}
                  </h3>
                  <p className={`${fontSizes.body} text-muted-foreground leading-relaxed font-light`}>
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Divider with animation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent animate-fade-in"></div>
      </div>

      {/* Features Section - Simple List */}
      {formData.enabledSections?.features && formData.features?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-light text-primary text-center mb-12 sm:mb-16 lg:mb-20 tracking-tight animate-fade-in-up`}>
              Key Features
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
              {formData.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 sm:gap-6 pb-4 sm:pb-6 border-b border-border last:border-0 animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                  <div
                    className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center mt-1"
                    style={{ color: formData.primaryColor || '#F97316' }}
                  >
                    <Icon name="CheckIcon" size={window.innerWidth < 640 ? 20 : 24} />
                  </div>
                  <span className={`${fontSizes.body} text-primary leading-relaxed font-light flex-1`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-border"></div>
      </div>

      {/* How It Works Section */}
      {formData.enabledSections?.howItWorks && formData.howItWorks?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-light text-primary text-center mb-3 sm:mb-4 md:mb-5 animate-fade-in-up`}>
              How It Works
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20 max-w-2xl mx-auto px-4 leading-relaxed animate-fade-in-up`} style={{ animationDelay: '200ms' }}>
              Get started in simple steps
            </p>
            <div className={`grid grid-cols-1 ${formData.howItWorks.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-8 sm:gap-10 md:gap-12 lg:gap-16`}>
              {formData.howItWorks.map((item, index) => (
                <div key={item.id} className="relative text-center animate-fade-in-up" style={{ animationDelay: `${index * 300}ms` }}>
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-7 md:mb-8 border-2 text-2xl sm:text-3xl md:text-4xl font-light"
                    style={{ 
                      borderColor: formData.primaryColor || '#F97316',
                      color: formData.primaryColor || '#F97316'
                    }}
                  >
                    {item.step}
                  </div>
                  {index < formData.howItWorks.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-3/4 w-full h-px bg-border"></div>
                  )}
                  <h3 className={`font-heading ${fontSizes.subheading} font-medium text-primary mb-3 sm:mb-4`}>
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

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-border"></div>
      </div>

      {/* Statistics Section */}
      {formData.enabledSections?.statistics && formData.statistics?.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-y border-border">
          <div className="max-w-6xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-light text-primary text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in-up`}>
              Our Impact in Numbers
            </h2>
            <div className={`grid ${formData.statistics.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'} gap-6 sm:gap-8 lg:gap-10 divide-x divide-border`}>
              {formData.statistics.map((stat, index) => (
                <div key={stat.id} className="text-center px-4 animate-fade-in-up" style={{ animationDelay: `${index * 400}ms` }}>
                  <div
                    className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-2 sm:mb-3"
                    style={{ color: formData.primaryColor || '#F97316' }}
                  >
                    {stat.value}
                  </div>
                  <div className={`${fontSizes.body} text-muted-foreground font-light`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-border"></div>
      </div>

      {/* Pricing Section with improved mobile responsiveness */}
      {formData.enabledSections?.pricing && formData.pricing?.length > 0 && (
        <section className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-light text-primary text-center mb-16 sm:mb-20 md:mb-24 lg:mb-28 tracking-tight animate-fade-in-up`}>
              Pricing Plans
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 md:gap-10 lg:gap-12">
              {formData.pricing.map((plan) => (
                <div
                  key={plan.id}
                  className={`p-8 sm:p-9 md:p-10 lg:p-12 border transition-all duration-300 ease-smooth ${
                    plan.highlighted
                      ? 'border-2 transform scale-100 lg:scale-105'
                      : 'border hover:shadow-warm-md'
                  }`}
                  style={plan.highlighted ? { borderColor: formData.primaryColor || '#F97316' } : { borderColor: '#E5E7EB' }}
                >
                  <div className="mb-10 sm:mb-11 md:mb-12">
                    <h3 className={`font-heading ${fontSizes.heading} font-light text-primary mb-8 sm:mb-9 md:mb-10`}>
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span
                        className="font-heading text-5xl sm:text-6xl md:text-7xl font-light"
                        style={{ color: formData.primaryColor || '#F97316' }}
                      >
                        {plan.price.split('/')[0]}
                      </span>
                      {plan.price.includes('/') && (
                        <span className={`${fontSizes.body} text-muted-foreground font-light`}>
                          /{plan.price.split('/')[1]}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-5 sm:space-y-6 mb-10 sm:mb-11 md:mb-12">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 sm:gap-4">
                        <div
                          className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mt-0.5"
                          style={{ color: formData.primaryColor || '#F97316' }}
                        >
                          <Icon name="CheckIcon" size={window.innerWidth < 640 ? 18 : 20} />
                        </div>
                        <span className={`${fontSizes.body} text-primary font-light flex-1`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3.5 sm:py-4 border-2 font-body text-base sm:text-lg font-medium transition-all duration-300 ease-smooth ${
                      plan.highlighted ? 'text-white' : ''
                    }`}
                    style={
                      plan.highlighted
                        ? { 
                            backgroundColor: formData.primaryColor || '#F97316',
                            borderColor: formData.primaryColor || '#F97316'
                          }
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

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-border"></div>
      </div>

      {/* Testimonials Section */}
      {formData.enabledSections?.testimonials && formData.testimonials?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-light text-primary text-center mb-3 sm:mb-4 md:mb-5 animate-fade-in-up`}>
              What Our Customers Say
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20 max-w-2xl mx-auto px-4 leading-relaxed animate-fade-in-up`} style={{ animationDelay: '200ms' }}>
              Join thousands of satisfied customers worldwide
            </p>
            <div className={`grid grid-cols-1 ${formData.testimonials.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6 sm:gap-7 md:gap-8 lg:gap-10`}>
              {formData.testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="p-7 sm:p-8 md:p-9 border border-border hover:border-gray-300 transition-all duration-300 ease-smooth animate-fade-in-up" style={{ animationDelay: `${index * 500}ms` }}>
                  <div className="flex gap-1 mb-5 sm:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Icon
                        key={i}
                        name="StarIcon"
                        size={18}
                        style={{ color: formData.primaryColor || '#F97316', fill: formData.primaryColor || '#F97316' }}
                      />
                    ))}
                  </div>
                  <p className={`${fontSizes.body} text-primary mb-6 sm:mb-7 leading-relaxed`}>
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className={`font-heading ${fontSizes.subheading} font-medium text-primary`}>
                      {testimonial.name}
                    </p>
                    <p className={`${fontSizes.body} text-muted-foreground font-light`}>
                      {testimonial.role} · {testimonial.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-border"></div>
      </div>

      {/* FAQ Section */}
      {formData.enabledSections?.faqs && formData.faqs?.length > 0 && (
        <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className={`font-heading ${fontSizes.heading} font-light text-primary text-center mb-3 sm:mb-4 md:mb-5 animate-fade-in-up`}>
              Frequently Asked Questions
            </h2>
            <p className={`${fontSizes.subheading} text-muted-foreground text-center mb-10 sm:mb-14 md:mb-16 max-w-2xl mx-auto px-4 leading-relaxed animate-fade-in-up`} style={{ animationDelay: '200ms' }}>
              Find answers to common questions about our platform
            </p>
            <div className="space-y-5 sm:space-y-6 md:space-y-7">
              {formData.faqs.map((faq, index) => (
                <div
                  key={faq.id}
                  className="p-6 sm:p-7 md:p-8 border border-border hover:border-gray-300 transition-all duration-300 ease-smooth animate-fade-in-up" style={{ animationDelay: `${index * 600}ms` }}>
                  <h3 className={`font-heading ${fontSizes.subheading} font-medium text-primary mb-3 sm:mb-4`}>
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

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-border"></div>
      </div>

      {/* CTA Section - Minimal */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className={`font-heading ${fontSizes.heading} font-light text-primary mb-6 sm:mb-8 tracking-tight animate-fade-in-up`}>
            Ready to Get Started?
          </h2>
          <p className={`${fontSizes.body} text-muted-foreground mb-8 sm:mb-10 lg:mb-12 leading-relaxed font-light px-4 animate-fade-in-up`} style={{ animationDelay: '400ms' }}>
            Join thousands of businesses creating professional landing pages
          </p>
          <button
            className="group px-8 sm:px-10 lg:px-14 py-3 sm:py-3.5 lg:py-4 border-2 font-body text-sm sm:text-base font-medium hover:bg-opacity-5 transition-all duration-250 ease-smooth animate-fade-in-up relative overflow-hidden"
            style={{ 
              borderColor: formData.primaryColor || '#F97316',
              color: formData.primaryColor || '#F97316',
              animationDelay: '600ms'
            }}
          >
            <span className="relative z-10">{formData.ctaButtonText || 'Get Started'}</span>
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
              style={{ backgroundColor: formData.primaryColor || '#F97316' }}
            ></div>
          </button>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-border"></div>
      </div>

      {/* Contact Section */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <h2 className={`font-heading ${fontSizes.heading} font-light text-primary text-center mb-12 sm:mb-16 tracking-tight animate-fade-in-up`}>
            Get In Touch
          </h2>
          
          <form className="space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <label className="block font-body text-xs sm:text-sm font-light text-primary mb-3 uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-0 py-3 border-0 border-b border-input focus:outline-none focus:border-b-2 font-body text-sm sm:text-base text-primary font-light transition-colors duration-250"
                  style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block font-body text-xs sm:text-sm font-light text-primary mb-3 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-0 py-3 border-0 border-b border-input focus:outline-none focus:border-b-2 font-body text-sm sm:text-base text-primary font-light transition-colors duration-250"
                  style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block font-body text-xs sm:text-sm font-light text-primary mb-3 uppercase tracking-wider">
                Phone Number
              </label>
              <input
                type="tel"
                className="w-full px-0 py-3 border-0 border-b border-input focus:outline-none focus:border-b-2 font-body text-sm sm:text-base text-primary font-light transition-colors duration-250"
                style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div>
              <label className="block font-body text-xs sm:text-sm font-light text-primary mb-3 uppercase tracking-wider">
                Your Message
              </label>
              <textarea
                rows={5}
                className="w-full px-0 py-3 border-0 border-b border-input focus:outline-none focus:border-b-2 font-body text-sm sm:text-base text-primary font-light resize-none transition-colors duration-250"
                style={{ '--tw-ring-color': formData.primaryColor || '#F97316' } as any}
                placeholder="Tell us about your project..."
              />
            </div>
            <button
              type="button"
              className="w-full px-8 py-4 border-2 font-body text-sm sm:text-base font-medium hover:bg-opacity-5 transition-all duration-250 ease-smooth animate-fade-in-up"
              style={{ 
                borderColor: formData.primaryColor || '#F97316',
                color: formData.primaryColor || '#F97316',
                animationDelay: '800ms'
              }}
            >
              Send Message
            </button>
            {formData.telegramBotToken && formData.telegramChannelId && (
              <p className={`${fontSizes.body} text-muted-foreground font-light`}>
                Your message will be sent directly to our Telegram channel
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200 text-center">
        <div className="max-w-7xl mx-auto">
          {formData.logoUrl && (
            <div className="mb-4 flex justify-center">
              <img
                src={formData.logoUrl}
                alt={`${formData.companyName || 'Company'} logo`}
                className="h-6 sm:h-8 w-auto object-contain opacity-60"
              />
            </div>
          )}
          <p className={`${fontSizes.body} text-gray-600 mb-2`}>
            {formData.companyName || 'Your Company Name'}
          </p>
          <p className={`${fontSizes.small} text-gray-400`}>
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MinimalTemplate;