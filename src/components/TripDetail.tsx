import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { format, differenceInDays } from 'date-fns';
import { ArrowLeft, Calendar, ToggleLeft, ToggleRight, Plus, Settings } from 'lucide-react';
import { PackingCategory } from './PackingCategory';
import { AddItemModal } from './AddItemModal';
import { AddCategoryModal } from './AddCategoryModal';

export function TripDetail() {
  const { appState, setCurrentTrip, setSortMode } = useAppState();
  const [showAddItem, setShowAddItem] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  if (!appState.currentTrip) {
    return null;
  }

  const trip = appState.currentTrip;
  const tripDuration = differenceInDays(trip.endDate, trip.startDate) + 1;

  const handleBack = () => {
    setCurrentTrip(undefined);
  };

  const toggleSortMode = () => {
    setSortMode(appState.sortMode === 'category' ? 'day' : 'category');
  };

  const getItemsByDay = () => {
    const itemsByDay: { [key: number]: any[] } = {};
    
    for (let day = 1; day <= tripDuration; day++) {
      itemsByDay[day] = [];
    }

    trip.categories.forEach(category => {
      category.items.forEach(item => {
        const day = item.day || 1;
        if (!itemsByDay[day]) itemsByDay[day] = [];
        itemsByDay[day].push({ ...item, categoryName: category.name, categoryIcon: category.icon });
      });
    });

    return itemsByDay;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleBack}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{trip.name}</h1>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <Calendar className="w-4 h-4 mr-2" />
              <span>
                {format(trip.startDate, 'MMM d')} - {format(trip.endDate, 'MMM d, yyyy')}
                {' '}({tripDuration} day{tripDuration !== 1 ? 's' : ''})
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={toggleSortMode}
            className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            {appState.sortMode === 'category' ? (
              <ToggleLeft className="w-4 h-4" />
            ) : (
              <ToggleRight className="w-4 h-4" />
            )}
            <span>Sort by {appState.sortMode === 'category' ? 'Day' : 'Category'}</span>
          </button>

          <button
            onClick={() => setShowAddCategory(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>

          <button
            onClick={() => setShowAddItem(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-medium text-gray-900">Packing Progress</h3>
          <span className="text-sm text-gray-500">
            {trip.categories.reduce((acc, cat) => acc + cat.items.filter(item => item.checked).length, 0)} / {' '}
            {trip.categories.reduce((acc, cat) => acc + cat.items.length, 0)} items packed
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${trip.categories.reduce((acc, cat) => acc + cat.items.length, 0) > 0 
                ? (trip.categories.reduce((acc, cat) => acc + cat.items.filter(item => item.checked).length, 0) / 
                   trip.categories.reduce((acc, cat) => acc + cat.items.length, 0)) * 100 
                : 0}%`
            }}
          />
        </div>
      </div>

      {/* Packing List */}
      <div className="space-y-4">
        {appState.sortMode === 'category' ? (
          // Category-based view
          trip.categories.map((category) => (
            <PackingCategory
              key={category.id}
              category={category}
              tripId={trip.id}
            />
          ))
        ) : (
          // Day-based view
          Object.entries(getItemsByDay()).map(([day, items]) => (
            <div key={day} className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Day {day}
              </h3>
              {items.length === 0 ? (
                <p className="text-gray-500 text-sm">No items assigned to this day</p>
              ) : (
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={(e) => {
                          // Update item logic would go here
                        }}
                        className="checkbox"
                      />
                      <span className="text-lg mr-2">{item.categoryIcon}</span>
                      <span className={`flex-1 ${item.checked ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {item.name}
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {item.categoryName}
                      </span>
                      {item.quantity && item.quantity > 1 && (
                        <span className="text-sm text-gray-500">
                          x{item.quantity}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Modals */}
      {showAddItem && (
        <AddItemModal
          onClose={() => setShowAddItem(false)}
          tripId={trip.id}
          categories={trip.categories}
        />
      )}

      {showAddCategory && (
        <AddCategoryModal
          onClose={() => setShowAddCategory(false)}
          tripId={trip.id}
        />
      )}
    </div>
  );
}
