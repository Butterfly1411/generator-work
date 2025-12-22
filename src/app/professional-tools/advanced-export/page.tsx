'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

import jsPDF from 'jspdf';

interface ExportOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  format: string;
  badge?: string;
}

const AdvancedExportPage = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedProject, setSelectedProject] = useState('project-1');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const projects = [
    { id: 'project-1', name: 'TechStart Landing Page' },
    { id: 'project-2', name: 'Creative Agency Portfolio' },
    { id: 'project-3', name: 'E-commerce Launch' }
  ];

  const exportOptions: ExportOption[] = [
    {
      id: 'html',
      name: 'HTML Package',
      description: 'Export as standalone HTML, CSS, and JavaScript files',
      icon: 'CodeBracketIcon',
      format: 'ZIP'
    },
    {
      id: 'pdf',
      name: 'PDF Document',
      description: 'Generate high-quality PDF with all pages and sections',
      icon: 'DocumentTextIcon',
      format: 'PDF'
    },
    {
      id: 'react',
      name: 'React Component',
      description: 'Export as reusable React/Next.js component',
      icon: 'CubeIcon',
      format: 'JSX',
      badge: 'Pro'
    },
    {
      id: 'production',
      name: 'Production Build',
      description: 'Optimized build ready for deployment',
      icon: 'RocketLaunchIcon',
      format: 'ZIP',
      badge: 'Pro'
    },
    {
      id: 'image',
      name: 'Screenshot',
      description: 'High-resolution PNG screenshot of your page',
      icon: 'PhotoIcon',
      format: 'PNG'
    },
    {
      id: 'json',
      name: 'Configuration JSON',
      description: 'Export page configuration as JSON data',
      icon: 'DocumentDuplicateIcon',
      format: 'JSON'
    }
  ];

  const handleExport = async (format: string) => {
    setIsExporting(true);
    setExportProgress(0);

    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setShowSuccessMessage(true);
          setTimeout(() => setShowSuccessMessage(false), 3000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate actual export based on format
    if (format === 'PDF') {
      await exportAsPDF();
    } else if (format === 'PNG') {
      await exportAsImage();
    }
  };

  const exportAsPDF = async () => {
    // This is a demonstration - in production, you'd capture the actual page content
    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.text('Landing Page Export', 20, 20);
    pdf.text('This is a demo PDF export', 20, 30);
    pdf.text('Your actual content would be rendered here', 20, 40);
    // pdf.save('landing-page.pdf'); // Commented out to prevent actual download in demo
  };

  const exportAsImage = async () => {
    // This is a demonstration - in production, you'd capture the actual page
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 1200, 800);
      ctx.fillStyle = '#000000';
      ctx.font = '24px Arial';
      ctx.fillText('Landing Page Screenshot Demo', 50, 100);
    }
    // const link = document.createElement('a');
    // link.download = 'landing-page.png';
    // link.href = canvas.toDataURL();
    // link.click(); // Commented out to prevent actual download in demo
  };

  if (!isHydrated) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading export options...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header currentPath="/professional-tools/advanced-export" />
      
      <div className="min-h-screen bg-background pt-16">
        {showSuccessMessage && (
          <div className="fixed top-20 right-6 z-[150] animate-fade-in-up">
            <div className="bg-success text-success-foreground px-6 py-3 rounded-md shadow-warm-lg flex items-center gap-3">
              <Icon name="CheckCircleIcon" size={20} />
              <span className="font-body text-sm font-medium">Export completed successfully!</span>
            </div>
          </div>
        )}

        {isExporting && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[200]">
            <div className="bg-card rounded-lg shadow-warm-xl p-8 max-w-md w-full mx-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="ArrowDownTrayIcon" size={32} className="text-accent" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-primary mb-2">Exporting...</h3>
                <p className="font-body text-sm text-muted-foreground mb-6">
                  Please wait while we prepare your export
                </p>
                <div className="w-full bg-muted rounded-full h-2 mb-2">
                  <div
                    className="bg-accent rounded-full h-2 transition-all duration-300"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
                <p className="font-body text-xs text-muted-foreground">{exportProgress}% complete</p>
              </div>
            </div>
          </div>
        )}

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white">
                    <Icon name="ArrowDownTrayIcon" size={24} />
                  </div>
                  <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary">
                    Advanced Export
                  </h1>
                </div>
                <p className="font-body text-muted-foreground">
                  Export your landing pages in multiple formats
                </p>
              </div>
              <Link
                href="/professional-tools"
                className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-primary font-body font-medium rounded-md hover:bg-muted/80 transition-all duration-250">
                <Icon name="ArrowLeftIcon" size={20} />
                <span>Back</span>
              </Link>
            </div>
          </div>

          {/* Project Selection */}
          <div className="mb-8">
            <label className="block font-body text-sm font-medium text-primary mb-3">
              Select Project to Export
            </label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full md:w-96 px-4 py-3 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          {/* Export Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {exportOptions.map((option, index) => (
              <div
                key={option.id}
                className="bg-card rounded-lg shadow-warm-md hover:shadow-warm-lg transition-all duration-300 overflow-hidden group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-250">
                      <Icon name={option.icon as any} size={24} />
                    </div>
                    {option.badge && (
                      <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                        {option.badge}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                    {option.name}
                  </h3>
                  
                  <p className="font-body text-sm text-muted-foreground mb-4">
                    {option.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-body text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
                      {option.format}
                    </span>
                    <button
                      onClick={() => handleExport(option.format)}
                      disabled={isExporting}
                      className="px-4 py-2 bg-accent text-white font-body text-sm font-medium rounded-md hover:bg-accent/90 transition-colors duration-250 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Export
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Export Settings */}
          <div className="bg-card rounded-lg shadow-warm-md p-6">
            <h3 className="font-heading text-lg font-semibold text-primary mb-6">Export Settings</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-accent bg-card border-border rounded focus:ring-2 focus:ring-accent"
                  />
                  <div>
                    <span className="font-body text-sm font-medium text-primary block">Include Assets</span>
                    <span className="font-body text-xs text-muted-foreground">Export with all images and resources</span>
                  </div>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-accent bg-card border-border rounded focus:ring-2 focus:ring-accent"
                  />
                  <div>
                    <span className="font-body text-sm font-medium text-primary block">Minify Code</span>
                    <span className="font-body text-xs text-muted-foreground">Optimize for production</span>
                  </div>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-accent bg-card border-border rounded focus:ring-2 focus:ring-accent"
                  />
                  <div>
                    <span className="font-body text-sm font-medium text-primary block">Include Comments</span>
                    <span className="font-body text-xs text-muted-foreground">Add code documentation</span>
                  </div>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-accent bg-card border-border rounded focus:ring-2 focus:ring-accent"
                  />
                  <div>
                    <span className="font-body text-sm font-medium text-primary block">Responsive Export</span>
                    <span className="font-body text-xs text-muted-foreground">Include mobile optimizations</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Export History */}
          <div className="mt-8 bg-card rounded-lg shadow-warm-md p-6">
            <h3 className="font-heading text-lg font-semibold text-primary mb-6">Recent Exports</h3>
            
            <div className="space-y-3">
              {[
                { name: 'TechStart Landing Page', format: 'HTML', date: '2025-12-22, 10:30 AM', size: '2.4 MB' },
                { name: 'Creative Agency Portfolio', format: 'PDF', date: '2025-12-21, 3:15 PM', size: '1.8 MB' },
                { name: 'E-commerce Launch', format: 'React', date: '2025-12-20, 9:45 AM', size: '3.1 MB' }
              ].map((export_, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-250"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                      <Icon name="DocumentArrowDownIcon" size={20} className="text-orange-500" />
                    </div>
                    <div>
                      <p className="font-body text-sm font-medium text-primary">{export_.name}</p>
                      <p className="font-body text-xs text-muted-foreground">{export_.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-body text-xs font-medium text-primary">{export_.format}</p>
                      <p className="font-body text-xs text-muted-foreground">{export_.size}</p>
                    </div>
                    <button className="p-2 text-accent hover:bg-accent/10 rounded-md transition-colors duration-250">
                      <Icon name="ArrowDownTrayIcon" size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdvancedExportPage;