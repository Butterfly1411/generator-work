'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

interface Version {
  id: string;
  version: string;
  name: string;
  description: string;
  author: string;
  timestamp: string;
  changes: number;
  status: 'current' | 'archived' | 'draft';
  tags: string[];
}

const VersionControlPage = () => {
  const [activeView, setActiveView] = useState<'timeline' | 'compare' | 'restore'>('timeline');
  const [selectedVersions, setSelectedVersions] = useState<string[]>([]);

  const versions: Version[] = [
    {
      id: '1',
      version: 'v2.3.1',
      name: 'Homepage Redesign',
      description: 'Updated hero section with new CTA and improved mobile responsiveness',
      author: 'Sarah Smith',
      timestamp: '2025-12-22 10:30 AM',
      changes: 15,
      status: 'current',
      tags: ['production', 'design']
    },
    {
      id: '2',
      version: 'v2.3.0',
      name: 'Contact Form Update',
      description: 'Added validation and improved error messages in contact form',
      author: 'Mike Johnson',
      timestamp: '2025-12-21 3:45 PM',
      changes: 8,
      status: 'archived',
      tags: ['feature', 'forms']
    },
    {
      id: '3',
      version: 'v2.2.5',
      name: 'Performance Optimization',
      description: 'Optimized image loading and reduced bundle size by 25%',
      author: 'John Doe',
      timestamp: '2025-12-20 11:20 AM',
      changes: 12,
      status: 'archived',
      tags: ['performance', 'optimization']
    },
    {
      id: '4',
      version: 'v2.2.4',
      name: 'Analytics Integration',
      description: 'Integrated Google Analytics 4 and custom event tracking',
      author: 'Sarah Smith',
      timestamp: '2025-12-19 2:15 PM',
      changes: 6,
      status: 'archived',
      tags: ['analytics', 'tracking']
    },
    {
      id: '5',
      version: 'v2.2.3',
      name: 'SEO Improvements',
      description: 'Updated meta tags, added structured data, improved page titles',
      author: 'Mike Johnson',
      timestamp: '2025-12-18 9:00 AM',
      changes: 10,
      status: 'archived',
      tags: ['seo', 'optimization']
    }
  ];

  const tabs = [
    { id: 'timeline', name: 'Version Timeline', icon: 'ClockIcon' },
    { id: 'compare', name: 'Compare Versions', icon: 'ArrowsRightLeftIcon' },
    { id: 'restore', name: 'Restore Points', icon: 'ArrowPathIcon' }
  ];

  const handleVersionSelect = (versionId: string) => {
    setSelectedVersions(prev => {
      if (prev.includes(versionId)) {
        return prev.filter(id => id !== versionId);
      }
      if (prev.length < 2) {
        return [...prev, versionId];
      }
      return [prev[1], versionId];
    });
  };

  const handleRestoreVersion = (versionId: string) => {
    const version = versions.find(v => v.id === versionId);
    if (version) {
      if (confirm(`Are you sure you want to restore to ${version.version} - ${version.name}?`)) {
        alert(`Restoring to ${version.version}...`);
      }
    }
  };

  const handleCreateSnapshot = () => {
    const name = prompt('Enter snapshot name:');
    if (name) {
      alert(`Creating snapshot: ${name}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'current': return 'bg-green-100 text-green-700';
      case 'archived': return 'bg-gray-100 text-gray-700';
      case 'draft': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <>
      <Header currentPath="/professional-tools/version-control" />
      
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
                  Version Control
                </h1>
              </div>
              <p className="font-body text-muted-foreground">
                Track changes, compare versions, and restore previous states
              </p>
            </div>
            <button 
              onClick={handleCreateSnapshot}
              className="px-6 py-2 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md">
              <Icon name="CameraIcon" size={20} className="inline mr-2" />
              Create Snapshot
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Total Versions</span>
                <Icon name="DocumentTextIcon" size={20} className="text-blue-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">{versions.length}</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Current Version</span>
                <Icon name="CheckCircleIcon" size={20} className="text-green-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">v2.3.1</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Total Changes</span>
                <Icon name="PencilIcon" size={20} className="text-orange-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">51</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Last Update</span>
                <Icon name="ClockIcon" size={20} className="text-purple-500" />
              </div>
              <p className="text-lg font-body font-semibold text-primary">2 hours ago</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveView(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-3 font-body font-medium border-b-2 transition-all duration-250 ${
                    activeView === tab.id
                      ? 'border-accent text-accent' :'border-transparent text-muted-foreground hover:text-primary'
                  }`}
                >
                  <Icon name={tab.icon as any} size={20} />
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          {activeView === 'timeline' && (
            <div className="space-y-4">
              {versions.map((version, index) => (
                <div key={version.id} className="bg-card rounded-lg p-6 shadow-warm-md">
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        version.status === 'current' ? 'bg-green-500' : 'bg-gray-300'
                      }`}>
                        <Icon name="DocumentTextIcon" size={24} className="text-white" />
                      </div>
                      {index !== versions.length - 1 && (
                        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-0.5 h-16 bg-border" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-heading text-xl font-semibold text-primary">
                              {version.version}
                            </h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(version.status)}`}>
                              {version.status}
                            </span>
                          </div>
                          <h4 className="font-body font-medium text-primary mb-2">
                            {version.name}
                          </h4>
                          <p className="font-body text-sm text-muted-foreground mb-3">
                            {version.description}
                          </p>
                        </div>
                        {version.status !== 'current' && (
                          <button
                            onClick={() => handleRestoreVersion(version.id)}
                            className="px-4 py-2 bg-accent/10 text-accent font-body text-sm font-medium rounded-md hover:bg-accent hover:text-white transition-all duration-250"
                          >
                            <Icon name="ArrowPathIcon" size={16} className="inline mr-1" />
                            Restore
                          </button>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-6 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Icon name="UserIcon" size={16} />
                          {version.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Icon name="ClockIcon" size={16} />
                          {version.timestamp}
                        </span>
                        <span className="flex items-center gap-1">
                          <Icon name="PencilIcon" size={16} />
                          {version.changes} changes
                        </span>
                      </div>

                      <div className="flex gap-2">
                        {version.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-background text-primary text-xs rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeView === 'compare' && (
            <div className="space-y-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Select Two Versions to Compare
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {versions.slice(0, 5).map((version) => (
                    <button
                      key={version.id}
                      onClick={() => handleVersionSelect(version.id)}
                      className={`p-4 text-left rounded-lg border-2 transition-all duration-250 ${
                        selectedVersions.includes(version.id)
                          ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-body font-semibold text-primary">
                          {version.version}
                        </span>
                        {selectedVersions.includes(version.id) && (
                          <Icon name="CheckCircleIcon" size={20} className="text-accent" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{version.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{version.timestamp}</p>
                    </button>
                  ))}
                </div>
              </div>

              {selectedVersions.length === 2 && (
                <div className="bg-card rounded-lg p-6 shadow-warm-md">
                  <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                    Comparison Results
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedVersions.map((versionId) => {
                      const version = versions.find(v => v.id === versionId);
                      return (
                        <div key={versionId} className="p-4 bg-background rounded-lg">
                          <h4 className="font-body font-semibold text-primary mb-2">
                            {version?.version} - {version?.name}
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Changes:</span>
                              <span className="text-primary font-medium">{version?.changes}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Author:</span>
                              <span className="text-primary font-medium">{version?.author}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Date:</span>
                              <span className="text-primary font-medium">{version?.timestamp}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
                    <h4 className="font-body font-medium text-blue-900 mb-2">
                      Key Differences
                    </h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Hero section styling updated</li>
                      <li>• Contact form validation improved</li>
                      <li>• Mobile responsiveness enhanced</li>
                      <li>• Performance optimizations applied</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeView === 'restore' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Quick Restore
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-6">
                  Instantly restore to any previous version with one click
                </p>
                <div className="space-y-3">
                  {versions.slice(0, 3).map((version) => (
                    <button
                      key={version.id}
                      onClick={() => handleRestoreVersion(version.id)}
                      disabled={version.status === 'current'}
                      className="w-full p-4 text-left bg-background rounded-lg hover:bg-muted transition-all duration-250 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-body font-medium text-primary">{version.version}</p>
                          <p className="text-sm text-muted-foreground">{version.name}</p>
                        </div>
                        <Icon name="ArrowPathIcon" size={20} className="text-accent" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Backup & Export
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-6">
                  Download version history and create local backups
                </p>
                <div className="space-y-3">
                  <button className="w-full px-4 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250">
                    <Icon name="ArrowDownTrayIcon" size={20} className="inline mr-2" />
                    Export All Versions
                  </button>
                  <button className="w-full px-4 py-3 bg-background text-primary font-body font-medium rounded-md hover:bg-muted transition-all duration-250">
                    <Icon name="CloudArrowDownIcon" size={20} className="inline mr-2" />
                    Download Current State
                  </button>
                  <button className="w-full px-4 py-3 bg-background text-primary font-body font-medium rounded-md hover:bg-muted transition-all duration-250">
                    <Icon name="DocumentArrowUpIcon" size={20} className="inline mr-2" />
                    Import Version
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default VersionControlPage;