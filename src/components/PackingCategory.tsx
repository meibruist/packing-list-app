import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { PackingCategory as PackingCategoryType } from '../types';
import { ChevronDown, ChevronRight, Plus, Trash2, Edit } from 'lucide-react';
import { AddItemModal } from './AddItemModal';

interface PackingCategoryProps {
  category: PackingCategoryType;
  tripId: string;
}

export function PackingCategory({ category, tripId }: PackingCategoryProps) {
  const { updateItem, deleteItem, deleteTrip } = useAppState();
  const [isExpanded, setIsExpanded] = useState(true);
  const [showAddItem, setShowAddItem] = useState(false);

  const checkedItems = category.items.filter(item => item.checked).length;
  const totalItems = category.items.length;
  const progressPercentage = totalItems > 0 ? (checkedItems / totalItems) * 100 : 0;

  const handleItemCheck = (itemId: string, checked: boolean) => {
    updateItem(tripId, itemId, { checked });
  };

  const handleDeleteItem = (itemId: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      deleteItem(tripId, itemId);
    }
  };

  const handleDeleteCategory = () => {
    if (window.confirm(`Are you sure you want to delete the "${category.name}" category and all its items?`)) {
      // This would require a new function in useAppState to delete entire categories
      // For now, we'll just delete all items in the category
      category.items.forEach(item => {
        deleteItem(tripId, item.id);
      });
    }
  };

  return (
    <div className="card">
      {/* Category Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-3 flex-1 text-left"
        >
          {isExpanded ? (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-400" />
          )}
          <span className="text-2xl">{category.icon}</span>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>{checkedItems}/{totalItems} items</span>
              <div className="w-16 bg-gray-200 rounded-full h-1.5">
                <div
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: `${progressPercentage}%`,
                    backgroundColor: category.color || '#3b82f6'
                  }}
                />
              </div>
            </div>
          </div>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowAddItem(true)}
            className="p-2 text-gray-400 hover:text-primary-600"
            title="Add item"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={handleDeleteCategory}
            className="p-2 text-gray-400 hover:text-red-600"
            title="Delete category"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Items List */}
      {isExpanded && (
        <div className="space-y-2">
          {category.items.length === 0 ? (
            <div className="text-center py-4 text-gray-500">
              <p className="text-sm">No items in this category yet</p>
              <button
                onClick={() => setShowAddItem(true)}
                className="text-primary-600 hover:text-primary-700 text-sm font-medium mt-1"
              >
                Add your first item
              </button>
            </div>
          ) : (
            category.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => handleItemCheck(item.id, e.target.checked)}
                  className="checkbox"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className={`${item.checked ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {item.name}
                    </span>
                    {item.quantity && item.quantity > 1 && (
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        x{item.quantity}
                      </span>
                    )}
                  </div>
                  {item.notes && (
                    <p className="text-sm text-gray-500 mt-1">{item.notes}</p>
                  )}
                </div>

                <div className="flex items-center space-x-1">
                  {item.day && (
                    <span className="text-xs text-gray-500 bg-blue-100 px-2 py-1 rounded">
                      Day {item.day}
                    </span>
                  )}
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-1 text-gray-400 hover:text-red-600"
                    title="Delete item"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Add Item Modal */}
      {showAddItem && (
        <AddItemModal
          onClose={() => setShowAddItem(false)}
          tripId={tripId}
          categories={[category]}
          preselectedCategory={category.id}
        />
      )}
    </div>
  );
}
