'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SocialMediaAccount {
  id: string;
  platform: 'telegram' | 'instagram' | 'facebook' | 'twitter' | 'linkedin' | 'youtube' | 'tiktok' | 'whatsapp' | 'pinterest' | 'reddit' | 'discord' | 'snapchat';
  url: string;
  username: string;
  displayName: string;
  description: string;
  followers: string;
  enabled: boolean;
  verified: boolean;
}

const SocialMediaSettingsPage = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterEnabled, setFilterEnabled] = useState<'all' | 'enabled' | 'disabled'>('all');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  const [socialAccounts, setSocialAccounts] = useState<SocialMediaAccount[]>([
    {
      id: '1',
      platform: 'telegram',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '2',
      platform: 'instagram',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '3',
      platform: 'facebook',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '4',
      platform: 'twitter',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '5',
      platform: 'linkedin',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '6',
      platform: 'youtube',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '7',
      platform: 'tiktok',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '8',
      platform: 'whatsapp',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '9',
      platform: 'pinterest',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '10',
      platform: 'reddit',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '11',
      platform: 'discord',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
    {
      id: '12',
      platform: 'snapchat',
      url: '',
      username: '',
      displayName: '',
      description: '',
      followers: '',
      enabled: false,
      verified: false,
    },
  ]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const platformDetails = {
    telegram: { label: 'Telegram', icon: 'ChatBubbleLeftRightIcon', color: '#0088cc', urlPrefix: 'https://t.me/' },
    instagram: { label: 'Instagram', icon: 'CameraIcon', color: '#E4405F', urlPrefix: 'https://instagram.com/' },
    facebook: { label: 'Facebook', icon: 'UserGroupIcon', color: '#1877F2', urlPrefix: 'https://facebook.com/' },
    twitter: { label: 'Twitter/X', icon: 'ChatBubbleOvalLeftEllipsisIcon', color: '#1DA1F2', urlPrefix: 'https://twitter.com/' },
    linkedin: { label: 'LinkedIn', icon: 'BriefcaseIcon', color: '#0A66C2', urlPrefix: 'https://linkedin.com/company/' },
    youtube: { label: 'YouTube', icon: 'VideoCameraIcon', color: '#FF0000', urlPrefix: 'https://youtube.com/' },
    tiktok: { label: 'TikTok', icon: 'MusicalNoteIcon', color: '#000000', urlPrefix: 'https://tiktok.com/@' },
    whatsapp: { label: 'WhatsApp', icon: 'PhoneIcon', color: '#25D366', urlPrefix: 'https://wa.me/' },
    pinterest: { label: 'Pinterest', icon: 'PhotoIcon', color: '#E60023', urlPrefix: 'https://pinterest.com/' },
    reddit: { label: 'Reddit', icon: 'ChatBubbleBottomCenterTextIcon', color: '#FF4500', urlPrefix: 'https://reddit.com/r/' },
    discord: { label: 'Discord', icon: 'ChatBubbleLeftEllipsisIcon', color: '#5865F2', urlPrefix: 'https://discord.gg/' },
    snapchat: { label: 'Snapchat', icon: 'CameraIcon', color: '#FFFC00', urlPrefix: 'https://snapchat.com/add/' },
  };

  const updateAccount = (id: string, field: keyof SocialMediaAccount, value: string | boolean) => {
    setSocialAccounts((prev) =>
      prev.map((account) =>
        account.id === id ? { ...account, [field]: value } : account
      )
    );
  };

  const showMessage = (message: string) => {
    setSuccessMessage(message);
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  const handleSaveAll = () => {
    showMessage('All social media settings saved successfully!');
  };

  const handleEnableAll = () => {
    setSocialAccounts((prev) =>
      prev.map((account) => ({ ...account, enabled: true }))
    );
    showMessage('All social media accounts enabled!');
  };

  const handleDisableAll = () => {
    setSocialAccounts((prev) =>
      prev.map((account) => ({ ...account, enabled: false }))
    );
    showMessage('All social media accounts disabled!');
  };

  const filteredAccounts = socialAccounts.filter((account) => {
    const matchesSearch =
      account.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      platformDetails[account.platform].label.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter =
      filterEnabled === 'all' ||
      (filterEnabled === 'enabled' && account.enabled) ||
      (filterEnabled === 'disabled' && !account.enabled);

    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: socialAccounts.length,
    enabled: socialAccounts.filter((a) => a.enabled).length,
    configured: socialAccounts.filter((a) => a.enabled && a.url && a.username).length,
    verified: socialAccounts.filter((a) => a.verified).length,
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading Social Media Settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {showSuccessMessage && (
        <div className="fixed top-20 right-6 z-[150] animate-slide-in-right">
          <div className="bg-success text-success-foreground px-6 py-3 rounded-md shadow-warm-lg flex items-center gap-3">
            <Icon name="CheckCircleIcon" size={20} />
            <span className="font-body text-sm font-medium">{successMessage}</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-heading mb-2">Social Media Settings</h1>
              <p className="text-base text-muted-foreground">
                Manage all your social media profiles and links with full editing capabilities
              </p>
            </div>
            <button
              onClick={handleSaveAll}
              className="px-6 py-3 rounded-lg bg-accent text-accent-foreground font-body text-sm font-medium hover:bg-accent/90 transition-colors duration-250 ease-smooth flex items-center gap-2 shadow-md"
            >
              <Icon name="CloudArrowUpIcon" size={20} />
              Save All Changes
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border border-border shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Icon name="GlobeAltIcon" size={24} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-caption text-xs text-muted-foreground">Total Platforms</p>
                  <p className="font-heading text-2xl font-bold text-primary">{stats.total}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-border shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Icon name="CheckCircleIcon" size={24} className="text-green-600" />
                </div>
                <div>
                  <p className="font-caption text-xs text-muted-foreground">Enabled</p>
                  <p className="font-heading text-2xl font-bold text-primary">{stats.enabled}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-border shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Icon name="CheckBadgeIcon" size={24} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-caption text-xs text-muted-foreground">Configured</p>
                  <p className="font-heading text-2xl font-bold text-primary">{stats.configured}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-border shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Icon name="ShieldCheckIcon" size={24} className="text-yellow-600" />
                </div>
                <div>
                  <p className="font-caption text-xs text-muted-foreground">Verified</p>
                  <p className="font-heading text-2xl font-bold text-primary">{stats.verified}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-white p-4 rounded-lg border border-border shadow-sm">
            <div className="flex-1 w-full sm:max-w-md">
              <div className="relative">
                <Icon
                  name="MagnifyingGlassIcon"
                  size={20}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search platforms or usernames..."
                  className="w-full pl-10 pr-4 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm"
                />
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilterEnabled('all')}
                className={`px-4 py-2 rounded-md font-body text-sm font-medium transition-colors duration-250 ease-smooth ${
                  filterEnabled === 'all' ?'bg-accent text-accent-foreground' :'bg-white text-primary border border-border hover:bg-gray-50'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterEnabled('enabled')}
                className={`px-4 py-2 rounded-md font-body text-sm font-medium transition-colors duration-250 ease-smooth ${
                  filterEnabled === 'enabled' ?'bg-accent text-accent-foreground' :'bg-white text-primary border border-border hover:bg-gray-50'
                }`}
              >
                Enabled
              </button>
              <button
                onClick={() => setFilterEnabled('disabled')}
                className={`px-4 py-2 rounded-md font-body text-sm font-medium transition-colors duration-250 ease-smooth ${
                  filterEnabled === 'disabled' ?'bg-accent text-accent-foreground' :'bg-white text-primary border border-border hover:bg-gray-50'
                }`}
              >
                Disabled
              </button>
              <button
                onClick={handleEnableAll}
                className="px-4 py-2 rounded-md bg-green-600 text-white font-body text-sm font-medium hover:bg-green-700 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="CheckCircleIcon" size={16} />
                Enable All
              </button>
              <button
                onClick={handleDisableAll}
                className="px-4 py-2 rounded-md bg-red-600 text-white font-body text-sm font-medium hover:bg-red-700 transition-colors duration-250 ease-smooth flex items-center gap-2"
              >
                <Icon name="XCircleIcon" size={16} />
                Disable All
              </button>
            </div>
          </div>
        </div>

        {/* Social Media Accounts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredAccounts.map((account) => {
            const details = platformDetails[account.platform];
            return (
              <div
                key={account.id}
                className={`bg-white rounded-lg border-2 shadow-md transition-all duration-250 ease-smooth ${
                  account.enabled ? 'border-accent/50' : 'border-border'
                }`}
              >
                <div className="p-6 space-y-4">
                  {/* Platform Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className="p-3 rounded-lg"
                        style={{ backgroundColor: `${details.color}15` }}
                      >
                        <Icon
                          name={details.icon as any}
                          size={28}
                          style={{ color: details.color }}
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading text-lg font-semibold text-primary">
                            {details.label}
                          </h3>
                          {account.verified && (
                            <Icon
                              name="CheckBadgeIcon"
                              size={20}
                              className="text-blue-500"
                              title="Verified Account"
                            />
                          )}
                        </div>
                        <p className="font-caption text-xs text-muted-foreground mt-0.5">
                          {details.urlPrefix}
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={account.enabled}
                        onChange={(e) => updateAccount(account.id, 'enabled', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div
                        className="w-11 h-6 bg-muted rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                        style={{
                          backgroundColor: account.enabled ? details.color : undefined,
                        }}
                      ></div>
                    </label>
                  </div>

                  {account.enabled && (
                    <>
                      {/* Username */}
                      <div>
                        <label className="block font-body text-xs font-medium text-muted-foreground mb-2">
                          Username/Handle
                        </label>
                        <div className="flex items-center gap-2">
                          <span
                            className="px-3 py-2 rounded-l-md border border-r-0 border-input bg-muted font-mono text-sm text-muted-foreground"
                            style={{ color: details.color }}
                          >
                            @
                          </span>
                          <input
                            type="text"
                            value={account.username}
                            onChange={(e) => updateAccount(account.id, 'username', e.target.value)}
                            className="flex-1 px-3 py-2 rounded-r-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                            placeholder="yourusername"
                          />
                        </div>
                      </div>

                      {/* Display Name */}
                      <div>
                        <label className="block font-body text-xs font-medium text-muted-foreground mb-2">
                          Display Name
                        </label>
                        <input
                          type="text"
                          value={account.displayName}
                          onChange={(e) => updateAccount(account.id, 'displayName', e.target.value)}
                          className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                          placeholder="Your Business Name"
                        />
                      </div>

                      {/* Profile URL */}
                      <div>
                        <label className="block font-body text-xs font-medium text-muted-foreground mb-2">
                          Full Profile URL
                        </label>
                        <input
                          type="url"
                          value={account.url}
                          onChange={(e) => updateAccount(account.id, 'url', e.target.value)}
                          className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-mono text-xs text-primary"
                          placeholder={`${details.urlPrefix}yourusername`}
                        />
                      </div>

                      {/* Description */}
                      <div>
                        <label className="block font-body text-xs font-medium text-muted-foreground mb-2">
                          Description
                        </label>
                        <textarea
                          value={account.description}
                          onChange={(e) => updateAccount(account.id, 'description', e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary resize-none"
                          placeholder="Brief description of your profile..."
                        />
                      </div>

                      {/* Followers Count */}
                      <div>
                        <label className="block font-body text-xs font-medium text-muted-foreground mb-2">
                          Followers/Subscribers Count
                        </label>
                        <input
                          type="text"
                          value={account.followers}
                          onChange={(e) => updateAccount(account.id, 'followers', e.target.value)}
                          className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 font-body text-sm text-primary"
                          placeholder="e.g., 10K, 5.2M"
                        />
                      </div>

                      {/* Verified Badge Toggle */}
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                        <div className="flex items-center gap-2">
                          <Icon name="CheckBadgeIcon" size={18} className="text-blue-500" />
                          <span className="font-body text-sm text-primary">Verified Account</span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={account.verified}
                            onChange={(e) => updateAccount(account.id, 'verified', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-muted rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                        </label>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-2">
                        {account.url && (
                          <a
                            href={account.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 px-4 py-2 rounded-md bg-secondary text-secondary-foreground font-body text-sm font-medium hover:bg-secondary/90 transition-colors duration-250 ease-smooth flex items-center justify-center gap-2"
                          >
                            <Icon name="ArrowTopRightOnSquareIcon" size={16} />
                            Preview Profile
                          </a>
                        )}
                        <button
                          onClick={() => {
                            updateAccount(account.id, 'username', '');
                            updateAccount(account.id, 'url', '');
                            updateAccount(account.id, 'displayName', '');
                            updateAccount(account.id, 'description', '');
                            updateAccount(account.id, 'followers', '');
                            updateAccount(account.id, 'verified', false);
                            showMessage(`${details.label} account cleared!`);
                          }}
                          className="px-4 py-2 rounded-md bg-red-100 text-red-700 font-body text-sm font-medium hover:bg-red-200 transition-colors duration-250 ease-smooth flex items-center gap-2"
                        >
                          <Icon name="TrashIcon" size={16} />
                          Clear
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredAccounts.length === 0 && (
          <div className="bg-white rounded-lg border border-border p-12 text-center">
            <Icon name="MagnifyingGlassIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="font-heading text-lg font-semibold text-primary mb-2">No platforms found</h3>
            <p className="font-body text-sm text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex gap-4">
            <Icon name="InformationCircleIcon" size={24} className="text-blue-600 flex-shrink-0 mt-1" />
            <div className="space-y-3">
              <h3 className="font-heading text-lg font-semibold text-blue-900">
                Tips for Managing Social Media
              </h3>
              <ul className="font-body text-sm text-blue-800 space-y-2 list-disc list-inside">
                <li>Keep your usernames consistent across all platforms for better brand recognition</li>
                <li>Always use complete URLs including https:// for better SEO and user experience</li>
                <li>Enable only the platforms you actively use and update regularly</li>
                <li>Use the verified badge to highlight official accounts</li>
                <li>Preview your profiles before saving to ensure links work correctly</li>
                <li>Add descriptions to help visitors understand what content they'll find</li>
                <li>Update follower counts periodically to show your growing audience</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaSettingsPage;