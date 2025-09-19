import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { PREDEFINED_CATEGORIES } from '../types';
import { X, Plus, Edit, Trash2, Copy } from 'lucide-react';
import { format } from 'date-fns';

interface TemplateManagerProps {
  onClose: () => void;
}

export function TemplateManager({ onClose }: TemplateManagerProps) {
  const { appState, createTemplate, updateTemplate, deleteTemplate } = useAppState();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<string | null>(null);
  const [templateName, setTemplateName] = useState('');
  const [templateDescription, setTemplateDescription] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!templateName.trim() || selectedCategories.length === 0) {
      alert('Please fill in the template name and select at least one category');
      return;
    }

    createTemplate(templateName.trim(), templateDescription.trim(), selectedCategories);
    resetForm();
  };

  const handleUpdateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!templateName.trim() || selectedCategories.length === 0) {
      alert('Please fill in the template name and select at least one category');
      return;
    }

    if (editingTemplate) {
      updateTemplate(editingTemplate, {
        name: templateName.trim(),
        description: templateDescription.trim(),
        selectedCategories
      });
      resetForm();
    }
  };

  const handleEditTemplate = (templateId: string) => {
    const template = appState.templates.find(t => t.id === templateId);
    if (template) {
      setEditingTemplate(templateId);
      setTemplateName(template.name);
      setTemplateDescription(template.description || '');
      setSelectedCategories(template.selectedCategories);
      setShowCreateForm(true);
    }
  };

  const handleDeleteTemplate = (templateId: string) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      deleteTemplate(templateId);
    }
  };

  const resetForm = () => {
    setShowCreateForm(false);
    setEditingTemplate(null);
    setTemplateName('');
    setTemplateDescription('');
    setSelectedCategories([]);
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Trip Templates</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowCreateForm(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Template</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {showCreateForm ? (
            <form onSubmit={editingTemplate ? handleUpdateTemplate : handleCreateTemplate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Template Name *
                </label>
                <input
                  type="text"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Weekend Camping"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={templateDescription}
                  onChange={(e) => setTemplateDescription(e.target.value)}
                  className="input-field"
                  rows={3}
                  placeholder="Describe this template..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Categories *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {PREDEFINED_CATEGORIES.map((category) => (
                    <label
                      key={category.id}
                      className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category.id)}
                        onChange={() => toggleCategory(category.id)}
                        className="checkbox mr-3"
                      />
                      <span className="text-2xl mr-2">{category.icon}</span>
                      <span className="text-sm font-medium text-gray-700">
                        {category.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  {editingTemplate ? 'Update Template' : 'Create Template'}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {appState.templates.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">No templates created yet</p>
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="btn-primary"
                  >
                    Create your first template
                  </button>
                </div>
              ) : (
                appState.templates.map((template) => (
                  <div key={template.id} className="card">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {template.name}
                        </h3>
                        {template.description && (
                          <p className="text-gray-600 mb-3">{template.description}</p>
                        )}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {template.selectedCategories.map((categoryId) => {
                            const category = PREDEFINED_CATEGORIES.find(c => c.id === categoryId);
                            return category ? (
                              <span
                                key={categoryId}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                              >
                                {category.icon} {category.name}
                              </span>
                            ) : null;
                          })}
                        </div>
                        <p className="text-sm text-gray-500">
                          Created {format(template.createdAt, 'MMM d, yyyy')}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() => handleEditTemplate(template.id)}
                          className="p-2 text-gray-400 hover:text-primary-600"
                          title="Edit template"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTemplate(template.id)}
                          className="p-2 text-gray-400 hover:text-red-600"
                          title="Delete template"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
