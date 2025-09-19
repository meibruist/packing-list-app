import React from 'react';
import { useAppState } from '../hooks/useAppState';
import { format } from 'date-fns';
import { Calendar, MapPin, Edit, Trash2, Copy } from 'lucide-react';

export function TripList() {
  const { appState, setCurrentTrip, deleteTrip, createTrip } = useAppState();

  const handleDuplicateTrip = (trip: any) => {
    const newTrip = {
      ...trip,
      name: `${trip.name} (Copy)`,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      isTemplate: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    createTrip(newTrip.name, newTrip.startDate, newTrip.endDate, trip.categories.map((c: any) => c.id));
  };

  if (appState.trips.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
          <MapPin className="h-full w-full" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No trips yet</h3>
        <p className="text-gray-500 mb-6">
          Create your first packing list to get started
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Your Trips</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {appState.trips.map((trip) => (
          <div key={trip.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">{trip.name}</h3>
              <div className="flex space-x-1">
                <button
                  onClick={() => handleDuplicateTrip(trip)}
                  className="p-1 text-gray-400 hover:text-gray-600"
                  title="Duplicate trip"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteTrip(trip.id)}
                  className="p-1 text-gray-400 hover:text-red-600"
                  title="Delete trip"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center text-sm text-gray-500 mb-3">
              <Calendar className="w-4 h-4 mr-2" />
              <span>
                {format(trip.startDate, 'MMM d')} - {format(trip.endDate, 'MMM d, yyyy')}
              </span>
            </div>

            <div className="mb-4">
              <div className="text-sm text-gray-600 mb-2">
                {trip.categories.length} categories
              </div>
              <div className="flex flex-wrap gap-1">
                {trip.categories.slice(0, 3).map((category) => (
                  <span
                    key={category.id}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                  >
                    {category.icon} {category.name}
                  </span>
                ))}
                {trip.categories.length > 3 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    +{trip.categories.length - 3} more
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => setCurrentTrip(trip)}
              className="w-full btn-primary"
            >
              Open Trip
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
