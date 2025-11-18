'use client';

import { useState } from 'react';
import { Plus, FolderOpen, Calendar, Sparkles, Trash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: string;
  name: string;
  description: string;
  template: string;
  status: string;
  createdAt: string;
  fileCount: number;
}

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'E-commerce Store',
      description: 'Online shopping platform with cart and checkout',
      template: 'ecommerce',
      status: 'READY',
      createdAt: '2024-01-15',
      fileCount: 45,
    },
    {
      id: '2',
      name: 'Blog Platform',
      description: 'Content management system for bloggers',
      template: 'blog',
      status: 'BUILDING',
      createdAt: '2024-01-14',
      fileCount: 0,
    },
  ]);

  const [showNewProject, setShowNewProject] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    template: 'ecommerce',
    prompt: '',
  });

  const templates = [
    { id: 'ecommerce', name: 'E-commerce', icon: '🛍️' },
    { id: 'saas', name: 'SaaS Dashboard', icon: '📊' },
    { id: 'blog', name: 'Blog/CMS', icon: '📝' },
    { id: 'landing', name: 'Landing Page', icon: '🚀' },
    { id: 'admin', name: 'Admin Panel', icon: '⚙️' },
    { id: 'social', name: 'Social Network', icon: '👥' },
  ];

  const handleCreateProject = async () => {
    // In real app, this would call the API
    console.log('Creating project:', newProject);
    setShowNewProject(false);
    setNewProject({ name: '', template: 'ecommerce', prompt: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-primary-600" />
            <h1 className="text-2xl font-bold">Money Nocode Builder</h1>
          </div>
          <nav className="flex gap-6 items-center">
            <Link href="/dashboard" className="text-gray-700 hover:text-primary-600">
              Projects
            </Link>
            <Link href="/templates" className="text-gray-700 hover:text-primary-600">
              Templates
            </Link>
            <Link href="/settings" className="text-gray-700 hover:text-primary-600">
              Settings
            </Link>
            <div className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium">
              Free Plan
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Your Projects</h2>
            <p className="text-gray-600">
              {projects.length} {projects.length === 1 ? 'project' : 'projects'}
            </p>
          </div>
          <button
            onClick={() => setShowNewProject(true)}
            className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 shadow-sm"
          >
            <Plus className="w-5 h-5" />
            New Project
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/editor/${project.id}`}
              className="bg-white rounded-xl border hover:border-primary-300 hover:shadow-lg transition-all p-6 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-2xl">
                  {templates.find((t) => t.id === project.template)?.icon || '📦'}
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'READY'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-600">
                {project.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{project.description}</p>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <FolderOpen className="w-4 h-4" />
                  {project.fileCount} files
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(project.createdAt).toLocaleDateString()}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* New Project Modal */}
      {showNewProject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8">
            <h3 className="text-2xl font-bold mb-6">Create New Project</h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  placeholder="My Awesome App"
                  className="w-full px-4 py-3 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
                <div className="grid grid-cols-3 gap-3">
                  {templates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setNewProject({ ...newProject, template: template.id })}
                      className={`p-4 border rounded-lg text-center transition-all ${
                        newProject.template === template.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'hover:border-gray-300'
                      }`}
                    >
                      <div className="text-3xl mb-2">{template.icon}</div>
                      <div className="text-sm font-medium">{template.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Describe your app (AI will generate it)
                </label>
                <textarea
                  value={newProject.prompt}
                  onChange={(e) => setNewProject({ ...newProject, prompt: e.target.value })}
                  placeholder="Create an online store with user authentication, product catalog, shopping cart, and payment integration using Stripe..."
                  className="w-full px-4 py-3 border rounded-lg h-32 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowNewProject(false)}
                className="flex-1 px-6 py-3 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProject}
                className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
              >
                Create Project ✨
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
