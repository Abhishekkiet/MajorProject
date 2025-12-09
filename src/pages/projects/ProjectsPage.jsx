import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../store';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ProjectsPage = () => {
    const navigate = useNavigate();
    const { projects = [], addProject, updateProject, deleteProject } = useStore();
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        repoUrl: '',
        liveUrl: '',
        techStack: '',
        status: 'in-progress',
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const projectData = {
            ...formData,
            techStack: formData.techStack.split(',').map((tech) => tech.trim()).filter(Boolean),
            completedAt: formData.status === 'completed' ? new Date().toISOString() : null,
        };

        if (editingProject) {
            updateProject(editingProject.id, projectData);
        } else {
            addProject(projectData);
        }

        setFormData({
            title: '',
            description: '',
            repoUrl: '',
            liveUrl: '',
            techStack: '',
            status: 'in-progress',
        });
        setShowAddForm(false);
        setEditingProject(null);
    };

    const handleEdit = (project) => {
        setFormData({
            title: project.title,
            description: project.description,
            repoUrl: project.repoUrl || '',
            liveUrl: project.liveUrl || '',
            techStack: project.techStack ? project.techStack.join(', ') : '',
            status: project.completedAt ? 'completed' : 'in-progress',
        });
        setEditingProject(project);
        setShowAddForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            deleteProject(id);
        }
    };

    const statusColors = {
        'in-progress': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
        completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    };

    const completedProjects = projects.filter((p) => p.completedAt).length;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            My Projects
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Showcase your portfolio and track your builds
                        </p>
                    </div>
                    <Button onClick={() => navigate('/dashboard')}>
                        Back to Dashboard
                    </Button>
                </div>

                {/* Stats */}
                {projects.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <p className="text-sm text-gray-600 dark:text-gray-400">Total Projects</p>
                            <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                                {projects.length}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
                            <p className="text-4xl font-bold text-green-600 mt-2">
                                {completedProjects}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
                            <p className="text-4xl font-bold text-yellow-600 mt-2">
                                {projects.length - completedProjects}
                            </p>
                        </div>
                    </div>
                )}

                {/* Add Project Button */}
                <div className="mb-6">
                    <Button onClick={() => setShowAddForm(!showAddForm)} size="lg" className="w-full md:w-auto">
                        ➕ Add New Project
                    </Button>
                </div>

                {/* Add/Edit Form */}
                {showAddForm && (
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                            {editingProject ? 'Edit Project' : 'Add New Project'}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <Input
                                    label="Project Title"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="e.g., E-commerce Platform"
                                    required
                                />
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                                    >
                                        <option value="in-progress">🔄 In Progress</option>
                                        <option value="completed">✅ Completed</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                                    rows={3}
                                    placeholder="Brief description of the project..."
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <Input
                                    label="GitHub Repository URL"
                                    value={formData.repoUrl}
                                    onChange={(e) => setFormData({ ...formData, repoUrl: e.target.value })}
                                    placeholder="https://github.com/username/repo"
                                />
                                <Input
                                    label="Live Demo URL (Optional)"
                                    value={formData.liveUrl}
                                    onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                                    placeholder="https://myproject.com"
                                />
                            </div>

                            <div className="mb-4">
                                <Input
                                    label="Tech Stack (comma separated)"
                                    value={formData.techStack}
                                    onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                                    placeholder="React, Node.js, PostgreSQL, AWS"
                                />
                            </div>

                            <div className="flex gap-3">
                                <Button type="submit">{editingProject ? 'Update' : 'Add'} Project</Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setShowAddForm(false);
                                        setEditingProject(null);
                                        setFormData({
                                            title: '',
                                            description: '',
                                            repoUrl: '',
                                            liveUrl: '',
                                            techStack: '',
                                            status: 'in-progress',
                                        });
                                    }}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Projects Grid */}
                {projects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                            {project.title}
                                        </h3>
                                        <span
                                            className={`px-2 py-1 text-xs font-medium rounded ${statusColors[project.completedAt ? 'completed' : 'in-progress']
                                                }`}
                                        >
                                            {project.completedAt ? '✅ Done' : '🔄 WIP'}
                                        </span>
                                    </div>

                                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                                        {project.description}
                                    </p>

                                    {project.techStack && project.techStack.length > 0 && (
                                        <div className="mb-4">
                                            <div className="flex flex-wrap gap-2">
                                                {project.techStack.map((tech, index) => (
                                                    <span
                                                        key={index}
                                                        className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 text-xs rounded"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex gap-2 mb-4">
                                        {project.repoUrl && (
                                            <a
                                                href={project.repoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400"
                                            >
                                                <span>🔗</span> GitHub
                                            </a>
                                        )}
                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1 text-sm text-green-600 hover:text-green-800 dark:text-green-400"
                                            >
                                                <span>🌐</span> Live Demo
                                            </a>
                                        )}
                                    </div>

                                    {project.completedAt && (
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                                            Completed: {new Date(project.completedAt).toLocaleDateString()}
                                        </p>
                                    )}

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleEdit(project)}
                                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                                        >
                                            ✏️ Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(project.id)}
                                            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                                        >
                                            🗑️ Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center">
                        <div className="text-6xl mb-4">📂</div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            No Projects Yet
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Start building and showcasing your portfolio projects
                        </p>
                        <Button onClick={() => setShowAddForm(true)}>
                            ➕ Add Your First Project
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectsPage;