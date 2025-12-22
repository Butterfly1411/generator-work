'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

import Header from '@/components/common/Header';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { HexColorPicker } from 'react-colorful';

interface TemplateSection {
  id: string;
  name: string;
  enabled: boolean;
  icon: string;
}

interface ColorScheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

interface TypographySettings {
  headingFont: string;
  bodyFont: string;
  headingSize: string;
  bodySize: string;
  fontWeight: string;
}

interface CustomizationSettings {
  colorScheme: ColorScheme;
  customColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  typography: TypographySettings;
  sections: TemplateSection[];
}

interface SavedPreset {
  id: string;
  name: string;
  settings: CustomizationSettings;
  createdAt: string;
}

interface SortableSectionItemProps {
  section: TemplateSection;
  onToggle: (id: string) => void;
}

const SortableSectionItem = ({ section, onToggle }: SortableSectionItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-card border-2 ${
        section.enabled ? 'border-accent' : 'border-border'
      } rounded-lg p-4 flex items-center gap-4 transition-all duration-250 hover:shadow-warm-md ${
        isDragging ? 'z-50' : ''
      }`}
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing p-2 hover:bg-muted rounded-md transition-colors duration-200"
        aria-label="Drag to reorder"
      >
        <Icon name="Bars3Icon" size={20} className="text-muted-foreground" />
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <Icon name={section.icon as any} size={20} className="text-primary" />
          <span className="font-body font-medium text-primary">{section.name}</span>
        </div>
      </div>

      <button
        onClick={() => onToggle(section.id)}
        className={`px-4 py-2 rounded-md font-body text-sm font-medium transition-all duration-250 ${
          section.enabled
            ? 'bg-accent text-white hover:bg-accent/90' :'bg-muted text-muted-foreground hover:bg-muted/80'
        }`}
      >
        {section.enabled ? 'Enabled' : 'Disabled'}
      </button>
    </div>
  );
};

const TemplateCustomizationContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateId = searchParams?.get('templateId') || 'modern-tech-1';

  const [isHydrated, setIsHydrated] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState<'primary' | 'secondary' | 'accent' | null>(null);
  const [showPresetModal, setShowPresetModal] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [savedPresets, setSavedPresets] = useState<SavedPreset[]>([]);
  const [showBeforeAfter, setShowBeforeAfter] = useState(false);

  const predefinedColorSchemes: ColorScheme[] = [
    { id: 'blue', name: 'Ocean Blue', primary: '#1e40af', secondary: '#3b82f6', accent: '#60a5fa' },
    { id: 'purple', name: 'Royal Purple', primary: '#7c3aed', secondary: '#a855f7', accent: '#c084fc' },
    { id: 'green', name: 'Forest Green', primary: '#059669', secondary: '#10b981', accent: '#34d399' },
    { id: 'orange', name: 'Sunset Orange', primary: '#ea580c', secondary: '#f97316', accent: '#fb923c' },
    { id: 'pink', name: 'Rose Pink', primary: '#db2777', secondary: '#ec4899', accent: '#f472b6' },
    { id: 'teal', name: 'Ocean Teal', primary: '#0d9488', secondary: '#14b8a6', accent: '#2dd4bf' },
  ];

  const fontFamilies = [
    { id: 'outfit', name: 'Outfit', value: 'Outfit, sans-serif' },
    { id: 'inter', name: 'Inter', value: 'Inter, sans-serif' },
    { id: 'poppins', name: 'Poppins', value: 'Poppins, sans-serif' },
    { id: 'roboto', name: 'Roboto', value: 'Roboto, sans-serif' },
    { id: 'playfair', name: 'Playfair Display', value: 'Playfair Display, serif' },
    { id: 'montserrat', name: 'Montserrat', value: 'Montserrat, sans-serif' },
  ];

  const [customization, setCustomization] = useState<CustomizationSettings>({
    colorScheme: predefinedColorSchemes[0],
    customColors: {
      primary: '#1e40af',
      secondary: '#3b82f6',
      accent: '#60a5fa',
    },
    typography: {
      headingFont: 'Outfit, sans-serif',
      bodyFont: 'Source Sans 3, sans-serif',
      headingSize: '2.25rem',
      bodySize: '1rem',
      fontWeight: '600',
    },
    sections: [
      { id: 'hero', name: 'Hero Section', enabled: true, icon: 'SparklesIcon' },
      { id: 'features', name: 'Features', enabled: true, icon: 'StarIcon' },
      { id: 'about', name: 'About Us', enabled: true, icon: 'InformationCircleIcon' },
      { id: 'testimonials', name: 'Testimonials', enabled: true, icon: 'ChatBubbleLeftRightIcon' },
      { id: 'pricing', name: 'Pricing', enabled: true, icon: 'CurrencyDollarIcon' },
      { id: 'cta', name: 'Call to Action', enabled: true, icon: 'MegaphoneIcon' },
      { id: 'footer', name: 'Footer', enabled: true, icon: 'Bars3BottomLeftIcon' },
    ],
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    setIsHydrated(true);
    // Load saved presets from localStorage
    const stored = localStorage.getItem('templatePresets');
    if (stored) {
      setSavedPresets(JSON.parse(stored));
    }
  }, []);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setCustomization((prev) => {
        const oldIndex = prev.sections.findIndex((s) => s.id === active.id);
        const newIndex = prev.sections.findIndex((s) => s.id === over.id);

        return {
          ...prev,
          sections: arrayMove(prev.sections, oldIndex, newIndex),
        };
      });
    }
  };

  const handleColorSchemeChange = (scheme: ColorScheme) => {
    setCustomization((prev) => ({
      ...prev,
      colorScheme: scheme,
      customColors: {
        primary: scheme.primary,
        secondary: scheme.secondary,
        accent: scheme.accent,
      },
    }));
  };

  const handleCustomColorChange = (type: 'primary' | 'secondary' | 'accent', color: string) => {
    setCustomization((prev) => ({
      ...prev,
      customColors: {
        ...prev.customColors,
        [type]: color,
      },
    }));
  };

  const handleTypographyChange = (field: keyof TypographySettings, value: string) => {
    setCustomization((prev) => ({
      ...prev,
      typography: {
        ...prev.typography,
        [field]: value,
      },
    }));
  };

  const handleSectionToggle = (id: string) => {
    setCustomization((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === id ? { ...section, enabled: !section.enabled } : section
      ),
    }));
  };

  const handleSavePreset = () => {
    if (!presetName.trim()) return;

    const newPreset: SavedPreset = {
      id: Date.now().toString(),
      name: presetName,
      settings: customization,
      createdAt: new Date().toISOString(),
    };

    const updated = [...savedPresets, newPreset];
    setSavedPresets(updated);
    localStorage.setItem('templatePresets', JSON.stringify(updated));
    setPresetName('');
    setShowPresetModal(false);
  };

  const handleLoadPreset = (preset: SavedPreset) => {
    setCustomization(preset.settings);
  };

  const handleDeletePreset = (id: string) => {
    const updated = savedPresets.filter((p) => p.id !== id);
    setSavedPresets(updated);
    localStorage.setItem('templatePresets', JSON.stringify(updated));
  };

  const handleContinueToBuilder = () => {
    const encodedSettings = encodeURIComponent(JSON.stringify(customization));
    router.push(`/landing-page-builder?templateId=${templateId}&customization=${encodedSettings}`);
  };

  if (!isHydrated) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading customization hub...</p>
        </div>
      </div>
    );
  }

  const previewStyle = {
    '--preview-primary': customization.customColors.primary,
    '--preview-secondary': customization.customColors.secondary,
    '--preview-accent': customization.customColors.accent,
    '--preview-heading-font': customization.typography.headingFont,
    '--preview-body-font': customization.typography.bodyFont,
    '--preview-heading-size': customization.typography.headingSize,
    '--preview-body-size': customization.typography.bodySize,
    '--preview-font-weight': customization.typography.fontWeight,
  } as React.CSSProperties;

  return (
    <>
      <Header currentPath="/template-customization-hub" />

      <div className="min-h-screen bg-background pt-16">
        <div className="h-[calc(100vh-4rem)] flex">
          {/* Left Sidebar - Customization Controls */}
          <div className="w-full lg:w-1/3 xl:w-1/4 border-r border-border overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 text-sm font-body text-muted-foreground animate-fade-in-up">
                <Link href="/workspace-dashboard" className="hover:text-primary transition-colors duration-250">
                  Workspace
                </Link>
                <Icon name="ChevronRightIcon" size={16} />
                <Link href="/template-gallery" className="hover:text-primary transition-colors duration-250">
                  Templates
                </Link>
                <Icon name="ChevronRightIcon" size={16} />
                <span className="text-primary">Customize</span>
              </nav>

              {/* Header */}
              <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <h1 className="font-heading text-3xl font-bold text-primary mb-2">
                  Customize Template
                </h1>
                <p className="font-body text-sm text-muted-foreground">
                  Personalize colors, fonts, and sections before building your landing page
                </p>
              </div>

              {/* Color Scheme Section */}
              <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-lg font-semibold text-primary flex items-center gap-2">
                    <Icon name="SwatchIcon" size={20} className="text-accent" />
                    <span>Color Scheme</span>
                  </h2>
                </div>

                {/* Predefined Palettes */}
                <div className="space-y-2">
                  <label className="font-body text-sm font-medium text-primary">Predefined Palettes</label>
                  <div className="grid grid-cols-2 gap-3">
                    {predefinedColorSchemes.map((scheme) => (
                      <button
                        key={scheme.id}
                        onClick={() => handleColorSchemeChange(scheme)}
                        className={`p-3 rounded-lg border-2 transition-all duration-250 hover:scale-105 ${
                          customization.colorScheme.id === scheme.id
                            ? 'border-accent shadow-warm-md'
                            : 'border-border hover:border-accent/50'
                        }`}
                      >
                        <div className="flex gap-2 mb-2">
                          <div className="w-6 h-6 rounded" style={{ backgroundColor: scheme.primary }} />
                          <div className="w-6 h-6 rounded" style={{ backgroundColor: scheme.secondary }} />
                          <div className="w-6 h-6 rounded" style={{ backgroundColor: scheme.accent }} />
                        </div>
                        <span className="font-body text-xs text-primary">{scheme.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Colors */}
                <div className="space-y-3">
                  <label className="font-body text-sm font-medium text-primary">Custom Colors</label>

                  {(['primary', 'secondary', 'accent'] as const).map((type) => (
                    <div key={type} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-body text-sm text-muted-foreground capitalize">{type}</span>
                        <button
                          onClick={() => setShowColorPicker(showColorPicker === type ? null : type)}
                          className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-md hover:border-accent transition-colors duration-250"
                        >
                          <div
                            className="w-6 h-6 rounded border border-border"
                            style={{ backgroundColor: customization.customColors[type] }}
                          />
                          <span className="font-mono text-xs text-primary">
                            {customization.customColors[type]}
                          </span>
                        </button>
                      </div>

                      {showColorPicker === type && (
                        <div className="animate-scale-in">
                          <HexColorPicker
                            color={customization.customColors[type]}
                            onChange={(color) => handleCustomColorChange(type, color)}
                            style={{ width: '100%' }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Typography Section */}
              <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <h2 className="font-heading text-lg font-semibold text-primary flex items-center gap-2">
                  <Icon name="DocumentTextIcon" size={20} className="text-accent" />
                  <span>Typography</span>
                </h2>

                {/* Font Family */}
                <div className="space-y-2">
                  <label className="font-body text-sm font-medium text-primary">Heading Font</label>
                  <select
                    value={customization.typography.headingFont}
                    onChange={(e) => handleTypographyChange('headingFont', e.target.value)}
                    className="w-full px-3 py-2 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250"
                  >
                    {fontFamilies.map((font) => (
                      <option key={font.id} value={font.value}>
                        {font.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="font-body text-sm font-medium text-primary">Body Font</label>
                  <select
                    value={customization.typography.bodyFont}
                    onChange={(e) => handleTypographyChange('bodyFont', e.target.value)}
                    className="w-full px-3 py-2 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250"
                  >
                    {fontFamilies.map((font) => (
                      <option key={font.id} value={font.value}>
                        {font.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Font Size */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="font-body text-sm font-medium text-primary">Heading Size</label>
                    <input
                      type="range"
                      min="1.5"
                      max="3.5"
                      step="0.25"
                      value={parseFloat(customization.typography.headingSize)}
                      onChange={(e) => handleTypographyChange('headingSize', `${e.target.value}rem`)}
                      className="w-full"
                    />
                    <span className="font-mono text-xs text-muted-foreground">
                      {customization.typography.headingSize}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label className="font-body text-sm font-medium text-primary">Body Size</label>
                    <input
                      type="range"
                      min="0.75"
                      max="1.5"
                      step="0.0625"
                      value={parseFloat(customization.typography.bodySize)}
                      onChange={(e) => handleTypographyChange('bodySize', `${e.target.value}rem`)}
                      className="w-full"
                    />
                    <span className="font-mono text-xs text-muted-foreground">
                      {customization.typography.bodySize}
                    </span>
                  </div>
                </div>

                {/* Font Weight */}
                <div className="space-y-2">
                  <label className="font-body text-sm font-medium text-primary">Font Weight</label>
                  <select
                    value={customization.typography.fontWeight}
                    onChange={(e) => handleTypographyChange('fontWeight', e.target.value)}
                    className="w-full px-3 py-2 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250"
                  >
                    <option value="300">Light (300)</option>
                    <option value="400">Regular (400)</option>
                    <option value="500">Medium (500)</option>
                    <option value="600">Semibold (600)</option>
                    <option value="700">Bold (700)</option>
                  </select>
                </div>
              </div>

              {/* Section Management */}
              <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                <h2 className="font-heading text-lg font-semibold text-primary flex items-center gap-2">
                  <Icon name="RectangleStackIcon" size={20} className="text-accent" />
                  <span>Page Sections</span>
                </h2>

                <p className="font-body text-sm text-muted-foreground">
                  Drag to reorder, toggle to enable/disable sections
                </p>

                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={customization.sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                    <div className="space-y-3">
                      {customization.sections.map((section) => (
                        <SortableSectionItem
                          key={section.id}
                          section={section}
                          onToggle={handleSectionToggle}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              </div>

              {/* Saved Presets */}
              <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-lg font-semibold text-primary flex items-center gap-2">
                    <Icon name="BookmarkIcon" size={20} className="text-accent" />
                    <span>Saved Presets</span>
                  </h2>
                  <button
                    onClick={() => setShowPresetModal(true)}
                    className="px-3 py-1.5 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors duration-250 font-body text-sm font-medium flex items-center gap-2"
                  >
                    <Icon name="PlusIcon" size={16} />
                    <span>Save</span>
                  </button>
                </div>

                {savedPresets.length === 0 ? (
                  <p className="font-body text-sm text-muted-foreground text-center py-6">
                    No saved presets yet
                  </p>
                ) : (
                  <div className="space-y-2">
                    {savedPresets.map((preset) => (
                      <div
                        key={preset.id}
                        className="p-3 bg-card border border-border rounded-lg hover:border-accent transition-colors duration-250"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-body font-medium text-primary">{preset.name}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleLoadPreset(preset)}
                              className="p-1.5 bg-accent/10 text-accent rounded hover:bg-accent/20 transition-colors duration-200"
                              aria-label="Load preset"
                            >
                              <Icon name="ArrowDownTrayIcon" size={16} />
                            </button>
                            <button
                              onClick={() => handleDeletePreset(preset.id)}
                              className="p-1.5 bg-error/10 text-error rounded hover:bg-error/20 transition-colors duration-200"
                              aria-label="Delete preset"
                            >
                              <Icon name="TrashIcon" size={16} />
                            </button>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: preset.settings.customColors.primary }}
                          />
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: preset.settings.customColors.secondary }}
                          />
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: preset.settings.customColors.accent }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-border animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                <button
                  onClick={handleContinueToBuilder}
                  className="w-full px-6 py-3 bg-accent text-white rounded-md hover:bg-accent/90 transition-all duration-250 hover:scale-105 shadow-warm-md hover:shadow-warm-lg font-body font-medium flex items-center justify-center gap-2"
                >
                  <Icon name="RocketLaunchIcon" size={20} />
                  <span>Continue to Builder</span>
                </button>

                <button
                  onClick={() => setShowBeforeAfter(!showBeforeAfter)}
                  className="w-full px-6 py-3 bg-muted text-primary rounded-md hover:bg-muted/80 transition-colors duration-250 font-body font-medium flex items-center justify-center gap-2"
                >
                  <Icon name="ArrowsRightLeftIcon" size={20} />
                  <span>{showBeforeAfter ? 'Hide' : 'Show'} Before/After</span>
                </button>

                <Link
                  href="/template-gallery"
                  className="w-full px-6 py-3 bg-card border border-border text-primary rounded-md hover:border-accent transition-colors duration-250 font-body font-medium flex items-center justify-center gap-2"
                >
                  <Icon name="ArrowLeftIcon" size={20} />
                  <span>Back to Gallery</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side - Live Preview */}
          <div className="flex-1 overflow-hidden bg-muted">
            <div className="h-full flex flex-col">
              {/* Preview Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-card border-b border-border">
                <div className="flex items-center gap-3">
                  <Icon name="EyeIcon" size={24} className="text-accent" />
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-primary">Live Preview</h3>
                    <p className="font-body text-xs text-muted-foreground">
                      Changes appear in real-time
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    className="p-2 bg-muted rounded-md hover:bg-muted/80 transition-colors duration-200"
                    aria-label="Desktop view"
                  >
                    <Icon name="ComputerDesktopIcon" size={20} className="text-primary" />
                  </button>
                  <button
                    className="p-2 bg-muted rounded-md hover:bg-muted/80 transition-colors duration-200"
                    aria-label="Mobile view"
                  >
                    <Icon name="DevicePhoneMobileIcon" size={20} className="text-primary" />
                  </button>
                </div>
              </div>

              {/* Preview Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-6xl mx-auto">
                  {showBeforeAfter ? (
                    <div className="grid grid-cols-2 gap-6">
                      {/* Before */}
                      <div>
                        <h4 className="font-body text-sm font-medium text-muted-foreground mb-3 text-center">
                          Original Template
                        </h4>
                        <div className="bg-card rounded-lg shadow-warm-md p-8 space-y-6">
                          <div className="space-y-2">
                            <div className="h-8 bg-primary/20 rounded w-3/4" />
                            <div className="h-4 bg-muted rounded w-full" />
                            <div className="h-4 bg-muted rounded w-5/6" />
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="h-24 bg-primary/10 rounded" />
                            <div className="h-24 bg-primary/10 rounded" />
                            <div className="h-24 bg-primary/10 rounded" />
                          </div>
                        </div>
                      </div>

                      {/* After */}
                      <div>
                        <h4 className="font-body text-sm font-medium text-muted-foreground mb-3 text-center">
                          Your Customization
                        </h4>
                        <div
                          className="bg-card rounded-lg shadow-warm-md p-8 space-y-6"
                          style={previewStyle}
                        >
                          <div className="space-y-2">
                            <div
                              className="h-8 rounded w-3/4"
                              style={{
                                backgroundColor: customization.customColors.primary,
                                fontFamily: customization.typography.headingFont,
                                fontSize: customization.typography.headingSize,
                                fontWeight: customization.typography.fontWeight,
                              }}
                            />
                            <div
                              className="h-4 bg-muted rounded w-full"
                              style={{
                                fontFamily: customization.typography.bodyFont,
                                fontSize: customization.typography.bodySize,
                              }}
                            />
                            <div
                              className="h-4 bg-muted rounded w-5/6"
                              style={{
                                fontFamily: customization.typography.bodyFont,
                                fontSize: customization.typography.bodySize,
                              }}
                            />
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div
                              className="h-24 rounded"
                              style={{ backgroundColor: customization.customColors.primary + '20' }}
                            />
                            <div
                              className="h-24 rounded"
                              style={{ backgroundColor: customization.customColors.secondary + '20' }}
                            />
                            <div
                              className="h-24 rounded"
                              style={{ backgroundColor: customization.customColors.accent + '20' }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-card rounded-lg shadow-warm-lg overflow-hidden animate-fade-in">
                      <div
                        className="p-12 space-y-8"
                        style={previewStyle}
                      >
                        {customization.sections
                          .filter((s) => s.enabled)
                          .map((section) => (
                            <div
                              key={section.id}
                              className="border-2 border-dashed rounded-lg p-8 transition-all duration-300"
                              style={{ borderColor: customization.customColors.accent + '40' }}
                            >
                              <div className="flex items-center gap-3 mb-4">
                                <Icon
                                  name={section.icon as any}
                                  size={24}
                                  style={{ color: customization.customColors.accent }}
                                />
                                <h3
                                  className="font-semibold"
                                  style={{
                                    fontFamily: customization.typography.headingFont,
                                    fontSize: customization.typography.headingSize,
                                    fontWeight: customization.typography.fontWeight,
                                    color: customization.customColors.primary,
                                  }}
                                >
                                  {section.name}
                                </h3>
                              </div>

                              <div className="space-y-3">
                                <div
                                  className="h-4 rounded"
                                  style={{
                                    backgroundColor: customization.customColors.secondary + '20',
                                    fontFamily: customization.typography.bodyFont,
                                    fontSize: customization.typography.bodySize,
                                  }}
                                />
                                <div
                                  className="h-4 rounded w-5/6"
                                  style={{
                                    backgroundColor: customization.customColors.secondary + '20',
                                    fontFamily: customization.typography.bodyFont,
                                    fontSize: customization.typography.bodySize,
                                  }}
                                />
                                <div
                                  className="h-4 rounded w-4/6"
                                  style={{
                                    backgroundColor: customization.customColors.secondary + '20',
                                    fontFamily: customization.typography.bodyFont,
                                    fontSize: customization.typography.bodySize,
                                  }}
                                />
                              </div>

                              {section.id === 'cta' && (
                                <button
                                  className="mt-6 px-6 py-3 rounded-lg font-medium text-white transition-transform hover:scale-105"
                                  style={{
                                    backgroundColor: customization.customColors.accent,
                                    fontFamily: customization.typography.bodyFont,
                                  }}
                                >
                                  Get Started
                                </button>
                              )}
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Preset Modal */}
      {showPresetModal && (
        <div className="fixed inset-0 bg-black/80 z-[200] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-card rounded-lg shadow-warm-xl max-w-md w-full p-6 animate-scale-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-xl font-bold text-primary">Save Preset</h3>
              <button
                onClick={() => setShowPresetModal(false)}
                className="p-2 rounded-full hover:bg-muted transition-colors duration-250"
                aria-label="Close modal"
              >
                <Icon name="XMarkIcon" size={24} className="text-primary" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="font-body text-sm font-medium text-primary mb-2 block">
                  Preset Name
                </label>
                <input
                  type="text"
                  value={presetName}
                  onChange={(e) => setPresetName(e.target.value)}
                  placeholder="My Custom Design"
                  className="w-full px-4 py-3 bg-background border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowPresetModal(false)}
                  className="flex-1 px-4 py-2 bg-muted text-primary rounded-md hover:bg-muted/80 transition-colors duration-250 font-body font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSavePreset}
                  disabled={!presetName.trim()}
                  className="flex-1 px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors duration-250 font-body font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const TemplateCustomizationHub = () => {
  return (
    <Suspense
      fallback={
        <div className="h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
            <p className="font-body text-sm text-muted-foreground">Loading customization hub...</p>
          </div>
        </div>
      }
    >
      <TemplateCustomizationContent />
    </Suspense>
  );
};

export default TemplateCustomizationHub;