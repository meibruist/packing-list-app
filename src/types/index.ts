export interface PackingItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
  day?: number; // Optional day assignment for day-based sorting
  notes?: string;
  quantity?: number;
}

export interface PackingCategory {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  items: PackingItem[];
}

export interface Trip {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  categories: PackingCategory[];
  isTemplate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TripTemplate {
  id: string;
  name: string;
  description?: string;
  selectedCategories: string[]; // Category IDs that are pre-selected
  createdAt: Date;
  updatedAt: Date;
}

export type SortMode = 'category' | 'day';

export interface AppState {
  trips: Trip[];
  templates: TripTemplate[];
  currentTrip?: Trip;
  sortMode: SortMode;
}

// Predefined categories based on your requirements
export const PREDEFINED_CATEGORIES = [
  { id: 'clothing', name: 'Clothing', icon: '👕', color: '#3b82f6' },
  { id: 'essentials', name: 'Essentials', icon: '🎒', color: '#10b981' },
  { id: 'electronics', name: 'Electronics', icon: '📱', color: '#8b5cf6' },
  { id: 'food', name: 'Food', icon: '🍎', color: '#f59e0b' },
  { id: 'hiking', name: 'Hiking', icon: '🥾', color: '#ef4444' },
  { id: 'snow', name: 'Snow', icon: '❄️', color: '#06b6d4' },
  { id: 'hygiene', name: 'Hygiene', icon: '🧴', color: '#84cc16' },
  { id: 'safety', name: 'Safety', icon: '🛡️', color: '#f97316' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎮', color: '#ec4899' },
  { id: 'documents', name: 'Documents', icon: '📄', color: '#6b7280' }
] as const;

// Sample items for each category
export const SAMPLE_ITEMS: Record<string, Omit<PackingItem, 'id' | 'category'>[]> = {
  clothing: [
    { name: 'T-shirts', quantity: 3 },
    { name: 'Pants', quantity: 2 },
    { name: 'Underwear', quantity: 5 },
    { name: 'Socks', quantity: 5 },
    { name: 'Sweater/Jacket', quantity: 1 },
    { name: 'Sleepwear', quantity: 1 }
  ],
  essentials: [
    { name: 'Toothbrush', quantity: 1 },
    { name: 'Toothpaste', quantity: 1 },
    { name: 'Deodorant', quantity: 1 },
    { name: 'Sunscreen', quantity: 1 },
    { name: 'First aid kit', quantity: 1 },
    { name: 'Water bottle', quantity: 1 }
  ],
  electronics: [
    { name: 'Phone charger', quantity: 1 },
    { name: 'Power bank', quantity: 1 },
    { name: 'Headphones', quantity: 1 },
    { name: 'Camera', quantity: 1 },
    { name: 'Laptop/Tablet', quantity: 1 }
  ],
  food: [
    { name: 'Snacks', quantity: 1 },
    { name: 'Energy bars', quantity: 5 },
    { name: 'Trail mix', quantity: 1 },
    { name: 'Instant meals', quantity: 3 }
  ],
  hiking: [
    { name: 'Hiking boots', quantity: 1 },
    { name: 'Backpack', quantity: 1 },
    { name: 'Trekking poles', quantity: 1 },
    { name: 'Headlamp', quantity: 1 },
    { name: 'Compass', quantity: 1 }
  ],
  snow: [
    { name: 'Winter jacket', quantity: 1 },
    { name: 'Snow pants', quantity: 1 },
    { name: 'Gloves', quantity: 1 },
    { name: 'Beanie', quantity: 1 },
    { name: 'Thermal underwear', quantity: 2 }
  ],
  hygiene: [
    { name: 'Shampoo', quantity: 1 },
    { name: 'Soap', quantity: 1 },
    { name: 'Towel', quantity: 1 },
    { name: 'Toilet paper', quantity: 1 },
    { name: 'Hand sanitizer', quantity: 1 }
  ],
  safety: [
    { name: 'Emergency whistle', quantity: 1 },
    { name: 'Multi-tool', quantity: 1 },
    { name: 'Flashlight', quantity: 1 },
    { name: 'Emergency blanket', quantity: 1 }
  ],
  entertainment: [
    { name: 'Books', quantity: 2 },
    { name: 'Playing cards', quantity: 1 },
    { name: 'Portable games', quantity: 1 }
  ],
  documents: [
    { name: 'ID/Passport', quantity: 1 },
    { name: 'Travel insurance', quantity: 1 },
    { name: 'Maps', quantity: 1 },
    { name: 'Reservations', quantity: 1 }
  ]
};
