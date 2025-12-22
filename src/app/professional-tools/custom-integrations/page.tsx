'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'automation' | 'crm' | 'analytics' | 'payment' | 'email' | 'custom';
  status: 'connected' | 'disconnected' | 'error';
  lastSync?: string;
  color: string;
}

interface Webhook {
  id: string;
  name: string;
  url: string;
  events: string[];
  status: 'active' | 'inactive';
  lastTriggered?: string;
}

const CustomIntegrationsPage = () => {
  const [activeTab, setActiveTab] = useState<'integrations' | 'webhooks' | 'api' | 'custom'>('integrations');
  const [showAddIntegration, setShowAddIntegration] = useState(false);

  const integrations: Integration[] = [
    {
      id: '1',
      name: 'Zapier',
      description: 'Connect with 5000+ apps and automate workflows',
      icon: 'BoltIcon',
      category: 'automation',
      status: 'connected',
      lastSync: '2 minutes ago',
      color: 'bg-orange-500'
    },
    {
      id: '2',
      name: 'HubSpot CRM',
      description: 'Sync contacts and track customer interactions',
      icon: 'UserGroupIcon',
      category: 'crm',
      status: 'connected',
      lastSync: '1 hour ago',
      color: 'bg-red-500'
    },
    {
      id: '3',
      name: 'Google Analytics',
      description: 'Track website traffic and user behavior',
      icon: 'ChartBarIcon',
      category: 'analytics',
      status: 'connected',
      lastSync: '5 minutes ago',
      color: 'bg-blue-500'
    },
    {
      id: '4',
      name: 'Stripe',
      description: 'Accept payments and manage subscriptions',
      icon: 'CreditCardIcon',
      category: 'payment',
      status: 'disconnected',
      color: 'bg-purple-500'
    },
    {
      id: '5',
      name: 'Mailchimp',
      description: 'Email marketing and automation platform',
      icon: 'EnvelopeIcon',
      category: 'email',
      status: 'error',
      lastSync: '3 days ago',
      color: 'bg-yellow-500'
    },
    {
      id: '6',
      name: 'Slack',
      description: 'Get notifications and updates in Slack',
      icon: 'ChatBubbleLeftRightIcon',
      category: 'automation',
      status: 'disconnected',
      color: 'bg-pink-500'
    }
  ];

  const webhooks: Webhook[] = [
    {
      id: '1',
      name: 'Form Submission',
      url: 'https://api.example.com/webhooks/form-submit',
      events: ['form.submitted', 'form.validated'],
      status: 'active',
      lastTriggered: '10 minutes ago'
    },
    {
      id: '2',
      name: 'Page Published',
      url: 'https://api.example.com/webhooks/page-published',
      events: ['page.published', 'page.updated'],
      status: 'active',
      lastTriggered: '2 hours ago'
    },
    {
      id: '3',
      name: 'User Registration',
      url: 'https://api.example.com/webhooks/user-registered',
      events: ['user.registered', 'user.verified'],
      status: 'inactive'
    }
  ];

  const tabs = [
    { id: 'integrations', name: 'Integrations', icon: 'PuzzlePieceIcon', count: integrations.length },
    { id: 'webhooks', name: 'Webhooks', icon: 'LinkIcon', count: webhooks.length },
    { id: 'api', name: 'API Keys', icon: 'KeyIcon' },
    { id: 'custom', name: 'Custom', icon: 'CodeBracketIcon' }
  ];

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'automation', name: 'Automation' },
    { id: 'crm', name: 'CRM' },
    { id: 'analytics', name: 'Analytics' },
    { id: 'payment', name: 'Payment' },
    { id: 'email', name: 'Email' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredIntegrations = selectedCategory === 'all'
    ? integrations
    : integrations.filter(i => i.category === selectedCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'text-green-500';
      case 'disconnected': return 'text-gray-400';
      case 'error': return 'text-red-500';
      case 'active': return 'text-green-500';
      case 'inactive': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-100 text-green-700';
      case 'disconnected': return 'bg-gray-100 text-gray-700';
      case 'error': return 'bg-red-100 text-red-700';
      case 'active': return 'bg-green-100 text-green-700';
      case 'inactive': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <>
      <Header currentPath="/professional-tools/custom-integrations" />
      
      <div className="min-h-screen bg-background pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href="/professional-tools"
                  className="text-accent hover:text-accent/80 transition-colors">
                  <Icon name="ArrowLeftIcon" size={20} />
                </Link>
                <h1 className="font-heading text-3xl font-bold text-primary">
                  Custom Integrations
                </h1>
              </div>
              <p className="font-body text-muted-foreground">
                Connect with third-party services, webhooks, and APIs
              </p>
            </div>
            <button 
              onClick={() => setShowAddIntegration(true)}
              className="px-6 py-2 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md">
              <Icon name="PlusIcon" size={20} className="inline mr-2" />
              Add Integration
            </button>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-3 font-body font-medium border-b-2 transition-all duration-250 ${
                    activeTab === tab.id
                      ? 'border-accent text-accent' :'border-transparent text-muted-foreground hover:text-primary'
                  }`}
                >
                  <Icon name={tab.icon as any} size={20} />
                  <span>{tab.name}</span>
                  {tab.count && (
                    <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          {activeTab === 'integrations' && (
            <>
              {/* Category Filter */}
              <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-250 whitespace-nowrap ${
                      selectedCategory === category.id
                        ? 'bg-accent text-white' :'bg-card text-primary hover:bg-muted'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* Integrations Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredIntegrations.map((integration) => (
                  <div key={integration.id} className="bg-card rounded-lg p-6 shadow-warm-md">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 ${integration.color} rounded-lg flex items-center justify-center`}>
                        <Icon name={integration.icon as any} size={24} className="text-white" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon 
                          name={integration.status === 'connected' ? 'CheckCircleIcon' : integration.status === 'error' ? 'ExclamationCircleIcon' : 'XCircleIcon'} 
                          size={20} 
                          className={getStatusColor(integration.status)} 
                        />
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(integration.status)}`}>
                          {integration.status}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                      {integration.name}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground mb-4">
                      {integration.description}
                    </p>
                    
                    {integration.lastSync && (
                      <p className="text-xs text-muted-foreground mb-4">
                        Last synced: {integration.lastSync}
                      </p>
                    )}
                    
                    <div className="flex gap-2">
                      {integration.status === 'connected' ? (
                        <>
                          <button className="flex-1 px-4 py-2 bg-background text-primary font-body text-sm font-medium rounded-md hover:bg-muted transition-all duration-250">
                            Configure
                          </button>
                          <button className="flex-1 px-4 py-2 bg-red-50 text-red-600 font-body text-sm font-medium rounded-md hover:bg-red-100 transition-all duration-250">
                            Disconnect
                          </button>
                        </>
                      ) : (
                        <button className="w-full px-4 py-2 bg-accent text-white font-body text-sm font-medium rounded-md hover:bg-accent/90 transition-all duration-250">
                          Connect
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'webhooks' && (
            <div className="space-y-4">
              <button className="w-full p-4 bg-accent/10 border-2 border-dashed border-accent rounded-lg text-accent font-body font-medium hover:bg-accent/20 transition-all duration-250">
                <Icon name="PlusIcon" size={20} className="inline mr-2" />
                Create New Webhook
              </button>

              {webhooks.map((webhook) => (
                <div key={webhook.id} className="bg-card rounded-lg p-6 shadow-warm-md">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-heading text-lg font-semibold text-primary">
                          {webhook.name}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(webhook.status)}`}>
                          {webhook.status}
                        </span>
                      </div>
                      <p className="font-mono text-sm text-muted-foreground mb-3 break-all">
                        {webhook.url}
                      </p>
                      {webhook.lastTriggered && (
                        <p className="text-xs text-muted-foreground">
                          Last triggered: {webhook.lastTriggered}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-body font-medium text-primary text-sm mb-2">Events:</h4>
                    <div className="flex flex-wrap gap-2">
                      {webhook.events.map((event) => (
                        <span key={event} className="px-2 py-1 bg-background text-primary text-xs rounded-md font-mono">
                          {event}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-background text-primary font-body text-sm font-medium rounded-md hover:bg-muted transition-all duration-250">
                      <Icon name="PencilIcon" size={16} className="inline mr-1" />
                      Edit
                    </button>
                    <button className="px-4 py-2 bg-background text-primary font-body text-sm font-medium rounded-md hover:bg-muted transition-all duration-250">
                      <Icon name="PlayIcon" size={16} className="inline mr-1" />
                      Test
                    </button>
                    <button className="px-4 py-2 bg-red-50 text-red-600 font-body text-sm font-medium rounded-md hover:bg-red-100 transition-all duration-250">
                      <Icon name="TrashIcon" size={16} className="inline mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'api' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  API Keys
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-6">
                  Generate and manage API keys for programmatic access to your landing pages
                </p>
                
                <div className="space-y-4">
                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-body font-medium text-primary">Production Key</span>
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Active</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 px-3 py-2 bg-card border border-border rounded text-sm font-mono">
                        pk_live_••••••••••••••••••••
                      </code>
                      <button className="p-2 bg-accent/10 text-accent rounded hover:bg-accent hover:text-white transition-all duration-250">
                        <Icon name="ClipboardIcon" size={18} />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Created: Dec 15, 2025 • Last used: 2 hours ago
                    </p>
                  </div>

                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-body font-medium text-primary">Test Key</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Test Mode</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 px-3 py-2 bg-card border border-border rounded text-sm font-mono">
                        pk_test_••••••••••••••••••••
                      </code>
                      <button className="p-2 bg-accent/10 text-accent rounded hover:bg-accent hover:text-white transition-all duration-250">
                        <Icon name="ClipboardIcon" size={18} />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Created: Dec 15, 2025 • Last used: 1 day ago
                    </p>
                  </div>
                </div>

                <button className="w-full mt-6 px-4 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250">
                  <Icon name="PlusIcon" size={20} className="inline mr-2" />
                  Generate New API Key
                </button>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  API Documentation
                </h3>
                <div className="space-y-3">
                  <a href="#" className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-muted transition-all duration-250">
                    <div className="flex items-center gap-3">
                      <Icon name="DocumentTextIcon" size={20} className="text-accent" />
                      <span className="font-body text-primary">Getting Started Guide</span>
                    </div>
                    <Icon name="ArrowRightIcon" size={16} className="text-muted-foreground" />
                  </a>
                  <a href="#" className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-muted transition-all duration-250">
                    <div className="flex items-center gap-3">
                      <Icon name="CodeBracketIcon" size={20} className="text-accent" />
                      <span className="font-body text-primary">API Reference</span>
                    </div>
                    <Icon name="ArrowRightIcon" size={16} className="text-muted-foreground" />
                  </a>
                  <a href="#" className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-muted transition-all duration-250">
                    <div className="flex items-center gap-3">
                      <Icon name="BookOpenIcon" size={20} className="text-accent" />
                      <span className="font-body text-primary">Code Examples</span>
                    </div>
                    <Icon name="ArrowRightIcon" size={16} className="text-muted-foreground" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'custom' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-card rounded-lg p-8 shadow-warm-md">
                <h3 className="font-heading text-2xl font-semibold text-primary mb-4">
                  Custom Integration Builder
                </h3>
                <p className="font-body text-muted-foreground mb-8">
                  Build custom integrations with any third-party service using REST APIs, GraphQL, or custom endpoints
                </p>

                <div className="space-y-6">
                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Integration Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                      placeholder="My Custom Integration"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      API Endpoint
                    </label>
                    <input
                      type="url"
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                      placeholder="https://api.example.com/v1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-body font-medium text-primary mb-2">
                        Request Method
                      </label>
                      <select className="w-full px-4 py-3 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body">
                        <option>GET</option>
                        <option>POST</option>
                        <option>PUT</option>
                        <option>DELETE</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-body font-medium text-primary mb-2">
                        Authentication
                      </label>
                      <select className="w-full px-4 py-3 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body">
                        <option>API Key</option>
                        <option>Bearer Token</option>
                        <option>OAuth 2.0</option>
                        <option>Basic Auth</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Request Headers (JSON)
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-mono text-sm resize-none"
                      placeholder='{"Content-Type": "application/json", "Authorization": "Bearer YOUR_TOKEN"}'
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Request Body (JSON)
                    </label>
                    <textarea
                      rows={6}
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-mono text-sm resize-none"
                      placeholder='{"field1": "value1", "field2": "value2"}'
                    />
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 px-6 py-3 bg-background text-primary font-body font-medium rounded-md hover:bg-muted transition-all duration-250">
                      <Icon name="PlayIcon" size={20} className="inline mr-2" />
                      Test Integration
                    </button>
                    <button className="flex-1 px-6 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250">
                      <Icon name="CheckIcon" size={20} className="inline mr-2" />
                      Save Integration
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CustomIntegrationsPage;