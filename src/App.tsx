import React from 'react';
import { useAppState } from './hooks/useAppState';
import { TripList } from './components/TripList';
import { TripDetail } from './components/TripDetail';
import { CreateTripModal } from './components/CreateTripModal';
import { TemplateManager } from './components/TemplateManager';
import { Plus, List, Template } from 'lucide-react';

function App() {
  const { appState, setCurrentTrip } = useAppState();
  const [showCreateModal, setShowCreateModal] = React.useState(false);
  const [showTemplates, setShowTemplates] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">Packing List</h1>
              {appState.currentTrip && (
                <span className="text-sm text-gray-500">
                  {appState.currentTrip.name}
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowTemplates(true)}
                className="btn-secondary flex items-center space-x-2"
              >
                <Template className="w-4 h-4" />
                <span>Templates</span>
              </button>
              
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>New Trip</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {appState.currentTrip ? (
          <TripDetail />
        ) : (
          <TripList />
        )}
      </main>

      {/* Modals */}
      {showCreateModal && (
        <CreateTripModal
          onClose={() => setShowCreateModal(false)}
        />
      )}
      
      {showTemplates && (
        <TemplateManager
          onClose={() => setShowTemplates(false)}
        />
      )}
    </div>
  );
}

export default App;
