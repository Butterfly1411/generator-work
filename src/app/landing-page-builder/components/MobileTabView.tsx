'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import ConfigurationForm from './ConfigurationForm';
import PreviewArea from './PreviewArea';
import type { FormData } from './LandingPageBuilderInteractive';

interface MobileTabViewProps {
  formData: FormData;
  onFormChange: (data: FormData) => void;
  onSaveDraft: () => void;
  onExportHTML: () => void;
  onExportReact: () => void;
}

const MobileTabView = ({
  formData,
  onFormChange,
  onSaveDraft,
  onExportHTML,
  onExportReact,
}: MobileTabViewProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<'config' | 'preview'>('config');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="h-full bg-card rounded-lg border border-border p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-3/4"></div>
          <div className="space-y-4">
            <div className="h-10 bg-muted rounded"></div>
            <div className="h-10 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-card rounded-lg border border-border overflow-hidden">
      {/* Mobile Tab Navigation */}
      <div className="flex border-b border-border bg-card">
        <button
          onClick={() => setActiveTab('config')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 font-body text-sm font-medium border-b-2 transition-colors duration-250 ease-smooth ${
            activeTab === 'config'
              ? 'border-accent text-accent bg-accent/5'
              : 'border-transparent text-muted-foreground'
          }`}
        >
          <Icon name="Cog6ToothIcon" size={18} />
          <span>Configure</span>
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 font-body text-sm font-medium border-b-2 transition-colors duration-250 ease-smooth ${
            activeTab === 'preview'
              ? 'border-accent text-accent bg-accent/5'
              : 'border-transparent text-muted-foreground'
          }`}
        >
          <Icon name="EyeIcon" size={18} />
          <span>Preview</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'config' ? (
          <ConfigurationForm
            formData={formData}
            onFormChange={onFormChange}
            onSaveDraft={onSaveDraft}
            onExportHTML={onExportHTML}
            onExportReact={onExportReact}
          />
        ) : (
          <PreviewArea formData={formData} />
        )}
      </div>
    </div>
  );
};

export default MobileTabView;