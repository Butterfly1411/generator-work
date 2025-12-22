'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  canonicalUrl: string;
  robots: string;
}

const SEOOptimizerPage = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<'basic' | 'opengraph' | 'twitter' | 'advanced'>('basic');
  const [showPreview, setShowPreview] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const [seoConfig, setSeoConfig] = useState<SEOConfig>({
    title: 'Modern Landing Page Builder | Create Stunning Pages',
    description: 'Build professional landing pages with our easy-to-use builder. No coding required. Choose from beautiful templates and customize in minutes.',
    keywords: 'landing page builder, website builder, no code, templates, marketing',
    ogTitle: 'Modern Landing Page Builder',
    ogDescription: 'Create stunning landing pages without coding',
    ogImage: "https://img.rocket.new/generatedImages/rocket_gen_img_178b893e7-1764652055781.png",
    twitterTitle: 'Modern Landing Page Builder',
    twitterDescription: 'Create stunning landing pages without coding',
    twitterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_15e5f82ff-1764696883262.png",
    canonicalUrl: 'https://yourdomain.com',
    robots: 'index, follow'
  });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleSave = () => {
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const handleInputChange = (field: keyof SEOConfig, value: string) => {
    setSeoConfig((prev) => ({ ...prev, [field]: value }));
  };

  const generateMetaTags = () => {
    return `<!-- Basic Meta Tags -->
<title>${seoConfig.title}</title>
<meta name="description" content="${seoConfig.description}" />
<meta name="keywords" content="${seoConfig.keywords}" />
<meta name="robots" content="${seoConfig.robots}" />
<link rel="canonical" href="${seoConfig.canonicalUrl}" />

<!-- Open Graph Meta Tags -->
<meta property="og:title" content="${seoConfig.ogTitle}" />
<meta property="og:description" content="${seoConfig.ogDescription}" />
<meta property="og:image" content="${seoConfig.ogImage}" />
<meta property="og:url" content="${seoConfig.canonicalUrl}" />
<meta property="og:type" content="website" />

<!-- Twitter Card Meta Tags -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${seoConfig.twitterTitle}" />
<meta name="twitter:description" content="${seoConfig.twitterDescription}" />
<meta name="twitter:image" content="${seoConfig.twitterImage}" />`;
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(generateMetaTags());
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  if (!isHydrated) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading SEO optimizer...</p>
        </div>
      </div>);

  }

  return (
    <>
      <Header currentPath="/professional-tools/seo-optimizer" />
      
      <div className="min-h-screen bg-background pt-16">
        {showSuccessMessage &&
        <div className="fixed top-20 right-6 z-[150] animate-fade-in-up">
            <div className="bg-success text-success-foreground px-6 py-3 rounded-md shadow-warm-lg flex items-center gap-3">
              <Icon name="CheckCircleIcon" size={20} />
              <span className="font-body text-sm font-medium">Changes saved successfully!</span>
            </div>
          </div>
        }

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                    <Icon name="MagnifyingGlassIcon" size={24} />
                  </div>
                  <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary">
                    SEO Optimizer
                  </h1>
                </div>
                <p className="font-body text-muted-foreground">
                  Optimize your landing page for search engines and social media
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-card border-2 border-accent text-accent font-body font-medium rounded-md hover:bg-accent hover:text-white transition-all duration-250">
                  <Icon name="EyeIcon" size={20} />
                  <span>{showPreview ? 'Hide' : 'Show'} Preview</span>
                </button>
                <Link
                  href="/professional-tools"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-primary font-body font-medium rounded-md hover:bg-muted/80 transition-all duration-250">
                  <Icon name="ArrowLeftIcon" size={20} />
                  <span>Back</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="bg-card rounded-lg shadow-warm-md mb-6 overflow-hidden">
                <div className="flex border-b border-border overflow-x-auto">
                  {[
                  { id: 'basic', label: 'Basic SEO', icon: 'DocumentTextIcon' },
                  { id: 'opengraph', label: 'Open Graph', icon: 'ShareIcon' },
                  { id: 'twitter', label: 'Twitter Card', icon: 'ChatBubbleLeftRightIcon' },
                  { id: 'advanced', label: 'Advanced', icon: 'Cog6ToothIcon' }].
                  map((tab) =>
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 font-body font-medium transition-colors duration-250 whitespace-nowrap ${
                    activeTab === tab.id ?
                    'text-accent border-b-2 border-accent' : 'text-muted-foreground hover:text-primary'}`
                    }>

                      <Icon name={tab.icon as any} size={18} />
                      <span>{tab.label}</span>
                    </button>
                  )}
                </div>

                <div className="p-6">
                  {/* Basic SEO Tab */}
                  {activeTab === 'basic' &&
                  <div className="space-y-6 animate-fade-in">
                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          Page Title
                        </label>
                        <input
                        type="text"
                        value={seoConfig.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="Your amazing page title (50-60 characters)" />

                        <p className="mt-2 font-body text-xs text-muted-foreground">
                          {seoConfig.title.length} characters {seoConfig.title.length < 50 ? '(too short)' : seoConfig.title.length > 60 ? '(too long)' : '(optimal)'}
                        </p>
                      </div>

                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          Meta Description
                        </label>
                        <textarea
                        value={seoConfig.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        rows={4}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                        placeholder="Brief description of your page (150-160 characters)" />

                        <p className="mt-2 font-body text-xs text-muted-foreground">
                          {seoConfig.description.length} characters {seoConfig.description.length < 150 ? '(too short)' : seoConfig.description.length > 160 ? '(too long)' : '(optimal)'}
                        </p>
                      </div>

                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          Keywords (comma separated)
                        </label>
                        <input
                        type="text"
                        value={seoConfig.keywords}
                        onChange={(e) => handleInputChange('keywords', e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="keyword1, keyword2, keyword3" />

                      </div>
                    </div>
                  }

                  {/* Open Graph Tab */}
                  {activeTab === 'opengraph' &&
                  <div className="space-y-6 animate-fade-in">
                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          OG Title
                        </label>
                        <input
                        type="text"
                        value={seoConfig.ogTitle}
                        onChange={(e) => handleInputChange('ogTitle', e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="Title for Facebook/LinkedIn sharing" />

                      </div>

                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          OG Description
                        </label>
                        <textarea
                        value={seoConfig.ogDescription}
                        onChange={(e) => handleInputChange('ogDescription', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                        placeholder="Description for social media sharing" />

                      </div>

                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          OG Image URL
                        </label>
                        <input
                        type="url"
                        value={seoConfig.ogImage}
                        onChange={(e) => handleInputChange('ogImage', e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="https://example.com/image.jpg (1200x630 recommended)" />

                        <p className="mt-2 font-body text-xs text-muted-foreground">
                          Recommended size: 1200x630 pixels
                        </p>
                      </div>
                    </div>
                  }

                  {/* Twitter Card Tab */}
                  {activeTab === 'twitter' &&
                  <div className="space-y-6 animate-fade-in">
                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          Twitter Title
                        </label>
                        <input
                        type="text"
                        value={seoConfig.twitterTitle}
                        onChange={(e) => handleInputChange('twitterTitle', e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="Title for Twitter sharing" />

                      </div>

                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          Twitter Description
                        </label>
                        <textarea
                        value={seoConfig.twitterDescription}
                        onChange={(e) => handleInputChange('twitterDescription', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                        placeholder="Description for Twitter card" />

                      </div>

                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          Twitter Image URL
                        </label>
                        <input
                        type="url"
                        value={seoConfig.twitterImage}
                        onChange={(e) => handleInputChange('twitterImage', e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="https://example.com/image.jpg" />

                        <p className="mt-2 font-body text-xs text-muted-foreground">
                          Recommended size: 1200x675 pixels
                        </p>
                      </div>
                    </div>
                  }

                  {/* Advanced Tab */}
                  {activeTab === 'advanced' &&
                  <div className="space-y-6 animate-fade-in">
                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          Canonical URL
                        </label>
                        <input
                        type="url"
                        value={seoConfig.canonicalUrl}
                        onChange={(e) => handleInputChange('canonicalUrl', e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="https://yourdomain.com/page" />

                        <p className="mt-2 font-body text-xs text-muted-foreground">
                          Helps prevent duplicate content issues
                        </p>
                      </div>

                      <div>
                        <label className="block font-body text-sm font-medium text-primary mb-2">
                          Robots Meta Tag
                        </label>
                        <select
                        value={seoConfig.robots}
                        onChange={(e) => handleInputChange('robots', e.target.value)}
                        className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent">

                          <option value="index, follow">Index & Follow (Recommended)</option>
                          <option value="index, nofollow">Index & No Follow</option>
                          <option value="noindex, follow">No Index & Follow</option>
                          <option value="noindex, nofollow">No Index & No Follow</option>
                        </select>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
                        <div className="flex gap-3">
                          <Icon name="InformationCircleIcon" size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-body font-medium text-blue-900 mb-1">Structured Data</h4>
                            <p className="font-body text-sm text-blue-700">
                              Add JSON-LD structured data to help search engines understand your content better. This feature is coming soon!
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  }
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleSave}
                  className="flex-1 px-6 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-colors duration-250 shadow-warm-md hover:shadow-warm-lg">

                  Save SEO Settings
                </button>
                <button
                  onClick={copyToClipboard}
                  className="px-6 py-3 bg-card border-2 border-accent text-accent font-body font-medium rounded-md hover:bg-accent hover:text-white transition-all duration-250">

                  Copy Meta Tags
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* SEO Score */}
              <div className="bg-card rounded-lg shadow-warm-md p-6">
                <h3 className="font-heading text-lg font-semibold text-primary mb-4">SEO Score</h3>
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="transform -rotate-90 w-32 h-32">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-muted" />

                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${85 * 3.52} 351.86`}
                      className="text-green-500" />

                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">85</span>
                  </div>
                </div>
                <p className="text-center font-body text-sm text-muted-foreground">
                  Your SEO configuration is looking great!
                </p>
              </div>

              {/* Quick Tips */}
              <div className="bg-card rounded-lg shadow-warm-md p-6">
                <h3 className="font-heading text-lg font-semibold text-primary mb-4">Quick Tips</h3>
                <ul className="space-y-3">
                  {[
                  'Keep titles under 60 characters',
                  'Descriptions should be 150-160 chars',
                  'Use unique images for social sharing',
                  'Include target keywords naturally',
                  'Set canonical URLs to avoid duplicates'].
                  map((tip, index) =>
                  <li key={index} className="flex items-start gap-2">
                      <Icon name="CheckCircleIcon" size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-muted-foreground">{tip}</span>
                    </li>
                  )}
                </ul>
              </div>

              {/* Preview Toggle */}
              {showPreview &&
              <div className="bg-card rounded-lg shadow-warm-md p-6 animate-fade-in">
                  <h3 className="font-heading text-lg font-semibold text-primary mb-4">Generated Code</h3>
                  <div className="bg-background p-4 rounded-md font-mono text-xs text-primary overflow-x-auto">
                    <pre className="whitespace-pre-wrap">{generateMetaTags()}</pre>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </>);

};

export default SEOOptimizerPage;