'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { motion, AnimatePresence } from 'framer-motion';

interface Tutorial {
  id: string;
  title: string;
  description: string;
  icon: string;
  steps: string[];
}

const TutorialHelper = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);

  const tutorials: Tutorial[] = [
    {
      id: '1',
      title: 'Quick Start Guide',
      description: 'Create your first landing page in 5 minutes',
      icon: 'RocketLaunchIcon',
      steps: [
        'Select a template that matches your business',
        'Fill in your company name and main headline',
        'Customize colors to match your brand',
        'Add your services and features',
        'Preview and export your landing page',
      ],
    },
    {
      id: '2',
      title: 'Customization Tips',
      description: 'Make your landing page stand out',
      icon: 'PaintBrushIcon',
      steps: [
        'Use contrasting colors for better visibility',
        'Keep headlines short and impactful',
        'Add social proof with testimonials',
        'Include clear call-to-action buttons',
        'Optimize for mobile responsiveness',
      ],
    },
    {
      id: '3',
      title: 'Section Management',
      description: 'Control what appears on your page',
      icon: 'Cog6ToothIcon',
      steps: [
        'Navigate to Section Control tab',
        'Toggle sections on/off as needed',
        'Reorder sections by priority',
        'Customize each section content',
        'Preview changes in real-time',
      ],
    },
    {
      id: '4',
      title: 'Export Options',
      description: 'Get your landing page ready for deployment',
      icon: 'ArrowDownTrayIcon',
      steps: [
        'Review your landing page in preview',
        'Click Export HTML for static site',
        'Choose React Components for integration',
        'Download and extract the files',
        'Deploy to your hosting platform',
      ],
    },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
      >
        <Icon name="AcademicCapIcon" size={20} />
        <span className="font-medium">Tutorials</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-full mt-2 right-0 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50"
          >
            {!selectedTutorial ? (
              <>
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg text-heading flex items-center gap-2">
                      <Icon name="AcademicCapIcon" size={20} className="text-blue-600" />
                      Tutorial Library
                    </h3>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <Icon name="XMarkIcon" size={20} />
                    </button>
                  </div>
                  <p className="text-sm text-body-foreground">
                    Learn how to make the most of your landing page builder
                  </p>
                </div>

                <div className="max-h-96 overflow-y-auto p-4 space-y-2">
                  {tutorials.map((tutorial) => (
                    <motion.button
                      key={tutorial.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedTutorial(tutorial)}
                      className="w-full p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Icon name={tutorial.icon} size={24} className="text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-heading mb-1">
                            {tutorial.title}
                          </h4>
                          <p className="text-sm text-body-foreground">
                            {tutorial.description}
                          </p>
                        </div>
                        <Icon name="ChevronRightIcon" size={20} className="text-gray-400" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                  <button
                    onClick={() => setSelectedTutorial(null)}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-3"
                  >
                    <Icon name="ChevronLeftIcon" size={16} />
                    <span className="text-sm font-medium">Back to Tutorials</span>
                  </button>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Icon name={selectedTutorial.icon} size={24} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-heading mb-1">
                        {selectedTutorial.title}
                      </h3>
                      <p className="text-sm text-body-foreground">
                        {selectedTutorial.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="max-h-96 overflow-y-auto p-4">
                  <ol className="space-y-3">
                    {selectedTutorial.steps.map((step, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex gap-3"
                      >
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          {index + 1}
                        </div>
                        <p className="flex-1 pt-1 text-body-foreground">{step}</p>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TutorialHelper;