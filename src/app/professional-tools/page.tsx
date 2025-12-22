'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

type ToolCategory = 'seo' | 'analytics' | 'abtesting' | 'export' | 'performance' | 'domain' | 'premium' | 'whitelabel' | 'collaboration' | 'versioncontrol' | 'integrations' | 'leadcapture' | 'testing' | 'monetization';

interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
  href: string;
  badge?: string;
  color: string;
}

const ProfessionalToolsPage = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | ToolCategory>('all');

  const tools: Tool[] = [
    {
      id: '1',
      name: 'SEO Optimizer',
      description: 'Manage meta tags, Open Graph, Twitter Cards, and structured data for better search rankings',
      category: 'seo',
      icon: 'MagnifyingGlassIcon',
      href: '/professional-tools/seo-optimizer',
      color: 'bg-blue-500'
    },
    {
      id: '2',
      name: 'Analytics Dashboard',
      description: 'Track page views, user behavior, conversion rates, and performance metrics in real-time',
      category: 'analytics',
      icon: 'ChartBarIcon',
      href: '/professional-tools/analytics-dashboard',
      color: 'bg-green-500'
    },
    {
      id: '3',
      name: 'A/B Testing',
      description: 'Create and manage split tests to optimize conversion rates and user engagement',
      category: 'abtesting',
      icon: 'BeakerIcon',
      href: '/professional-tools/ab-testing',
      badge: 'Pro',
      color: 'bg-purple-500'
    },
    {
      id: '4',
      name: 'Advanced Export',
      description: 'Export landing pages as PDF, HTML, React components, or optimized production builds',
      category: 'export',
      icon: 'ArrowDownTrayIcon',
      href: '/professional-tools/advanced-export',
      color: 'bg-orange-500'
    },
    {
      id: '5',
      name: 'Performance Optimizer',
      description: 'Analyze and optimize page load times, image compression, and code splitting',
      category: 'performance',
      icon: 'BoltIcon',
      href: '/professional-tools/performance-optimizer',
      color: 'bg-yellow-500'
    },
    {
      id: '6',
      name: 'Custom Domain',
      description: 'Connect your custom domain and manage SSL certificates for professional branding',
      category: 'domain',
      icon: 'GlobeAltIcon',
      href: '/professional-tools/custom-domain',
      badge: 'Pro',
      color: 'bg-indigo-500'
    },
    {
      id: '7',
      name: 'Premium Features',
      description: 'Manage subscription tiers, feature access, and billing for premium users',
      category: 'premium',
      icon: 'StarIcon',
      href: '/professional-tools/premium-features',
      badge: 'Enterprise',
      color: 'bg-pink-500'
    },
    {
      id: '8',
      name: 'White-Label Options',
      description: 'Remove branding, customize logos, colors, and create fully branded experiences for clients',
      category: 'whitelabel',
      icon: 'PaintBrushIcon',
      href: '/professional-tools/white-label',
      badge: 'Enterprise',
      color: 'bg-rose-500'
    },
    {
      id: '9',
      name: 'Team Collaboration',
      description: 'Invite team members, manage permissions, real-time editing, and comments',
      category: 'collaboration',
      icon: 'UsersIcon',
      href: '/professional-tools/team-collaboration',
      badge: 'Pro',
      color: 'bg-cyan-500'
    },
    {
      id: '10',
      name: 'Version Control',
      description: 'Track changes, create restore points, compare versions, and rollback to previous states',
      category: 'versioncontrol',
      icon: 'ClockIcon',
      href: '/professional-tools/version-control',
      badge: 'Pro',
      color: 'bg-emerald-500'
    },
    {
      id: '11',
      name: 'Custom Integrations',
      description: 'Connect with Zapier, Webhooks, REST APIs, and custom third-party services',
      category: 'integrations',
      icon: 'PuzzlePieceIcon',
      href: '/professional-tools/custom-integrations',
      badge: 'Enterprise',
      color: 'bg-violet-500'
    },
    {
      id: '12',
      name: 'Lead Capture',
      description: 'Create advanced forms, popup builders, exit-intent modals, and CRM integrations',
      category: 'leadcapture',
      icon: 'UserPlusIcon',
      href: '/professional-tools/lead-capture',
      color: 'bg-amber-500'
    },
    {
      id: '13',
      name: 'Automated Testing',
      description: 'Run automated tests, cross-browser compatibility checks, and performance audits',
      category: 'testing',
      icon: 'CheckCircleIcon',
      href: '/professional-tools/automated-testing',
      badge: 'Pro',
      color: 'bg-teal-500'
    },
    {
      id: '14',
      name: 'Advanced Monetization',
      description: 'Stripe integration, subscription management, payment gateways, and revenue analytics',
      category: 'monetization',
      icon: 'CurrencyDollarIcon',
      href: '/professional-tools/advanced-monetization',
      badge: 'Enterprise',
      color: 'bg-lime-500'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Tools', icon: 'RectangleStackIcon' },
    { id: 'seo', name: 'SEO', icon: 'MagnifyingGlassIcon' },
    { id: 'analytics', name: 'Analytics', icon: 'ChartBarIcon' },
    { id: 'abtesting', name: 'A/B Testing', icon: 'BeakerIcon' },
    { id: 'export', name: 'Export', icon: 'ArrowDownTrayIcon' },
    { id: 'performance', name: 'Performance', icon: 'BoltIcon' },
    { id: 'domain', name: 'Domain', icon: 'GlobeAltIcon' },
    { id: 'premium', name: 'Premium', icon: 'StarIcon' },
    { id: 'whitelabel', name: 'White-Label', icon: 'PaintBrushIcon' },
    { id: 'collaboration', name: 'Collaboration', icon: 'UsersIcon' },
    { id: 'versioncontrol', name: 'Version Control', icon: 'ClockIcon' },
    { id: 'integrations', name: 'Integrations', icon: 'PuzzlePieceIcon' },
    { id: 'leadcapture', name: 'Lead Capture', icon: 'UserPlusIcon' },
    { id: 'testing', name: 'Testing', icon: 'CheckCircleIcon' },
    { id: 'monetization', name: 'Monetization', icon: 'CurrencyDollarIcon' }
  ];

  const filteredTools = activeCategory === 'all' 
    ? tools 
    : tools.filter(tool => tool.category === activeCategory);

  return (
    <>
      <Header currentPath="/professional-tools" />
      
      <div className="min-h-screen bg-background pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
                  Professional Tools
                </h1>
                <p className="font-body text-muted-foreground">
                  Enterprise-grade features to scale your landing page business
                </p>
              </div>
              <Link
                href="/workspace-dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 bg-card border-2 border-accent text-accent font-body font-medium rounded-md hover:bg-accent hover:text-white transition-all duration-250">
                <Icon name="ArrowLeftIcon" size={20} />
                <span>Back to Workspace</span>
              </Link>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-3 min-w-max pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-250 ${
                    activeCategory === category.id
                      ? 'bg-accent text-white shadow-warm-md'
                      : 'bg-card text-primary hover:bg-muted'
                  }`}
                >
                  <Icon name={category.icon as any} size={18} />
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool, index) => (
              <Link
                key={tool.id}
                href={tool.href}
                className="group bg-card rounded-lg shadow-warm-md hover:shadow-warm-lg transition-all duration-300 overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${tool.color} rounded-lg flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-250`}>
                      <Icon name={tool.icon as any} size={24} />
                    </div>
                    {tool.badge && (
                      <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                        {tool.badge}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-heading text-xl font-semibold text-primary mb-2 group-hover:text-accent transition-colors duration-250">
                    {tool.name}
                  </h3>
                  
                  <p className="font-body text-sm text-muted-foreground mb-4">
                    {tool.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-accent font-body text-sm font-medium">
                    <span>Open Tool</span>
                    <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform duration-250" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="FolderIcon" size={48} className="text-muted-foreground" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                No tools found
              </h3>
              <p className="font-body text-muted-foreground">
                Try selecting a different category
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProfessionalToolsPage;