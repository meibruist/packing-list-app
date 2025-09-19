import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { PackingCategory } from '../types';
import { X } from 'lucide-react';

interface AddItemModalProps {
  onClose: () => void;
  tripId: string;
  categories: PackingCategory[];
  preselectedCategory?: string;
}

export function AddItemModal({ onClose, tripId, categories, preselectedCategory }: AddItemModalProps) {
  const { addItemToCategory } = useAppState();
  const [itemName, setItemName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(preselectedCategory || '');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [day, setDay] = useState<number | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!itemName.trim() || !selectedCategory) {
      alert('Please fill in the item name and select a category');
      return;
    }

    addItemToCategory(tripId, selectedCategory, {
      name: itemName.trim(),
      checked: false,
      quantity: quantity > 1 ? quantity : undefined,
      notes: notes.trim() || undefined,
      day
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Add Item</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Item Name *
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="input-field"
              placeholder="e.g., Hiking boots"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
              required
            >
              <option value="">Select a category...</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.icon} {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Day (optional)
              </label>
              <input
                type="number"
                min="1"
                value={day || ''}
                onChange={(e) => setDay(e.target.value ? parseInt(e.target.value) : undefined)}
                className="input-field"
                placeholder="Any day"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="input-field"
              rows={3}
              placeholder="Any additional notes..."
            />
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
            >
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
