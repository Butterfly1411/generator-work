'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import type { FormData } from './LandingPageBuilderInteractive';
import ModernTemplate from './templates/ModernTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import { renderToString } from 'react-dom/server';

interface PreviewAreaProps {
  formData: FormData;
}

const PreviewArea = ({ formData }: PreviewAreaProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [previewScale, setPreviewScale] = useState(0.8);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState('gradient');
  const [showGrid, setShowGrid] = useState(false);
  const [showRulers, setShowRulers] = useState(false);

  // Add new function to open preview in new tab
  const openInNewTab = () => {
    try {
      // Get the current template component
      const templateComponent = getTemplateComponent();
      
      // Render the component to HTML string
      const htmlContent = renderToString(templateComponent);
      
      // Create complete HTML document
      const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${formData.headline || 'Landing Page Preview'}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      overflow-x: hidden;
    }
  </style>
</head>
<body>
  ${htmlContent}
</body>
</html>
      `;
      
      // Open new tab with the HTML content
      const newTab = window.open('', '_blank');
      if (newTab) {
        newTab.document.write(fullHtml);
        newTab.document.close();
      } else {
        alert('Please allow popups to open preview in new tab');
      }
    } catch (error) {
      console.error('Error opening preview in new tab:', error);
      alert('Failed to open preview in new tab');
    }
  };

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Handle fullscreen escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullScreen) {
        setIsFullScreen(false);
      }
    };

    if (isFullScreen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isFullScreen]);

  // Auto-adjust scale when entering/exiting fullscreen
  useEffect(() => {
    if (isFullScreen) {
      setPreviewScale(1.0); // Set to 100% in fullscreen
    } else {
      setPreviewScale(0.8); // Reset to 80% when exiting fullscreen
    }
  }, [isFullScreen]);

  const getDeviceWidth = () => {
    switch (previewDevice) {
      case 'mobile':
        return '375px';
      case 'tablet':
        return '768px';
      case 'desktop':
        return '100%';
    }
  };

  const getTemplateComponent = () => {
    switch (formData.selectedTemplate) {
      case 'modern':
        return <ModernTemplate formData={formData} />;
      case 'creative':
        return <CreativeTemplate formData={formData} />;
      case 'minimal':
        return <MinimalTemplate formData={formData} />;
      default:
        return <ModernTemplate formData={formData} />;
    }
  };

  const getBackgroundStyle = () => {
    switch (backgroundColor) {
      case 'white':
        return 'bg-white';
      case 'gray':
        return 'bg-slate-100';
      case 'dark':
        return 'bg-slate-800';
      case 'gradient':
        return 'bg-gradient-to-br from-slate-50 to-slate-100';
      default:
        return 'bg-gradient-to-br from-slate-50 to-slate-100';
    }
  };

  const resetView = () => {
    setPreviewScale(0.8);
    setPreviewDevice('desktop');
    setBackgroundColor('gradient');
    setShowGrid(false);
    setShowRulers(false);
  };

  if (!isHydrated) {
    return (
      <div className="h-full bg-muted rounded-lg border border-border flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading preview...</p>
        </div>
      </div>
    );
  }

  const previewContent = (
    <div className={`h-full ${isFullScreen ? 'fixed inset-0 z-50' : ''} bg-muted rounded-lg border border-border flex flex-col`}>
      {/* Preview Header */}
      <div className="p-4 bg-card border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Icon name="EyeIcon" size={20} className="text-secondary" />
            <span className="font-body text-sm font-medium text-primary">Live Preview</span>
          </div>
          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <button
              onClick={() => setPreviewScale(Math.max(0.5, previewScale - 0.1))}
              className="p-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="Zoom out"
            >
              <Icon name="MinusIcon" size={16} className="text-secondary" />
            </button>
            <span className="font-mono text-xs text-muted-foreground min-w-[3rem] text-center">
              {Math.round(previewScale * 100)}%
            </span>
            <button
              onClick={() => setPreviewScale(Math.min(1.5, previewScale + 0.1))}
              className="p-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="Zoom in"
            >
              <Icon name="PlusIcon" size={16} className="text-secondary" />
            </button>

            {/* Open in New Tab Button */}
            <button
              onClick={openInNewTab}
              className="p-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="Open in new tab"
              title="Open preview in new tab"
            >
              <Icon name="ArrowTopRightOnSquareIcon" size={16} className="text-secondary" />
            </button>

            {/* Settings Toggle */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-md transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                showSettings ? 'bg-accent text-accent-foreground' : 'hover:bg-muted text-secondary'
              }`}
              aria-label="Preview settings"
            >
              <Icon name="Cog6ToothIcon" size={16} />
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={() => setIsFullScreen(!isFullScreen)}
              className="p-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label={isFullScreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              <Icon name={isFullScreen ? 'ArrowsPointingInIcon' : 'ArrowsPointingOutIcon'} size={16} className="text-secondary" />
            </button>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="mb-3 p-3 bg-muted rounded-md animate-fade-in-down">
            <div className="grid grid-cols-2 gap-4">
              {/* Background Options */}
              <div>
                <label className="font-body text-xs font-medium text-primary mb-2 block">
                  Background
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setBackgroundColor('white')}
                    className={`w-8 h-8 rounded border-2 transition-all ${
                      backgroundColor === 'white' ? 'border-accent' : 'border-border'
                    } bg-white`}
                    aria-label="White background"
                  />
                  <button
                    onClick={() => setBackgroundColor('gray')}
                    className={`w-8 h-8 rounded border-2 transition-all ${
                      backgroundColor === 'gray' ? 'border-accent' : 'border-border'
                    } bg-slate-100`}
                    aria-label="Gray background"
                  />
                  <button
                    onClick={() => setBackgroundColor('dark')}
                    className={`w-8 h-8 rounded border-2 transition-all ${
                      backgroundColor === 'dark' ? 'border-accent' : 'border-border'
                    } bg-slate-800`}
                    aria-label="Dark background"
                  />
                  <button
                    onClick={() => setBackgroundColor('gradient')}
                    className={`w-8 h-8 rounded border-2 transition-all ${
                      backgroundColor === 'gradient' ? 'border-accent' : 'border-border'
                    } bg-gradient-to-br from-slate-50 to-slate-100`}
                    aria-label="Gradient background"
                  />
                </div>
              </div>

              {/* View Options */}
              <div>
                <label className="font-body text-xs font-medium text-primary mb-2 block">
                  View Options
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showGrid}
                      onChange={(e) => setShowGrid(e.target.checked)}
                      className="w-4 h-4 rounded border-border text-accent focus:ring-accent focus:ring-offset-0"
                    />
                    <span className="font-body text-xs text-primary">Show Grid</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showRulers}
                      onChange={(e) => setShowRulers(e.target.checked)}
                      className="w-4 h-4 rounded border-border text-accent focus:ring-accent focus:ring-offset-0"
                    />
                    <span className="font-body text-xs text-primary">Show Rulers</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={resetView}
              className="mt-3 w-full px-3 py-2 bg-card hover:bg-muted border border-border rounded-md font-body text-xs text-primary transition-colors duration-250 ease-smooth"
            >
              Reset View
            </button>
          </div>
        )}
        
        {/* Device Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewDevice('desktop')}
            className={`p-2 rounded-md transition-all duration-250 ease-smooth ${
              previewDevice === 'desktop' ? 'bg-accent text-accent-foreground' : 'hover:bg-muted text-secondary'
            }`}
            aria-label="Desktop view"
          >
            <Icon name="ComputerDesktopIcon" size={18} />
          </button>
          <button
            onClick={() => setPreviewDevice('tablet')}
            className={`p-2 rounded-md transition-all duration-250 ease-smooth ${
              previewDevice === 'tablet' ? 'bg-accent text-accent-foreground' : 'hover:bg-muted text-secondary'
            }`}
            aria-label="Tablet view"
          >
            <Icon name="DeviceTabletIcon" size={18} />
          </button>
          <button
            onClick={() => setPreviewDevice('mobile')}
            className={`p-2 rounded-md transition-all duration-250 ease-smooth ${
              previewDevice === 'mobile' ? 'bg-accent text-accent-foreground' : 'hover:bg-muted text-secondary'
            }`}
            aria-label="Mobile view"
          >
            <Icon name="DevicePhoneMobileIcon" size={18} />
          </button>
          <span className="ml-2 font-body text-xs text-muted-foreground capitalize">
            {previewDevice} View
          </span>
        </div>
      </div>

      {/* Preview Content */}
      <div className={`flex-1 overflow-y-auto overflow-x-hidden ${isFullScreen ? 'p-2' : 'p-6'} ${getBackgroundStyle()} relative`}>
        {/* Grid Overlay */}
        {showGrid && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
        )}

        {/* Rulers */}
        {showRulers && (
          <>
            {/* Horizontal Ruler */}
            <div className="absolute top-0 left-0 right-0 h-6 bg-card border-b border-border flex items-center px-6">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="flex-1 border-l border-border h-2 relative">
                  {i % 5 === 0 && (
                    <span className="absolute -top-5 left-0 text-[10px] text-muted-foreground">
                      {i * 100}
                    </span>
                  )}
                </div>
              ))}
            </div>
            {/* Vertical Ruler */}
            <div className="absolute top-6 left-0 bottom-0 w-6 bg-card border-r border-border flex flex-col items-center py-6">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="flex-1 border-t border-border w-2 relative">
                  {i % 5 === 0 && (
                    <span className="absolute -left-5 top-0 text-[10px] text-muted-foreground rotate-[-90deg] origin-top-left">
                      {i * 100}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        <div
          className={`mx-auto transition-all duration-250 ease-smooth ${showRulers ? 'ml-6 mt-6' : ''} ${isFullScreen ? 'w-full min-h-full' : ''}`}
          style={{
            transform: isFullScreen ? 'none' : `scale(${previewScale})`,
            transformOrigin: 'top center',
            width: isFullScreen ? '100%' : getDeviceWidth(),
            maxWidth: isFullScreen ? 'none' : (previewDevice === 'desktop' ? '1400px' : getDeviceWidth()),
          }}
        >
          <div className={`bg-white ${isFullScreen ? 'shadow-none min-h-full' : 'shadow-warm-lg rounded-lg'} overflow-y-auto overflow-x-hidden`}>
            {getTemplateComponent()}
          </div>
        </div>
      </div>

      {/* Fullscreen Exit Hint */}
      {isFullScreen && (
        <div className="absolute bottom-4 right-4 bg-card border border-border rounded-md px-3 py-2 shadow-warm-md animate-fade-in-down">
          <p className="font-body text-xs text-muted-foreground">
            Press <kbd className="px-2 py-1 bg-muted rounded text-primary font-mono">ESC</kbd> to exit fullscreen
          </p>
        </div>
      )}
    </div>
  );

  return previewContent;
};

export default PreviewArea;