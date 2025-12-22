'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const CollaborationPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);
  const [collaborators, setCollaborators] = useState<string[]>([]);
  const [emailInput, setEmailInput] = useState('');

  const generateShareLink = () => {
    const randomId = Math.random().toString(36).substring(7);
    const link = `${window.location.origin}/shared/${randomId}`;
    setShareLink(link);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const addCollaborator = () => {
    if (emailInput && emailInput.includes('@')) {
      setCollaborators([...collaborators, emailInput]);
      setEmailInput('');
    }
  };

  const removeCollaborator = (email: string) => {
    setCollaborators(collaborators.filter(c => c !== email));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
      >
        <Icon name="UserGroupIcon" size={20} />
        <span className="font-medium">Collaborate</span>
        {collaborators.length > 0 && (
          <span className="bg-white text-indigo-600 text-xs font-bold px-2 py-0.5 rounded-full">
            {collaborators.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-fade-in-down">
          <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-lg text-heading flex items-center gap-2">
                <Icon name="UserGroupIcon" size={20} className="text-indigo-600" />
                Collaboration
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <Icon name="XMarkIcon" size={20} />
              </button>
            </div>
            <p className="text-sm text-body-foreground">
              Share your project and collaborate with team members
            </p>
          </div>

          <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
            {/* Share Link Section */}
            <div>
              <label className="block text-sm font-semibold text-heading mb-2">
                Share Link
              </label>
              {!shareLink ? (
                <button
                  onClick={generateShareLink}
                  className="w-full px-4 py-2 border-2 border-dashed border-indigo-300 text-indigo-600 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition-all flex items-center justify-center gap-2"
                >
                  <Icon name="LinkIcon" size={16} />
                  Generate Share Link
                </button>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={shareLink}
                    readOnly
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
                  />
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    {linkCopied ? (
                      <Icon name="CheckIcon" size={16} />
                    ) : (
                      <Icon name="ClipboardDocumentIcon" size={16} />
                    )}
                  </button>
                </div>
              )}
              {linkCopied && (
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1 animate-fade-in-down">
                  <Icon name="CheckCircleIcon" size={16} />
                  Link copied to clipboard!
                </p>
              )}
            </div>

            {/* Invite Collaborators */}
            <div>
              <label className="block text-sm font-semibold text-heading mb-2">
                Invite by Email
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="colleague@example.com"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  onKeyPress={(e) => e.key === 'Enter' && addCollaborator()}
                />
                <button
                  onClick={addCollaborator}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Icon name="PlusIcon" size={16} />
                </button>
              </div>
            </div>

            {/* Collaborators List */}
            {collaborators.length > 0 && (
              <div>
                <label className="block text-sm font-semibold text-heading mb-2">
                  Team Members ({collaborators.length})
                </label>
                <div className="space-y-2">
                  {collaborators.map((email, index) => (
                    <div
                      key={email}
                      className="flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200 animate-slide-in-left"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          {email.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm text-body-foreground">{email}</span>
                      </div>
                      <button
                        onClick={() => removeCollaborator(email)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Icon name="XMarkIcon" size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Permissions Info */}
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex gap-2">
                <Icon name="InformationCircleIcon" size={20} className="text-blue-600 flex-shrink-0" />
                <div className="text-xs text-blue-900">
                  <p className="font-semibold mb-1">Collaboration Tips:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Collaborators can view and edit</li>
                    <li>Changes sync in real-time</li>
                    <li>Version history is maintained</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollaborationPanel;