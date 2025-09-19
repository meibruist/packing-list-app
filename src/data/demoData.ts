import { Trip, TripTemplate } from '../types';

// Demo trip template for weekend camping
export const demoWeekendCampingTemplate: TripTemplate = {
  id: 'demo-weekend-camping',
  name: 'Weekend Camping',
  description: 'Perfect for a 2-3 day camping trip',
  selectedCategories: ['clothing', 'essentials', 'hiking', 'food', 'hygiene'],
  createdAt: new Date(),
  updatedAt: new Date()
};

// Demo trip template for business travel
export const demoBusinessTravelTemplate: TripTemplate = {
  id: 'demo-business-travel',
  name: 'Business Travel',
  description: 'Essential items for business trips',
  selectedCategories: ['clothing', 'essentials', 'electronics', 'documents', 'hygiene'],
  createdAt: new Date(),
  updatedAt: new Date()
};

// Demo trip template for winter vacation
export const demoWinterVacationTemplate: TripTemplate = {
  id: 'demo-winter-vacation',
  name: 'Winter Vacation',
  description: 'Everything you need for a winter getaway',
  selectedCategories: ['clothing', 'essentials', 'snow', 'electronics', 'hygiene', 'entertainment'],
  createdAt: new Date(),
  updatedAt: new Date()
};

export const demoTemplates = [
  demoWeekendCampingTemplate,
  demoBusinessTravelTemplate,
  demoWinterVacationTemplate
];
