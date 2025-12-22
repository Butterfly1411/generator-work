'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import Header from '@/components/common/Header';

interface Project {
  id: string;
  name: string;
  template: 'modern' | 'creative' | 'minimal';
  status: 'draft' | 'completed' | 'exported';
  thumbnail: string;
  createdAt: string;
  lastModified: string;
  companyName: string;
}

const WorkspaceDashboardPage = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'template'>('date');
  const [filterByTemplate, setFilterByTemplate] = useState<'all' | 'modern' | 'creative' | 'minimal'>('all');
  const [filterByStatus, setFilterByStatus] = useState<'all' | 'draft' | 'completed' | 'exported'>('all');
  const [selectedProjects, setSelectedProjects] = useState<Set<string>>(new Set());
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Mock data for demonstration
  const mockProjects: Project[] = [
  {
    id: '1',
    name: 'TechStart Landing Page',
    template: 'modern',
    status: 'completed',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    createdAt: '2025-12-15',
    lastModified: '2025-12-20',
    companyName: 'TechStart Inc.'
  },
  {
    id: '2',
    name: 'Creative Agency Portfolio',
    template: 'creative',
    status: 'draft',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1797a4581-1764867961731.png",
    createdAt: '2025-12-18',
    lastModified: '2025-12-21',
    companyName: 'Creative Studio'
  },
  {
    id: '3',
    name: 'Minimal Business Site',
    template: 'minimal',
    status: 'exported',
    thumbnail: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&h=400&fit=crop',
    createdAt: '2025-12-10',
    lastModified: '2025-12-19',
    companyName: 'Minimal Co.'
  },
  {
    id: '4',
    name: 'E-commerce Launch',
    template: 'modern',
    status: 'completed',
    thumbnail: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=600&h=400&fit=crop',
    createdAt: '2025-12-12',
    lastModified: '2025-12-22',
    companyName: 'ShopPro'
  },
  {
    id: '5',
    name: 'SaaS Product Landing',
    template: 'creative',
    status: 'completed',
    thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop',
    createdAt: '2025-12-08',
    lastModified: '2025-12-17',
    companyName: 'CloudSaaS'
  },
  {
    id: '6',
    name: 'Startup MVP Page',
    template: 'minimal',
    status: 'draft',
    thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop',
    createdAt: '2025-12-20',
    lastModified: '2025-12-22',
    companyName: 'NewStartup'
  }];


  useEffect(() => {
    setIsHydrated(true);
    setProjects(mockProjects);
  }, []);

  const showMessage = (message: string) => {
    setSuccessMessage(message);
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  const handleDeleteProject = (projectId: string) => {
    setProjectToDelete(projectId);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (projectToDelete) {
      setProjects(projects.filter((p) => p.id !== projectToDelete));
      showMessage('Project deleted successfully');
      setShowDeleteConfirm(false);
      setProjectToDelete(null);
    }
  };

  const handleBulkDelete = () => {
    if (selectedProjects.size > 0) {
      setProjects(projects.filter((p) => !selectedProjects.has(p.id)));
      showMessage(`${selectedProjects.size} project(s) deleted successfully`);
      setSelectedProjects(new Set());
    }
  };

  const handleExportProject = (projectId: string) => {
    showMessage('Exporting project...');
  };

  const toggleProjectSelection = (projectId: string) => {
    const newSelection = new Set(selectedProjects);
    if (newSelection.has(projectId)) {
      newSelection.delete(projectId);
    } else {
      newSelection.add(projectId);
    }
    setSelectedProjects(newSelection);
  };

  const selectAllProjects = () => {
    if (selectedProjects.size === filteredProjects.length) {
      setSelectedProjects(new Set());
    } else {
      setSelectedProjects(new Set(filteredProjects.map((p) => p.id)));
    }
  };

  // Filter and sort projects
  const filteredProjects = projects.
  filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.companyName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTemplate = filterByTemplate === 'all' || project.template === filterByTemplate;
    const matchesStatus = filterByStatus === 'all' || project.status === filterByStatus;
    return matchesSearch && matchesTemplate && matchesStatus;
  }).
  sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'template':
        return a.template.localeCompare(b.template);
      case 'date':
      default:
        return new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime();
    }
  });

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'exported':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTemplateColor = (template: Project['template']) => {
    switch (template) {
      case 'modern':
        return 'bg-purple-100 text-purple-800';
      case 'creative':
        return 'bg-pink-100 text-pink-800';
      case 'minimal':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  if (!isHydrated) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading workspace...</p>
        </div>
      </div>);

  }

  return (
    <>
      <Header currentPath="/workspace-dashboard" />
      
      <div className="min-h-screen bg-background pt-16">
        {showSuccessMessage &&
        <div className="fixed top-20 right-6 z-[150] animate-fade-in-up">
            <div className="bg-success text-success-foreground px-6 py-3 rounded-md shadow-warm-lg flex items-center gap-3">
              <Icon name="CheckCircleIcon" size={20} />
              <span className="font-body text-sm font-medium">{successMessage}</span>
            </div>
          </div>
        }

        {showDeleteConfirm &&
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[200] animate-fade-in">
            <div className="bg-card rounded-lg shadow-warm-xl p-6 max-w-md w-full mx-4 animate-scale-in">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
                  <Icon name="ExclamationTriangleIcon" size={24} className="text-destructive" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-lg font-semibold text-primary mb-2">Delete Project</h3>
                  <p className="font-body text-sm text-muted-foreground mb-6">
                    Are you sure you want to delete this project? This action cannot be undone.
                  </p>
                  <div className="flex gap-3 justify-end">
                    <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-4 py-2 font-body text-sm font-medium text-primary bg-muted rounded-md hover:bg-muted/80 transition-colors duration-250">

                      Cancel
                    </button>
                    <button
                    onClick={confirmDelete}
                    className="px-4 py-2 font-body text-sm font-medium text-white bg-destructive rounded-md hover:bg-destructive/90 transition-colors duration-250">

                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }

        <div className="container mx-auto px-4 py-8">
          {/* Header Section */}
          <div className="mb-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
                  My Workspace
                </h1>
                <p className="font-body text-muted-foreground">
                  Manage your landing page projects
                </p>
              </div>
              <Link
                href="/landing-page-builder"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 hover:scale-105 shadow-warm-md hover:shadow-warm-lg">

                <Icon name="PlusIcon" size={20} />
                <span>Create New Landing Page</span>
              </Link>
            </div>

            <div className="mb-6">
              <Link
                href="/template-gallery"
                className="inline-flex items-center gap-2 px-6 py-3 bg-card border-2 border-accent text-accent font-body font-medium rounded-md hover:bg-accent hover:text-white transition-all duration-250 hover:scale-105 shadow-warm-md hover:shadow-warm-lg">

                <Icon name="RectangleStackIcon" size={20} />
                <span>Browse Template Gallery</span>
              </Link>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Icon
                  name="MagnifyingGlassIcon"
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250" />

              </div>

              <div className="flex flex-wrap gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'date' | 'name' | 'template')}
                  className="px-4 py-3 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250">

                  <option value="date">Sort by Date</option>
                  <option value="name">Sort by Name</option>
                  <option value="template">Sort by Template</option>
                </select>

                <select
                  value={filterByTemplate}
                  onChange={(e) => setFilterByTemplate(e.target.value as any)}
                  className="px-4 py-3 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250">

                  <option value="all">All Templates</option>
                  <option value="modern">Modern</option>
                  <option value="creative">Creative</option>
                  <option value="minimal">Minimal</option>
                </select>

                <select
                  value={filterByStatus}
                  onChange={(e) => setFilterByStatus(e.target.value as any)}
                  className="px-4 py-3 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow duration-250">

                  <option value="all">All Status</option>
                  <option value="draft">Draft</option>
                  <option value="completed">Completed</option>
                  <option value="exported">Exported</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedProjects.size > 0 &&
          <div className="mb-6 animate-slide-in-right">
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 flex items-center justify-between">
                <span className="font-body text-sm text-primary">
                  {selectedProjects.size} project(s) selected
                </span>
                <div className="flex gap-2">
                  <button
                  onClick={() => setSelectedProjects(new Set())}
                  className="px-4 py-2 font-body text-sm font-medium text-primary bg-card rounded-md hover:bg-muted transition-colors duration-250">

                    Clear Selection
                  </button>
                  <button
                  onClick={handleBulkDelete}
                  className="px-4 py-2 font-body text-sm font-medium text-white bg-destructive rounded-md hover:bg-destructive/90 transition-colors duration-250">

                    Delete Selected
                  </button>
                </div>
              </div>
            </div>
          }

          {/* Projects Grid */}
          {filteredProjects.length === 0 ?
          <div className="text-center py-16 animate-fade-in">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="FolderIcon" size={48} className="text-muted-foreground" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                {searchQuery || filterByTemplate !== 'all' || filterByStatus !== 'all' ? 'No projects found' : 'No projects yet'}
              </h3>
              <p className="font-body text-muted-foreground mb-6 max-w-md mx-auto">
                {searchQuery || filterByTemplate !== 'all' || filterByStatus !== 'all' ? 'Try adjusting your search or filters' : 'Start creating your first landing page to see it here'}
              </p>
              {!searchQuery && filterByTemplate === 'all' && filterByStatus === 'all' &&
            <Link
              href="/landing-page-builder"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 hover:scale-105">

                  <Icon name="PlusIcon" size={20} />
                  <span>Create Your First Project</span>
                </Link>
            }
            </div> :

          <>
              {/* Select All Checkbox */}
              <div className="mb-4 flex items-center gap-3">
                <input
                type="checkbox"
                checked={selectedProjects.size === filteredProjects.length}
                onChange={selectAllProjects}
                className="w-4 h-4 text-accent bg-card border-border rounded focus:ring-2 focus:ring-accent cursor-pointer" />

                <span className="font-body text-sm text-muted-foreground">
                  Select All ({filteredProjects.length})
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) =>
              <div
                key={project.id}
                className="bg-card rounded-lg shadow-warm-md hover:shadow-warm-lg transition-all duration-300 overflow-hidden group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}>

                    {/* Project Thumbnail */}
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <AppImage
                    src={project.thumbnail}
                    alt={`${project.name} preview thumbnail`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                      
                      {/* Checkbox Overlay */}
                      <div className="absolute top-3 left-3 z-10">
                        <input
                      type="checkbox"
                      checked={selectedProjects.has(project.id)}
                      onChange={() => toggleProjectSelection(project.id)}
                      className="w-5 h-5 text-accent bg-white border-2 border-white rounded focus:ring-2 focus:ring-accent cursor-pointer shadow-md"
                      onClick={(e) => e.stopPropagation()} />

                      </div>

                      {/* Quick Actions Overlay */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                        <Link
                      href={`/landing-page-builder?projectId=${project.id}`}
                      className="p-3 bg-white rounded-full hover:bg-accent hover:text-white transition-colors duration-250 transform hover:scale-110"
                      title="Edit Project">

                          <Icon name="PencilIcon" size={20} />
                        </Link>
                        <button
                      onClick={() => showMessage('Opening preview...')}
                      className="p-3 bg-white rounded-full hover:bg-accent hover:text-white transition-colors duration-250 transform hover:scale-110"
                      title="Preview Project">

                          <Icon name="EyeIcon" size={20} />
                        </button>
                        <button
                      onClick={() => handleExportProject(project.id)}
                      className="p-3 bg-white rounded-full hover:bg-accent hover:text-white transition-colors duration-250 transform hover:scale-110"
                      title="Export Project">

                          <Icon name="ArrowDownTrayIcon" size={20} />
                        </button>
                        <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="p-3 bg-white text-destructive rounded-full hover:bg-destructive hover:text-white transition-colors duration-250 transform hover:scale-110"
                      title="Delete Project">

                          <Icon name="TrashIcon" size={20} />
                        </button>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-heading text-lg font-semibold text-primary mb-1 truncate">
                            {project.name}
                          </h3>
                          <p className="font-body text-sm text-muted-foreground truncate">
                            {project.companyName}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)} capitalize`}>
                          {project.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTemplateColor(project.template)} capitalize`}>
                          {project.template}
                        </span>
                      </div>

                      <div className="space-y-2 text-xs font-body text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Icon name="CalendarIcon" size={14} />
                          <span>Created: {formatDate(project.createdAt)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Icon name="ClockIcon" size={14} />
                          <span>Modified: {formatDate(project.lastModified)}</span>
                        </div>
                      </div>

                      {/* Mobile Action Buttons */}
                      <div className="mt-4 flex gap-2 md:hidden">
                        <Link
                      href={`/landing-page-builder?projectId=${project.id}`}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors duration-250 text-sm font-medium">

                          <Icon name="PencilIcon" size={16} />
                          <span>Edit</span>
                        </Link>
                        <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="px-3 py-2 bg-destructive/10 text-destructive rounded-md hover:bg-destructive hover:text-white transition-colors duration-250">

                          <Icon name="TrashIcon" size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
              )}
              </div>
            </>
          }
        </div>
      </div>
    </>);

};

export default WorkspaceDashboardPage;