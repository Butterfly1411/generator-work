'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { motion } from 'framer-motion';
import type { FormData } from './LandingPageBuilderInteractive';

interface ProgressTrackerProps {
  formData: FormData;
}

interface ProgressItem {
  id: string;
  label: string;
  completed: boolean;
  icon: string;
}

const ProgressTracker = ({ formData }: ProgressTrackerProps) => {
  const [progress, setProgress] = useState<ProgressItem[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    const items: ProgressItem[] = [
      {
        id: 'company',
        label: 'Company Name',
        completed: formData.companyName.length > 0,
        icon: 'BuildingOfficeIcon',
      },
      {
        id: 'title',
        label: 'Main Title',
        completed: formData.title.length > 0,
        icon: 'DocumentTextIcon',
      },
      {
        id: 'subtitle',
        label: 'Subtitle',
        completed: formData.subtitle.length > 0,
        icon: 'ChatBubbleLeftIcon',
      },
      {
        id: 'template',
        label: 'Template Selected',
        completed: formData.selectedTemplate !== '',
        icon: 'SwatchIcon',
      },
      {
        id: 'services',
        label: 'Services Added',
        completed: formData.services.length >= 3,
        icon: 'CubeIcon',
      },
      {
        id: 'features',
        label: 'Features Listed',
        completed: formData.features.length >= 3,
        icon: 'StarIcon',
      },
      {
        id: 'pricing',
        label: 'Pricing Plans',
        completed: formData.pricing.length >= 2,
        icon: 'CurrencyDollarIcon',
      },
      {
        id: 'testimonials',
        label: 'Testimonials',
        completed: formData.testimonials.length >= 2,
        icon: 'ChatBubbleBottomCenterTextIcon',
      },
    ];

    setProgress(items);
    const completedCount = items.filter(item => item.completed).length;
    setOverallProgress(Math.round((completedCount / items.length) * 100));
  }, [formData]);

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg text-heading flex items-center gap-2">
          <Icon name="ChartBarIcon" size={20} className="text-green-600" />
          Your Progress
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-green-600">{overallProgress}%</span>
          <span className="text-sm text-body-foreground">Complete</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${overallProgress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"
          />
        </div>
      </div>

      {/* Progress Items */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {progress.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
              item.completed
                ? 'bg-green-50 border border-green-200' :'bg-gray-50 border border-gray-200'
            }`}
          >
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                item.completed
                  ? 'bg-green-600 text-white' :'bg-gray-300 text-gray-600'
              }`}
            >
              {item.completed ? (
                <Icon name="CheckIcon" size={16} />
              ) : (
                <Icon name={item.icon} size={16} />
              )}
            </div>
            <span
              className={`flex-1 text-sm font-medium ${
                item.completed ? 'text-green-900' : 'text-gray-600'
              }`}
            >
              {item.label}
            </span>
            {item.completed && (
              <Icon name="CheckCircleIcon" size={20} className="text-green-600" />
            )}
          </motion.div>
        ))}
      </div>

      {overallProgress === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 p-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg text-center"
        >
          <Icon name="TrophyIcon" size={24} className="mx-auto mb-2" />
          <p className="font-bold">Congratulations! 🎉</p>
          <p className="text-sm">Your landing page is complete!</p>
        </motion.div>
      )}
    </div>
  );
};

export default ProgressTracker;