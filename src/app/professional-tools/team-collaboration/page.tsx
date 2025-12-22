'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'editor' | 'viewer';
  avatar: string;
  status: 'active' | 'pending' | 'inactive';
  lastActive: string;
}

interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'edit' | 'comment' | 'share' | 'create';
}

const TeamCollaborationPage = () => {
  const [activeTab, setActiveTab] = useState<'members' | 'permissions' | 'activity' | 'invites'>('members');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'admin' | 'editor' | 'viewer'>('editor');

  const members: TeamMember[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'owner',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      status: 'active',
      lastActive: '2 minutes ago'
    },
    {
      id: '2',
      name: 'Sarah Smith',
      email: 'sarah@example.com',
      role: 'admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      status: 'active',
      lastActive: '1 hour ago'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'editor',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
      status: 'active',
      lastActive: '3 hours ago'
    },
    {
      id: '4',
      name: 'Emily Davis',
      email: 'emily@example.com',
      role: 'viewer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      status: 'pending',
      lastActive: 'Never'
    }
  ];

  const activities: Activity[] = [
    {
      id: '1',
      user: 'Sarah Smith',
      action: 'edited',
      target: 'Homepage Template',
      timestamp: '5 minutes ago',
      type: 'edit'
    },
    {
      id: '2',
      user: 'Mike Johnson',
      action: 'commented on',
      target: 'Pricing Section',
      timestamp: '1 hour ago',
      type: 'comment'
    },
    {
      id: '3',
      user: 'John Doe',
      action: 'shared',
      target: 'Product Page',
      timestamp: '2 hours ago',
      type: 'share'
    },
    {
      id: '4',
      user: 'Sarah Smith',
      action: 'created',
      target: 'New Campaign Page',
      timestamp: '4 hours ago',
      type: 'create'
    }
  ];

  const roles = [
    {
      name: 'Admin',
      value: 'admin',
      description: 'Full access to all features including team management',
      permissions: ['Create', 'Edit', 'Delete', 'Share', 'Manage Team', 'Billing']
    },
    {
      name: 'Editor',
      value: 'editor',
      description: 'Can create and edit pages but cannot manage team',
      permissions: ['Create', 'Edit', 'Share', 'Comment']
    },
    {
      name: 'Viewer',
      value: 'viewer',
      description: 'Read-only access to view and comment on pages',
      permissions: ['View', 'Comment']
    }
  ];

  const tabs = [
    { id: 'members', name: 'Team Members', icon: 'UsersIcon', count: members.length },
    { id: 'permissions', name: 'Permissions', icon: 'ShieldCheckIcon' },
    { id: 'activity', name: 'Activity Log', icon: 'ClockIcon', count: activities.length },
    { id: 'invites', name: 'Invite Team', icon: 'EnvelopeIcon' }
  ];

  const handleInviteMember = () => {
    if (inviteEmail) {
      alert(`Invitation sent to ${inviteEmail} as ${inviteRole}`);
      setInviteEmail('');
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'owner': return 'bg-purple-100 text-purple-700';
      case 'admin': return 'bg-blue-100 text-blue-700';
      case 'editor': return 'bg-green-100 text-green-700';
      case 'viewer': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'inactive': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'edit': return 'PencilIcon';
      case 'comment': return 'ChatBubbleLeftIcon';
      case 'share': return 'ShareIcon';
      case 'create': return 'PlusCircleIcon';
      default: return 'ClockIcon';
    }
  };

  return (
    <>
      <Header currentPath="/professional-tools/team-collaboration" />
      
      <div className="min-h-screen bg-background pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href="/professional-tools"
                  className="text-accent hover:text-accent/80 transition-colors">
                  <Icon name="ArrowLeftIcon" size={20} />
                </Link>
                <h1 className="font-heading text-3xl font-bold text-primary">
                  Team Collaboration
                </h1>
              </div>
              <p className="font-body text-muted-foreground">
                Manage team members, permissions, and real-time collaboration
              </p>
            </div>
            <button className="px-6 py-2 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md">
              <Icon name="UserPlusIcon" size={20} className="inline mr-2" />
              Invite Member
            </button>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-3 font-body font-medium border-b-2 transition-all duration-250 ${
                    activeTab === tab.id
                      ? 'border-accent text-accent' :'border-transparent text-muted-foreground hover:text-primary'
                  }`}
                >
                  <Icon name={tab.icon as any} size={20} />
                  <span>{tab.name}</span>
                  {tab.count && (
                    <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          {activeTab === 'members' && (
            <div className="space-y-4">
              {members.map((member) => (
                <div key={member.id} className="bg-card rounded-lg p-6 shadow-warm-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <img
                        src={member.avatar}
                        alt={`${member.name} avatar`}
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-body font-semibold text-primary">
                            {member.name}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                            {member.role}
                          </span>
                          <div className="flex items-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(member.status)}`} />
                            <span className="text-xs text-muted-foreground capitalize">
                              {member.status}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Last active: {member.lastActive}
                        </p>
                      </div>
                    </div>
                    {member.role !== 'owner' && (
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-primary hover:bg-muted rounded-md transition-all duration-250">
                          <Icon name="PencilIcon" size={18} />
                        </button>
                        <button className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-all duration-250">
                          <Icon name="TrashIcon" size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'permissions' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {roles.map((role) => (
                <div key={role.value} className="bg-card rounded-lg p-6 shadow-warm-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading text-xl font-semibold text-primary">
                      {role.name}
                    </h3>
                    <Icon name="ShieldCheckIcon" size={24} className="text-accent" />
                  </div>
                  <p className="font-body text-sm text-muted-foreground mb-6">
                    {role.description}
                  </p>
                  <div className="space-y-3">
                    <h4 className="font-body font-medium text-primary text-sm">
                      Permissions:
                    </h4>
                    {role.permissions.map((permission) => (
                      <div key={permission} className="flex items-center gap-2">
                        <Icon name="CheckCircleIcon" size={16} className="text-green-500" />
                        <span className="text-sm text-primary">{permission}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="bg-card rounded-lg p-6 shadow-warm-md">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name={getActivityIcon(activity.type) as any} size={20} className="text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="font-body text-primary mb-1">
                        <span className="font-semibold">{activity.user}</span>
                        {' '}{activity.action}{' '}
                        <span className="font-semibold">{activity.target}</span>
                      </p>
                      <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'invites' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-card rounded-lg p-8 shadow-warm-md">
                <h3 className="font-heading text-2xl font-semibold text-primary mb-6">
                  Invite Team Member
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                      placeholder="colleague@example.com"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Role
                    </label>
                    <select
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value as any)}
                      className="w-full px-4 py-3 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                    >
                      <option value="admin">Admin</option>
                      <option value="editor">Editor</option>
                      <option value="viewer">Viewer</option>
                    </select>
                    <p className="text-sm text-muted-foreground mt-2">
                      {roles.find(r => r.value === inviteRole)?.description}
                    </p>
                  </div>

                  <button
                    onClick={handleInviteMember}
                    className="w-full px-6 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md"
                  >
                    <Icon name="PaperAirplaneIcon" size={20} className="inline mr-2" />
                    Send Invitation
                  </button>
                </div>

                <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-md">
                  <div className="flex gap-3">
                    <Icon name="InformationCircleIcon" size={24} className="text-blue-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-body font-medium text-blue-900 mb-1">
                        Invitation Tips
                      </h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Invitations expire after 7 days</li>
                        <li>• Members can be promoted or downgraded later</li>
                        <li>• You can revoke access at any time</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TeamCollaborationPage;