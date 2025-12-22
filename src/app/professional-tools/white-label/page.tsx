'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

interface BrandSettings {
  companyName: string;
  primaryColor: string;
  secondaryColor: string;
  logoUrl: string;
  faviconUrl: string;
  footerText: string;
  removePoweredBy: boolean;
  customDomain: string;
}

const WhiteLabelPage = () => {
  const [activeTab, setActiveTab] = useState<'branding' | 'colors' | 'assets' | 'domain'>('branding');
  const [settings, setSettings] = useState<BrandSettings>({
    companyName: 'Your Company',
    primaryColor: '#3B82F6',
    secondaryColor: '#10B981',
    logoUrl: '',
    faviconUrl: '',
    footerText: '© 2025 Your Company. All rights reserved.',
    removePoweredBy: false,
    customDomain: ''
  });
  const [previewMode, setPreviewMode] = useState(false);

  const tabs = [
    { id: 'branding', name: 'Branding', icon: 'BuildingOfficeIcon' },
    { id: 'colors', name: 'Colors', icon: 'PaintBrushIcon' },
    { id: 'assets', name: 'Assets', icon: 'PhotoIcon' },
    { id: 'domain', name: 'Domain', icon: 'GlobeAltIcon' }
  ];

  const presetColors = [
    { name: 'Blue', primary: '#3B82F6', secondary: '#10B981' },
    { name: 'Purple', primary: '#8B5CF6', secondary: '#EC4899' },
    { name: 'Red', primary: '#EF4444', secondary: '#F59E0B' },
    { name: 'Green', primary: '#10B981', secondary: '#3B82F6' },
    { name: 'Orange', primary: '#F97316', secondary: '#8B5CF6' },
    { name: 'Teal', primary: '#14B8A6', secondary: '#06B6D4' }
  ];

  const handleInputChange = (field: keyof BrandSettings, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveSettings = () => {
    // Save settings logic
    alert('White-label settings saved successfully!');
  };

  const handleExportConfig = () => {
    const config = JSON.stringify(settings, null, 2);
    const blob = new Blob([config], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'white-label-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Header currentPath="/professional-tools/white-label" />
      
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
                  White-Label Options
                </h1>
              </div>
              <p className="font-body text-muted-foreground">
                Customize branding, colors, and assets for your clients
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className="px-4 py-2 bg-card border-2 border-accent text-accent font-body font-medium rounded-md hover:bg-accent hover:text-white transition-all duration-250">
                <Icon name={previewMode ? 'XMarkIcon' : 'EyeIcon'} size={20} className="inline mr-2" />
                {previewMode ? 'Close Preview' : 'Preview'}
              </button>
              <button
                onClick={handleExportConfig}
                className="px-4 py-2 bg-card text-primary font-body font-medium rounded-md hover:bg-muted transition-all duration-250">
                <Icon name="ArrowDownTrayIcon" size={20} className="inline mr-2" />
                Export Config
              </button>
              <button
                onClick={handleSaveSettings}
                className="px-6 py-2 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md">
                <Icon name="CheckIcon" size={20} className="inline mr-2" />
                Save Settings
              </button>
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
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Settings Panel */}
            <div className="space-y-6">
              {activeTab === 'branding' && (
                <div className="bg-card rounded-lg p-6 shadow-warm-md space-y-6">
                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={settings.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                      placeholder="Your Company Name"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Footer Text
                    </label>
                    <textarea
                      value={settings.footerText}
                      onChange={(e) => handleInputChange('footerText', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body resize-none"
                      placeholder="Footer copyright text"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-background rounded-md">
                    <div>
                      <h3 className="font-body font-medium text-primary">Remove "Powered by" Badge</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Hide platform branding from your landing pages
                      </p>
                    </div>
                    <button
                      onClick={() => handleInputChange('removePoweredBy', !settings.removePoweredBy)}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-250 ${
                        settings.removePoweredBy ? 'bg-accent' : 'bg-border'
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-250 ${
                          settings.removePoweredBy ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'colors' && (
                <div className="bg-card rounded-lg p-6 shadow-warm-md space-y-6">
                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Primary Color
                    </label>
                    <div className="flex items-center gap-4">
                      <input
                        type="color"
                        value={settings.primaryColor}
                        onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                        className="w-16 h-16 rounded-md cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settings.primaryColor}
                        onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                        className="flex-1 px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                        placeholder="#3B82F6"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Secondary Color
                    </label>
                    <div className="flex items-center gap-4">
                      <input
                        type="color"
                        value={settings.secondaryColor}
                        onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                        className="w-16 h-16 rounded-md cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settings.secondaryColor}
                        onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                        className="flex-1 px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                        placeholder="#10B981"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-4">
                      Color Presets
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {presetColors.map((preset) => (
                        <button
                          key={preset.name}
                          onClick={() => {
                            handleInputChange('primaryColor', preset.primary);
                            handleInputChange('secondaryColor', preset.secondary);
                          }}
                          className="p-3 bg-background rounded-md hover:shadow-warm-md transition-all duration-250"
                        >
                          <div className="flex gap-2 mb-2">
                            <div
                              className="w-full h-8 rounded"
                              style={{ backgroundColor: preset.primary }}
                            />
                            <div
                              className="w-full h-8 rounded"
                              style={{ backgroundColor: preset.secondary }}
                            />
                          </div>
                          <p className="text-sm font-body text-primary">{preset.name}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'assets' && (
                <div className="bg-card rounded-lg p-6 shadow-warm-md space-y-6">
                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Logo URL
                    </label>
                    <input
                      type="text"
                      value={settings.logoUrl}
                      onChange={(e) => handleInputChange('logoUrl', e.target.value)}
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                      placeholder="https://example.com/logo.png"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      Recommended size: 200x60px (PNG with transparency)
                    </p>
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Favicon URL
                    </label>
                    <input
                      type="text"
                      value={settings.faviconUrl}
                      onChange={(e) => handleInputChange('faviconUrl', e.target.value)}
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                      placeholder="https://example.com/favicon.ico"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      Recommended size: 32x32px or 64x64px (ICO or PNG)
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
                    <div className="flex gap-3">
                      <Icon name="InformationCircleIcon" size={24} className="text-blue-500 flex-shrink-0" />
                      <div>
                        <h4 className="font-body font-medium text-blue-900 mb-1">
                          Asset Upload
                        </h4>
                        <p className="text-sm text-blue-700">
                          For direct file uploads, use the file manager in the workspace dashboard. Enter the public URL of your uploaded assets here.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'domain' && (
                <div className="bg-card rounded-lg p-6 shadow-warm-md space-y-6">
                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Custom Domain
                    </label>
                    <input
                      type="text"
                      value={settings.customDomain}
                      onChange={(e) => handleInputChange('customDomain', e.target.value)}
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                      placeholder="pages.yourcompany.com"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      Enter your custom subdomain (without http:// or https://)
                    </p>
                  </div>

                  <div className="p-4 bg-background rounded-md space-y-3">
                    <h4 className="font-body font-medium text-primary">DNS Configuration</h4>
                    <div className="space-y-2 text-sm font-body">
                      <div className="flex justify-between p-2 bg-card rounded">
                        <span className="text-muted-foreground">Type:</span>
                        <span className="text-primary font-medium">CNAME</span>
                      </div>
                      <div className="flex justify-between p-2 bg-card rounded">
                        <span className="text-muted-foreground">Host:</span>
                        <span className="text-primary font-medium">pages</span>
                      </div>
                      <div className="flex justify-between p-2 bg-card rounded">
                        <span className="text-muted-foreground">Value:</span>
                        <span className="text-primary font-medium">platform.example.com</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full px-4 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250">
                    <Icon name="CheckCircleIcon" size={20} className="inline mr-2" />
                    Verify DNS Configuration
                  </button>
                </div>
              )}
            </div>

            {/* Preview Panel */}
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading text-xl font-semibold text-primary">
                  Live Preview
                </h3>
                <Icon name="EyeIcon" size={24} className="text-accent" />
              </div>

              <div 
                className="border-2 border-border rounded-lg overflow-hidden"
                style={{ 
                  borderColor: settings.primaryColor,
                  minHeight: '500px'
                }}
              >
                {/* Preview Header */}
                <div 
                  className="p-4 text-white"
                  style={{ backgroundColor: settings.primaryColor }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {settings.logoUrl ? (
                        <img 
                          src={settings.logoUrl} 
                          alt="Logo preview"
                          className="h-8 object-contain"
                        />
                      ) : (
                        <div className="w-32 h-8 bg-white/20 rounded flex items-center justify-center text-xs">
                          Logo Here
                        </div>
                      )}
                    </div>
                    <nav className="hidden md:flex gap-6 text-sm">
                      <span>Home</span>
                      <span>Features</span>
                      <span>Pricing</span>
                      <span>Contact</span>
                    </nav>
                  </div>
                </div>

                {/* Preview Content */}
                <div className="p-8 bg-background">
                  <div className="text-center mb-8">
                    <h1 className="font-heading text-3xl font-bold text-primary mb-4">
                      Welcome to {settings.companyName}
                    </h1>
                    <p className="font-body text-muted-foreground mb-6">
                      This is a preview of your white-labeled landing page
                    </p>
                    <button
                      className="px-6 py-3 text-white font-body font-medium rounded-md transition-all duration-250"
                      style={{ backgroundColor: settings.secondaryColor }}
                    >
                      Get Started
                    </button>
                  </div>

                  {/* Preview Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="p-4 bg-card rounded-lg border border-border">
                        <div 
                          className="w-12 h-12 rounded-lg mb-3"
                          style={{ backgroundColor: settings.primaryColor }}
                        />
                        <h3 className="font-body font-medium text-primary mb-2">Feature {i}</h3>
                        <p className="text-sm text-muted-foreground">Sample feature description</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preview Footer */}
                <div className="p-4 bg-card border-t border-border text-center">
                  <p className="text-sm text-muted-foreground">
                    {settings.footerText}
                  </p>
                  {!settings.removePoweredBy && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Powered by Landing Page Builder
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhiteLabelPage;