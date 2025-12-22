'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import Header from '@/components/common/Header';

interface Template {
  id: string;
  name: string;
  description: string;
  category: 'business' | 'tech' | 'creative' | 'ecommerce';
  style: 'modern' | 'classic' | 'minimal';
  colorScheme: string;
  thumbnail: string;
  previewImages: string[];
  isFeatured: boolean;
  features: string[];
  useCases: string[];
}

const TemplateGalleryPage = () => {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | Template['category']>('all');
  const [selectedStyle, setSelectedStyle] = useState<'all' | Template['style']>('all');
  const [selectedColorScheme, setSelectedColorScheme] = useState<'all' | string>('all');
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Mock template data
  const mockTemplates: Template[] = [
  {
    id: 'modern-tech-1',
    name: 'TechStart Pro',
    description: 'Modern tech startup landing page with bold typography and dynamic animations',
    category: 'tech',
    style: 'modern',
    colorScheme: 'blue',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_12e1ff968-1764661933896.png",
    previewImages: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=900&fit=crop',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&h=900&fit=crop'],

    isFeatured: true,
    features: ['Responsive Design', 'Modern UI', 'Fast Loading', 'SEO Optimized'],
    useCases: ['SaaS Products', 'Tech Startups', 'Software Solutions']
  },
  {
    id: 'creative-agency-1',
    name: 'Creative Studio',
    description: 'Bold and artistic design perfect for creative agencies and design studios',
    category: 'creative',
    style: 'modern',
    colorScheme: 'purple',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_177e5240c-1764648369778.png",
    previewImages: [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=900&fit=crop',
    'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&h=900&fit=crop'],

    isFeatured: true,
    features: ['Portfolio Showcase', 'Creative Layouts', 'Animation Effects', 'Gallery Integration'],
    useCases: ['Design Agencies', 'Creative Studios', 'Portfolios']
  },
  {
    id: 'minimal-business-1',
    name: 'Business Minimal',
    description: 'Clean and professional minimal design for corporate businesses',
    category: 'business',
    style: 'minimal',
    colorScheme: 'gray',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1f27b63a5-1765016736860.png",
    previewImages: [
    'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200&h=900&fit=crop',
    'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=900&fit=crop'],

    isFeatured: false,
    features: ['Clean Design', 'Professional Look', 'Easy Customization', 'Mobile First'],
    useCases: ['Corporate Websites', 'Consulting Firms', 'Professional Services']
  },
  {
    id: 'ecommerce-shop-1',
    name: 'E-Shop Launch',
    description: 'Product-focused e-commerce landing page with conversion optimization',
    category: 'ecommerce',
    style: 'modern',
    colorScheme: 'green',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_19e549b1b-1764651749305.png",
    previewImages: [
    'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=1200&h=900&fit=crop',
    'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=900&fit=crop'],

    isFeatured: true,
    features: ['Product Showcase', 'Cart Integration', 'Payment Ready', 'Inventory Display'],
    useCases: ['Online Stores', 'Product Launch', 'E-commerce Sites']
  },
  {
    id: 'classic-business-1',
    name: 'Classic Corporate',
    description: 'Traditional corporate design with timeless elegance and professionalism',
    category: 'business',
    style: 'classic',
    colorScheme: 'navy',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_11450a826-1766404322808.png",
    previewImages: [
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&h=900&fit=crop',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=900&fit=crop'],

    isFeatured: false,
    features: ['Classic Layout', 'Professional Styling', 'Corporate Identity', 'Trust Building'],
    useCases: ['Established Businesses', 'Law Firms', 'Financial Services']
  },
  {
    id: 'tech-minimal-1',
    name: 'Tech Minimal',
    description: 'Sleek minimal tech design with focus on functionality and clarity',
    category: 'tech',
    style: 'minimal',
    colorScheme: 'teal',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1086f1ad3-1764998219078.png",
    previewImages: [
    'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&h=900&fit=crop',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=900&fit=crop'],

    isFeatured: false,
    features: ['Minimal Design', 'Tech Focused', 'Fast Performance', 'Developer Friendly'],
    useCases: ['Tech Products', 'API Documentation', 'Developer Tools']
  },
  {
    id: 'creative-minimal-1',
    name: 'Creative Minimal',
    description: 'Minimalist approach to creative showcase with elegant simplicity',
    category: 'creative',
    style: 'minimal',
    colorScheme: 'pink',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_158c4f4cd-1766404324137.png",
    previewImages: [
    'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&h=900&fit=crop',
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=900&fit=crop'],

    isFeatured: false,
    features: ['Artistic Layout', 'Minimal Aesthetic', 'Visual Focus', 'Portfolio Ready'],
    useCases: ['Photographers', 'Artists', 'Creative Professionals']
  },
  {
    id: 'ecommerce-classic-1',
    name: 'E-Commerce Classic',
    description: 'Traditional e-commerce layout with proven conversion patterns',
    category: 'ecommerce',
    style: 'classic',
    colorScheme: 'red',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_10e33cb29-1766404324449.png",
    previewImages: [
    'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=900&fit=crop',
    'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&h=900&fit=crop'],

    isFeatured: false,
    features: ['Classic E-commerce', 'Trust Signals', 'Easy Navigation', 'Conversion Focused'],
    useCases: ['Retail Stores', 'Fashion Shops', 'Product Catalogs']
  }];


  useEffect(() => {
    setIsHydrated(true);
    setTemplates(mockTemplates);
  }, []);

  const handleUseTemplate = (templateId: string) => {
    setShowSuccessMessage(true);
    setTimeout(() => {
      router.push(`/template-customization-hub?templateId=${templateId}`);
    }, 1000);
  };

  const openPreview = (template: Template) => {
    setPreviewTemplate(template);
  };

  const closePreview = () => {
    setPreviewTemplate(null);
  };

  // Filter templates
  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.useCases.some((use) => use.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesStyle = selectedStyle === 'all' || template.style === selectedStyle;
    const matchesColor = selectedColorScheme === 'all' || template.colorScheme === selectedColorScheme;
    return matchesSearch && matchesCategory && matchesStyle && matchesColor;
  });

  const featuredTemplates = filteredTemplates.filter((t) => t.isFeatured);
  const regularTemplates = filteredTemplates.filter((t) => !t.isFeatured);

  const getCategoryColor = (category: Template['category']) => {
    switch (category) {
      case 'business':return 'bg-blue-100 text-blue-800';
      case 'tech':return 'bg-purple-100 text-purple-800';
      case 'creative':return 'bg-pink-100 text-pink-800';
      case 'ecommerce':return 'bg-green-100 text-green-800';
      default:return 'bg-gray-100 text-gray-800';
    }
  };

  const getStyleColor = (style: Template['style']) => {
    switch (style) {
      case 'modern':return 'bg-indigo-100 text-indigo-800';
      case 'classic':return 'bg-amber-100 text-amber-800';
      case 'minimal':return 'bg-gray-100 text-gray-800';
      default:return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isHydrated) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading templates...</p>
        </div>
      </div>);

  }

  return (
    <>
      <Header currentPath="/template-gallery" />
      
      <div className="min-h-screen bg-background pt-16">
        {/* Success Message */}
        {showSuccessMessage &&
        <div className="fixed top-20 right-6 z-[150] animate-fade-in-up">
            <div className="bg-success text-success-foreground px-6 py-3 rounded-md shadow-warm-lg flex items-center gap-3">
              <Icon name="CheckCircleIcon" size={20} />
              <span className="font-body text-sm font-medium">Loading template in builder...</span>
            </div>
          </div>
        }

        {/* Preview Modal */}
        {previewTemplate &&
        <div className="fixed inset-0 bg-black/80 z-[200] flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-card rounded-lg shadow-warm-xl max-w-6xl w-full max-h-[90vh] overflow-hidden animate-scale-in">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary mb-1">
                    {previewTemplate.name}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground">
                    {previewTemplate.description}
                  </p>
                </div>
                <button
                onClick={closePreview}
                className="p-2 rounded-full hover:bg-muted transition-colors duration-250"
                aria-label="Close preview">

                  <Icon name="XMarkIcon" size={24} className="text-primary" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="overflow-y-auto max-h-[calc(90vh-200px)] p-6">
                <div className="space-y-6">
                  {previewTemplate.previewImages.map((image, index) =>
                <div key={index} className="rounded-lg overflow-hidden shadow-warm-md">
                      <AppImage
                    src={image}
                    alt={`${previewTemplate.name} preview image ${index + 1}`}
                    className="w-full h-auto" />

                    </div>
                )}
                </div>

                {/* Template Info */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-heading text-lg font-semibold text-primary mb-3">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {previewTemplate.features.map((feature, index) =>
                    <li key={index} className="flex items-center gap-2 font-body text-sm text-muted-foreground">
                          <Icon name="CheckCircleIcon" size={16} className="text-accent flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                    )}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-heading text-lg font-semibold text-primary mb-3">
                      Perfect For
                    </h4>
                    <ul className="space-y-2">
                      {previewTemplate.useCases.map((useCase, index) =>
                    <li key={index} className="flex items-center gap-2 font-body text-sm text-muted-foreground">
                          <Icon name="SparklesIcon" size={16} className="text-accent flex-shrink-0" />
                          <span>{useCase}</span>
                        </li>
                    )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
                <button
                onClick={closePreview}
                className="px-6 py-3 font-body font-medium text-primary bg-muted rounded-md hover:bg-muted/80 transition-colors duration-250">

                  Close Preview
                </button>
                <button
                onClick={() => handleUseTemplate(previewTemplate.id)}
                className="px-6 py-3 font-body font-medium text-white bg-accent rounded-md hover:bg-accent/90 transition-all duration-250 hover:scale-105 shadow-warm-md hover:shadow-warm-lg flex items-center gap-2">

                  <Icon name="RocketLaunchIcon" size={20} />
                  <span>Use This Template</span>
                </button>
              </div>
            </div>
          </div>
        }

        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-6 animate-fade-in-up text-sm font-body text-muted-foreground">
            <Link href="/workspace-dashboard" className="hover:text-primary transition-colors duration-250">
              Workspace
            </Link>
            <Icon name="ChevronRightIcon" size={16} />
            <span className="text-primary">Template Gallery</span>
          </nav>

          {/* Header Section */}
          <div className="mb-8 animate-fade-in-up">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
              <div>
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-3">
                  Template Gallery
                </h1>
                <p className="font-body text-lg text-muted-foreground max-w-2xl">
                  Choose from our collection of professionally designed landing page templates. 
                  Each template is fully customizable and optimized for conversions.
                </p>
              </div>
              <Link
                href="/workspace-dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-primary font-body font-medium rounded-md hover:bg-muted/80 transition-colors duration-250 whitespace-nowrap">

                <Icon name="ArrowLeftIcon" size={20} />
                <span>Back to Workspace</span>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
              <Icon
                name="MagnifyingGlassIcon"
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

              <input
                type="text"
                placeholder="Search templates by name, description, or use case..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-lg font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250" />

            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedCategory === 'all' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  All
                </button>
                <button
                  onClick={() => setSelectedCategory('business')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedCategory === 'business' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  Business
                </button>
                <button
                  onClick={() => setSelectedCategory('tech')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedCategory === 'tech' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  Tech
                </button>
                <button
                  onClick={() => setSelectedCategory('creative')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedCategory === 'creative' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  Creative
                </button>
                <button
                  onClick={() => setSelectedCategory('ecommerce')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedCategory === 'ecommerce' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  E-commerce
                </button>
              </div>

              <div className="w-px h-8 bg-border" />

              {/* Style Filter */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedStyle('all')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedStyle === 'all' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  All Styles
                </button>
                <button
                  onClick={() => setSelectedStyle('modern')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedStyle === 'modern' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  Modern
                </button>
                <button
                  onClick={() => setSelectedStyle('classic')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedStyle === 'classic' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  Classic
                </button>
                <button
                  onClick={() => setSelectedStyle('minimal')}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-250 ${
                  selectedStyle === 'minimal' ? 'bg-accent text-white shadow-warm-md' : 'bg-card text-primary border border-border hover:border-accent'}`
                  }>

                  Minimal
                </button>
              </div>
            </div>
          </div>

          {/* Featured Templates Section */}
          {featuredTemplates.length > 0 &&
          <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <Icon name="SparklesIcon" size={24} className="text-accent" />
                <h2 className="font-heading text-2xl font-bold text-primary">
                  Featured Templates
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredTemplates.map((template, index) =>
              <div
                key={template.id}
                className="bg-card rounded-lg shadow-warm-md hover:shadow-warm-lg transition-all duration-300 overflow-hidden group animate-fade-in-up"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}>

                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4 z-10 bg-accent text-white px-3 py-1 rounded-full font-body text-xs font-medium shadow-warm-md flex items-center gap-1">
                      <Icon name="StarIcon" size={14} />
                      <span>Featured</span>
                    </div>

                    {/* Template Thumbnail */}
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <AppImage
                    src={template.thumbnail}
                    alt={`${template.name} landing page template preview`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-6 gap-3">
                        <button
                      onClick={() => openPreview(template)}
                      className="w-full px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-md hover:bg-white/30 transition-colors duration-250 flex items-center justify-center gap-2 font-body text-sm font-medium">

                          <Icon name="EyeIcon" size={18} />
                          <span>Preview</span>
                        </button>
                        <button
                      onClick={() => handleUseTemplate(template.id)}
                      className="w-full px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors duration-250 flex items-center justify-center gap-2 font-body text-sm font-medium shadow-warm-md">

                          <Icon name="RocketLaunchIcon" size={18} />
                          <span>Use Template</span>
                        </button>
                      </div>
                    </div>

                    {/* Template Info */}
                    <div className="p-5">
                      <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                        {template.name}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2">
                        {template.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(template.category)} capitalize`}>
                          {template.category}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStyleColor(template.style)} capitalize`}>
                          {template.style}
                        </span>
                      </div>

                      {/* Mobile Action Buttons */}
                      <div className="flex gap-2 md:hidden">
                        <button
                      onClick={() => openPreview(template)}
                      className="flex-1 px-3 py-2 bg-muted text-primary rounded-md hover:bg-muted/80 transition-colors duration-250 text-sm font-medium font-body">

                          Preview
                        </button>
                        <button
                      onClick={() => handleUseTemplate(template.id)}
                      className="flex-1 px-3 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors duration-250 text-sm font-medium font-body">

                          Use Template
                        </button>
                      </div>
                    </div>
                  </div>
              )}
              </div>
            </div>
          }

          {/* All Templates Section */}
          {regularTemplates.length > 0 &&
          <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <h2 className="font-heading text-2xl font-bold text-primary mb-6">
                All Templates
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularTemplates.map((template, index) =>
              <div
                key={template.id}
                className="bg-card rounded-lg shadow-warm-md hover:shadow-warm-lg transition-all duration-300 overflow-hidden group animate-fade-in-up"
                style={{ animationDelay: `${(index + 3) * 100}ms` }}>

                    {/* Template Thumbnail */}
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <AppImage
                    src={template.thumbnail}
                    alt={`${template.name} landing page template preview`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-6 gap-3">
                        <button
                      onClick={() => openPreview(template)}
                      className="w-full px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-md hover:bg-white/30 transition-colors duration-250 flex items-center justify-center gap-2 font-body text-sm font-medium">

                          <Icon name="EyeIcon" size={18} />
                          <span>Preview</span>
                        </button>
                        <button
                      onClick={() => handleUseTemplate(template.id)}
                      className="w-full px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors duration-250 flex items-center justify-center gap-2 font-body text-sm font-medium shadow-warm-md">

                          <Icon name="RocketLaunchIcon" size={18} />
                          <span>Use Template</span>
                        </button>
                      </div>
                    </div>

                    {/* Template Info */}
                    <div className="p-5">
                      <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                        {template.name}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2">
                        {template.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(template.category)} capitalize`}>
                          {template.category}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStyleColor(template.style)} capitalize`}>
                          {template.style}
                        </span>
                      </div>

                      {/* Mobile Action Buttons */}
                      <div className="flex gap-2 md:hidden">
                        <button
                      onClick={() => openPreview(template)}
                      className="flex-1 px-3 py-2 bg-muted text-primary rounded-md hover:bg-muted/80 transition-colors duration-250 text-sm font-medium font-body">

                          Preview
                        </button>
                        <button
                      onClick={() => handleUseTemplate(template.id)}
                      className="flex-1 px-3 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors duration-250 text-sm font-medium font-body">

                          Use Template
                        </button>
                      </div>
                    </div>
                  </div>
              )}
              </div>
            </div>
          }

          {/* No Results */}
          {filteredTemplates.length === 0 &&
          <div className="text-center py-16 animate-fade-in">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="MagnifyingGlassIcon" size={48} className="text-muted-foreground" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                No templates found
              </h3>
              <p className="font-body text-muted-foreground mb-6 max-w-md mx-auto">
                Try adjusting your search or filters to find the perfect template
              </p>
              <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedStyle('all');
                setSelectedColorScheme('all');
              }}
              className="px-6 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 hover:scale-105">

                Clear All Filters
              </button>
            </div>
          }
        </div>
      </div>
    </>);

};

export default TemplateGalleryPage;