import { useLocalStorage } from './useLocalStorage';
import { AppState, Trip, TripTemplate, PackingCategory, PackingItem, PREDEFINED_CATEGORIES, SAMPLE_ITEMS } from '../types';
import { v4 as uuidv4 } from 'uuid';

const initialAppState: AppState = {
  trips: [],
  templates: [],
  sortMode: 'category'
};

export function useAppState() {
  const [appState, setAppState] = useLocalStorage<AppState>('packing-list-app', initialAppState);

  const createTrip = (name: string, startDate: Date, endDate: Date, selectedCategories: string[] = []) => {
    const newTrip: Trip = {
      id: uuidv4(),
      name,
      startDate,
      endDate,
      categories: selectedCategories.map(categoryId => {
        const categoryDef = PREDEFINED_CATEGORIES.find(c => c.id === categoryId);
        if (!categoryDef) return null;
        
        const items = SAMPLE_ITEMS[categoryId]?.map(item => ({
          ...item,
          id: uuidv4(),
          category: categoryId,
          checked: false
        })) || [];
        
        return {
          id: categoryId,
          name: categoryDef.name,
          icon: categoryDef.icon,
          color: categoryDef.color,
          items
        };
      }).filter(Boolean) as PackingCategory[],
      isTemplate: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setAppState(prev => ({
      ...prev,
      trips: [...prev.trips, newTrip],
      currentTrip: newTrip
    }));

    return newTrip;
  };

  const updateTrip = (tripId: string, updates: Partial<Trip>) => {
    setAppState(prev => ({
      ...prev,
      trips: prev.trips.map(trip => 
        trip.id === tripId 
          ? { ...trip, ...updates, updatedAt: new Date() }
          : trip
      ),
      currentTrip: prev.currentTrip?.id === tripId 
        ? { ...prev.currentTrip, ...updates, updatedAt: new Date() }
        : prev.currentTrip
    }));
  };

  const deleteTrip = (tripId: string) => {
    setAppState(prev => ({
      ...prev,
      trips: prev.trips.filter(trip => trip.id !== tripId),
      currentTrip: prev.currentTrip?.id === tripId ? undefined : prev.currentTrip
    }));
  };

  const setCurrentTrip = (trip: Trip | undefined) => {
    setAppState(prev => ({ ...prev, currentTrip: trip }));
  };

  const createTemplate = (name: string, description: string, selectedCategories: string[]) => {
    const newTemplate: TripTemplate = {
      id: uuidv4(),
      name,
      description,
      selectedCategories,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setAppState(prev => ({
      ...prev,
      templates: [...prev.templates, newTemplate]
    }));

    return newTemplate;
  };

  const updateTemplate = (templateId: string, updates: Partial<TripTemplate>) => {
    setAppState(prev => ({
      ...prev,
      templates: prev.templates.map(template => 
        template.id === templateId 
          ? { ...template, ...updates, updatedAt: new Date() }
          : template
      )
    }));
  };

  const deleteTemplate = (templateId: string) => {
    setAppState(prev => ({
      ...prev,
      templates: prev.templates.filter(template => template.id !== templateId)
    }));
  };

  const addItemToCategory = (tripId: string, categoryId: string, item: Omit<PackingItem, 'id' | 'category'>) => {
    const newItem: PackingItem = {
      ...item,
      id: uuidv4(),
      category: categoryId
    };

    setAppState(prev => ({
      ...prev,
      trips: prev.trips.map(trip => 
        trip.id === tripId 
          ? {
              ...trip,
              categories: trip.categories.map(cat =>
                cat.id === categoryId
                  ? { ...cat, items: [...cat.items, newItem] }
                  : cat
              ),
              updatedAt: new Date()
            }
          : trip
      ),
      currentTrip: prev.currentTrip?.id === tripId 
        ? {
            ...prev.currentTrip,
            categories: prev.currentTrip.categories.map(cat =>
              cat.id === categoryId
                ? { ...cat, items: [...cat.items, newItem] }
                : cat
            ),
            updatedAt: new Date()
          }
        : prev.currentTrip
    }));
  };

  const updateItem = (tripId: string, itemId: string, updates: Partial<PackingItem>) => {
    setAppState(prev => ({
      ...prev,
      trips: prev.trips.map(trip => 
        trip.id === tripId 
          ? {
              ...trip,
              categories: trip.categories.map(cat => ({
                ...cat,
                items: cat.items.map(item =>
                  item.id === itemId ? { ...item, ...updates } : item
                )
              })),
              updatedAt: new Date()
            }
          : trip
      ),
      currentTrip: prev.currentTrip?.id === tripId 
        ? {
            ...prev.currentTrip,
            categories: prev.currentTrip.categories.map(cat => ({
              ...cat,
              items: cat.items.map(item =>
                item.id === itemId ? { ...item, ...updates } : item
              )
            })),
            updatedAt: new Date()
          }
        : prev.currentTrip
    }));
  };

  const deleteItem = (tripId: string, itemId: string) => {
    setAppState(prev => ({
      ...prev,
      trips: prev.trips.map(trip => 
        trip.id === tripId 
          ? {
              ...trip,
              categories: trip.categories.map(cat => ({
                ...cat,
                items: cat.items.filter(item => item.id !== itemId)
              })),
              updatedAt: new Date()
            }
          : trip
      ),
      currentTrip: prev.currentTrip?.id === tripId 
        ? {
            ...prev.currentTrip,
            categories: prev.currentTrip.categories.map(cat => ({
              ...cat,
              items: cat.items.filter(item => item.id !== itemId)
            })),
            updatedAt: new Date()
          }
        : prev.currentTrip
    }));
  };

  const setSortMode = (mode: 'category' | 'day') => {
    setAppState(prev => ({ ...prev, sortMode: mode }));
  };

  return {
    appState,
    createTrip,
    updateTrip,
    deleteTrip,
    setCurrentTrip,
    createTemplate,
    updateTemplate,
    deleteTemplate,
    addItemToCategory,
    updateItem,
    deleteItem,
    setSortMode
  };
}
