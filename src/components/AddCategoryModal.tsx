import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { PREDEFINED_CATEGORIES } from '../types';
import { X } from 'lucide-react';

interface AddCategoryModalProps {
  onClose: () => void;
  tripId: string;
}

export function AddCategoryModal({ onClose, tripId }: AddCategoryModalProps) {
  const { updateTrip, appState } = useAppState();
  const [selectedCategory, setSelectedCategory] = useState('');

  const currentTrip = appState.currentTrip;
  if (!currentTrip) return null;

  const availableCategories = PREDEFINED_CATEGORIES.filter(
    cat => !currentTrip.categories.some(tripCat => tripCat.id === cat.id)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCategory) {
      alert('Please select a category');
      return;
    }

    const categoryDef = PREDEFINED_CATEGORIES.find(c => c.id === selectedCategory);
    if (!categoryDef) return;

    const newCategory = {
      id: categoryDef.id,
      name: categoryDef.name,
      icon: categoryDef.icon,
      color: categoryDef.color,
      items: []
    };

    updateTrip(tripId, {
      categories: [...currentTrip.categories, newCategory]
    });

    onClose();
  };

  if (availableCategories.length === 0) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Add Category</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-6 text-center">
            <p className="text-gray-500 mb-4">All available categories have been added to this trip.</p>
            <button
              onClick={onClose}
              className="btn-primary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Add Category</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-3 mb-6">
            {availableCategories.map((category) => (
              <label
                key={category.id}
                className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                  selectedCategory === category.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="category"
                  value={category.id}
                  checked={selectedCategory === category.id}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="sr-only"
                />
                <span className="text-2xl mr-3">{category.icon}</span>
                <span className="font-medium text-gray-900">{category.name}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={!selectedCategory}
            >
              Add Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
