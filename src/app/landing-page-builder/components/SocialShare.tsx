'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { motion, AnimatePresence } from 'framer-motion';

interface SocialShareProps {
  projectTitle: string;
  projectUrl?: string;
}

const SocialShare = ({ projectTitle, projectUrl }: SocialShareProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [shareSuccess, setShareSuccess] = useState('');

  const shareUrl = projectUrl || window.location.href;
  const shareText = `Check out my landing page: ${projectTitle}`;

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: 'ShareIcon',
      color: 'bg-sky-500',
      hoverColor: 'hover:bg-sky-600',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'LinkedIn',
      icon: 'BriefcaseIcon',
      color: 'bg-blue-700',
      hoverColor: 'hover:bg-blue-800',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'Facebook',
      icon: 'UserGroupIcon',
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'WhatsApp',
      icon: 'ChatBubbleLeftRightIcon',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
      url: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
    },
    {
      name: 'Telegram',
      icon: 'PaperAirplaneIcon',
      color: 'bg-sky-400',
      hoverColor: 'hover:bg-sky-500',
      url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
    },
    {
      name: 'Email',
      icon: 'EnvelopeIcon',
      color: 'bg-gray-600',
      hoverColor: 'hover:bg-gray-700',
      url: `mailto:?subject=${encodeURIComponent(projectTitle)}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`,
    },
  ];

  const handleShare = (platform: string, url: string) => {
    window.open(url, '_blank', 'width=600,height=400');
    setShareSuccess(platform);
    setTimeout(() => setShareSuccess(''), 2000);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setShareSuccess('Link Copied');
    setTimeout(() => setShareSuccess(''), 2000);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-lg hover:from-pink-700 hover:to-rose-700 transition-all duration-300 shadow-md hover:shadow-lg"
      >
        <Icon name="ShareIcon" size={20} />
        <span className="font-medium">Share</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-full mt-2 right-0 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50"
          >
            <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 border-b border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg text-heading flex items-center gap-2">
                  <Icon name="ShareIcon" size={20} className="text-pink-600" />
                  Share Your Work
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <Icon name="XMarkIcon" size={20} />
                </button>
              </div>
              <p className="text-sm text-body-foreground">
                Share your landing page with the world
              </p>
            </div>

            <div className="p-4">
              {shareSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-green-50 text-green-800 rounded-lg flex items-center gap-2"
                >
                  <Icon name="CheckCircleIcon" size={20} />
                  <span className="text-sm font-medium">
                    Shared via {shareSuccess}!
                  </span>
                </motion.div>
              )}

              <div className="grid grid-cols-3 gap-3 mb-4">
                {socialPlatforms.map((platform, index) => (
                  <motion.button
                    key={platform.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleShare(platform.name, platform.url)}
                    className={`${platform.color} ${platform.hoverColor} text-white p-3 rounded-lg transition-all flex flex-col items-center gap-2`}
                  >
                    <Icon name={platform.icon} size={24} />
                    <span className="text-xs font-medium">{platform.name}</span>
                  </motion.button>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4">
                <label className="block text-sm font-semibold text-heading mb-2">
                  Or copy link
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={shareUrl}
                    readOnly
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
                  />
                  <button
                    onClick={copyLink}
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                  >
                    <Icon name="ClipboardDocumentIcon" size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-4 p-3 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border border-pink-200">
                <div className="flex gap-2">
                  <Icon name="SparklesIcon" size={16} className="text-pink-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-pink-900">
                    <span className="font-semibold">Pro Tip:</span> Share on social media to get feedback from your network and attract more visitors to your landing page.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SocialShare;