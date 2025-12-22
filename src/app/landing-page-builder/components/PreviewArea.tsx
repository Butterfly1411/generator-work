'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import type { FormData } from './LandingPageBuilderInteractive';
import ModernTemplate from './templates/ModernTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import MinimalTemplate from './templates/MinimalTemplate';

interface PreviewAreaProps {
  formData: FormData;
}

const PreviewArea = ({ formData }: PreviewAreaProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [previewScale, setPreviewScale] = useState(0.8);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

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

  return (
    <div className="h-full bg-muted rounded-lg border border-border overflow-hidden flex flex-col">
      {/* Preview Header */}
      <div className="p-4 bg-card border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Icon name="EyeIcon" size={20} className="text-secondary" />
            <span className="font-body text-sm font-medium text-primary">Live Preview</span>
          </div>
          <div className="flex items-center gap-2">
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
              onClick={() => setPreviewScale(Math.min(1.2, previewScale + 0.1))}
              className="p-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="Zoom in"
            >
              <Icon name="PlusIcon" size={16} className="text-secondary" />
            </button>
          </div>
        </div>
        
        {/* Device Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewDevice('desktop')}
            className={`p-2 rounded-md transition-all duration-250 ease-smooth ${
              previewDevice === 'desktop'
                ? 'bg-accent text-accent-foreground'
                : 'hover:bg-muted text-secondary'
            }`}
            aria-label="Desktop view"
          >
            <Icon name="ComputerDesktopIcon" size={18} />
          </button>
          <button
            onClick={() => setPreviewDevice('tablet')}
            className={`p-2 rounded-md transition-all duration-250 ease-smooth ${
              previewDevice === 'tablet'
                ? 'bg-accent text-accent-foreground'
                : 'hover:bg-muted text-secondary'
            }`}
            aria-label="Tablet view"
          >
            <Icon name="DeviceTabletIcon" size={18} />
          </button>
          <button
            onClick={() => setPreviewDevice('mobile')}
            className={`p-2 rounded-md transition-all duration-250 ease-smooth ${
              previewDevice === 'mobile'
                ? 'bg-accent text-accent-foreground'
                : 'hover:bg-muted text-secondary'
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
      <div className="flex-1 overflow-auto p-6 bg-gradient-to-br from-slate-50 to-slate-100">
        <div
          className="mx-auto transition-all duration-250 ease-smooth"
          style={{
            transform: `scale(${previewScale})`,
            transformOrigin: 'top center',
            width: getDeviceWidth(),
            maxWidth: previewDevice === 'desktop' ? '1400px' : getDeviceWidth(),
          }}
        >
          <div className="bg-white shadow-warm-lg rounded-lg overflow-hidden">
            {getTemplateComponent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewArea;