'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

interface FormTemplate {
  id: string;
  name: string;
  description: string;
  fields: number;
  conversions: number;
  icon: string;
  color: string;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted';
  timestamp: string;
  score: number;
}

const LeadCapturePage = () => {
  const [activeTab, setActiveTab] = useState<'forms' | 'popups' | 'leads' | 'crm'>('forms');
  const [selectedForm, setSelectedForm] = useState<string | null>(null);

  const formTemplates: FormTemplate[] = [
    {
      id: '1',
      name: 'Contact Form',
      description: 'Simple contact form with name, email, and message',
      fields: 3,
      conversions: 245,
      icon: 'EnvelopeIcon',
      color: 'bg-blue-500'
    },
    {
      id: '2',
      name: 'Newsletter Signup',
      description: 'Email capture form for newsletter subscriptions',
      fields: 2,
      conversions: 1834,
      icon: 'NewspaperIcon',
      color: 'bg-green-500'
    },
    {
      id: '3',
      name: 'Demo Request',
      description: 'Detailed form for product demo requests',
      fields: 6,
      conversions: 89,
      icon: 'VideoCameraIcon',
      color: 'bg-purple-500'
    },
    {
      id: '4',
      name: 'Download Ebook',
      description: 'Lead magnet form for ebook downloads',
      fields: 4,
      conversions: 567,
      icon: 'BookOpenIcon',
      color: 'bg-orange-500'
    }
  ];

  const leads: Lead[] = [
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@example.com',
      source: 'Contact Form',
      status: 'new',
      timestamp: '2025-12-22 10:30 AM',
      score: 85
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
      source: 'Newsletter Signup',
      status: 'contacted',
      timestamp: '2025-12-22 09:15 AM',
      score: 72
    },
    {
      id: '3',
      name: 'Mike Davis',
      email: 'mike.davis@example.com',
      source: 'Demo Request',
      status: 'qualified',
      timestamp: '2025-12-21 4:20 PM',
      score: 95
    },
    {
      id: '4',
      name: 'Emily Brown',
      email: 'emily.brown@example.com',
      source: 'Download Ebook',
      status: 'converted',
      timestamp: '2025-12-21 2:10 PM',
      score: 88
    }
  ];

  const tabs = [
    { id: 'forms', name: 'Form Builder', icon: 'DocumentTextIcon' },
    { id: 'popups', name: 'Popup Builder', icon: 'WindowIcon' },
    { id: 'leads', name: 'Lead Management', icon: 'UserGroupIcon', count: leads.length },
    { id: 'crm', name: 'CRM Integration', icon: 'ServerIcon' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-700';
      case 'contacted': return 'bg-yellow-100 text-yellow-700';
      case 'qualified': return 'bg-purple-100 text-purple-700';
      case 'converted': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <>
      <Header currentPath="/professional-tools/lead-capture" />
      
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
                  Lead Capture Tools
                </h1>
              </div>
              <p className="font-body text-muted-foreground">
                Create forms, popups, and manage leads with CRM integration
              </p>
            </div>
            <button className="px-6 py-2 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md">
              <Icon name="PlusIcon" size={20} className="inline mr-2" />
              Create New Form
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Total Forms</span>
                <Icon name="DocumentTextIcon" size={20} className="text-blue-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">{formTemplates.length}</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Total Leads</span>
                <Icon name="UserGroupIcon" size={20} className="text-green-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">{leads.length}</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Conversion Rate</span>
                <Icon name="ChartBarIcon" size={20} className="text-purple-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">12.5%</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">New Today</span>
                <Icon name="SparklesIcon" size={20} className="text-orange-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">8</p>
            </div>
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
          {activeTab === 'forms' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {formTemplates.map((template) => (
                <div 
                  key={template.id} 
                  className="bg-card rounded-lg p-6 shadow-warm-md hover:shadow-warm-lg transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedForm(template.id)}
                >
                  <div className={`w-12 h-12 ${template.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon name={template.icon as any} size={24} className="text-white" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                    {template.name}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mb-4">
                    {template.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{template.fields} fields</span>
                    <span className="text-accent font-medium">{template.conversions} conversions</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'popups' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-card rounded-lg p-8 shadow-warm-md">
                <h3 className="font-heading text-2xl font-semibold text-primary mb-6">
                  Popup Builder
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="p-6 bg-background rounded-lg border-2 border-border hover:border-accent transition-all duration-250 cursor-pointer">
                    <Icon name="ArrowRightCircleIcon" size={32} className="text-accent mb-4" />
                    <h4 className="font-body font-semibold text-primary mb-2">Exit Intent Popup</h4>
                    <p className="text-sm text-muted-foreground">
                      Capture leads before they leave your page
                    </p>
                  </div>
                  <div className="p-6 bg-background rounded-lg border-2 border-border hover:border-accent transition-all duration-250 cursor-pointer">
                    <Icon name="ClockIcon" size={32} className="text-accent mb-4" />
                    <h4 className="font-body font-semibold text-primary mb-2">Timed Popup</h4>
                    <p className="text-sm text-muted-foreground">
                      Show popup after specific time on page
                    </p>
                  </div>
                  <div className="p-6 bg-background rounded-lg border-2 border-border hover:border-accent transition-all duration-250 cursor-pointer">
                    <Icon name="ArrowDownCircleIcon" size={32} className="text-accent mb-4" />
                    <h4 className="font-body font-semibold text-primary mb-2">Scroll Popup</h4>
                    <p className="text-sm text-muted-foreground">
                      Trigger popup based on scroll depth
                    </p>
                  </div>
                  <div className="p-6 bg-background rounded-lg border-2 border-border hover:border-accent transition-all duration-250 cursor-pointer">
                    <Icon name="CursorArrowRaysIcon" size={32} className="text-accent mb-4" />
                    <h4 className="font-body font-semibold text-primary mb-2">Click Popup</h4>
                    <p className="text-sm text-muted-foreground">
                      Open popup on button or element click
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-blue-50 border border-blue-200 rounded-md">
                  <div className="flex gap-3">
                    <Icon name="InformationCircleIcon" size={24} className="text-blue-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-body font-medium text-blue-900 mb-1">
                        Popup Best Practices
                      </h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Keep forms short (3-5 fields maximum)</li>
                        <li>• Use clear, compelling headlines</li>
                        <li>• Offer value (discount, ebook, guide)</li>
                        <li>• Make it easy to close</li>
                        <li>• Test different timings and triggers</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="space-y-4">
              {leads.map((lead) => (
                <div key={lead.id} className="bg-card rounded-lg p-6 shadow-warm-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                        <span className="font-heading text-lg font-bold text-accent">
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-body font-semibold text-primary">
                            {lead.name}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                            {lead.status}
                          </span>
                          <div className="flex items-center gap-1">
                            <Icon name="StarIcon" size={16} className={getScoreColor(lead.score)} />
                            <span className={`text-sm font-medium ${getScoreColor(lead.score)}`}>
                              {lead.score}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{lead.email}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Source: {lead.source}</span>
                          <span>•</span>
                          <span>{lead.timestamp}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-primary hover:bg-muted rounded-md transition-all duration-250">
                        <Icon name="EnvelopeIcon" size={18} />
                      </button>
                      <button className="p-2 text-primary hover:bg-muted rounded-md transition-all duration-250">
                        <Icon name="PhoneIcon" size={18} />
                      </button>
                      <button className="p-2 text-primary hover:bg-muted rounded-md transition-all duration-250">
                        <Icon name="EllipsisVerticalIcon" size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'crm' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Available Integrations
                </h3>
                <div className="space-y-3">
                  {[
                    { name: 'HubSpot', icon: 'UserGroupIcon', connected: true },
                    { name: 'Salesforce', icon: 'BuildingOfficeIcon', connected: false },
                    { name: 'Pipedrive', icon: 'ChartBarIcon', connected: false },
                    { name: 'Zoho CRM', icon: 'ServerIcon', connected: true }
                  ].map((crm) => (
                    <div key={crm.name} className="flex items-center justify-between p-4 bg-background rounded-lg">
                      <div className="flex items-center gap-3">
                        <Icon name={crm.icon as any} size={24} className="text-accent" />
                        <span className="font-body font-medium text-primary">{crm.name}</span>
                      </div>
                      {crm.connected ? (
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                          Connected
                        </span>
                      ) : (
                        <button className="px-4 py-2 bg-accent text-white text-sm font-medium rounded-md hover:bg-accent/90 transition-all duration-250">
                          Connect
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Sync Settings
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-body font-medium text-primary">Auto-sync leads</span>
                      <button className="relative w-12 h-6 bg-accent rounded-full">
                        <span className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Automatically sync new leads to CRM in real-time
                    </p>
                  </div>

                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-body font-medium text-primary">Bi-directional sync</span>
                      <button className="relative w-12 h-6 bg-border rounded-full">
                        <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Sync updates from CRM back to lead database
                    </p>
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Sync Frequency
                    </label>
                    <select className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body">
                      <option>Real-time</option>
                      <option>Every 5 minutes</option>
                      <option>Every 15 minutes</option>
                      <option>Every hour</option>
                      <option>Daily</option>
                    </select>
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

export default LeadCapturePage;