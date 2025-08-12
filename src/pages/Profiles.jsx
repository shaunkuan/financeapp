import React, { useState } from 'react';
import { useFinance } from '../contexts/FinanceContext';
import { Users, Plus, Trash2 } from 'lucide-react';

const Profiles = () => {
  const { profiles, currentProfileData, currentProfile, setCurrentProfile } = useFinance();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    isShared: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Please enter a profile name');
      return;
    }

    // For now, just show a message since we need to update the context
    alert('Profile creation will be implemented with the updated context');
    setFormData({ name: '', description: '', isShared: false });
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mobile-header">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Profiles</h1>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn btn-primary p-2 rounded-full"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="mobile-content">
        {/* Current Profile */}
        {currentProfileData && (
          <div className="card bg-primary-50 border-primary-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-primary-900">{currentProfileData.name}</h3>
                <p className="text-sm text-primary-700">{currentProfileData.description}</p>
                <p className="text-xs text-primary-600 mt-1">
                  {currentProfileData.isShared ? 'Shared Profile' : 'Private Profile'}
                </p>
              </div>
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-600" />
              </div>
            </div>
          </div>
        )}

        {/* All Profiles */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">All Profiles</h3>
          <div className="space-y-3">
            {profiles.map((profile) => (
              <div 
                key={profile.id} 
                className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                  profile.id === currentProfile
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setCurrentProfile(profile.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{profile.name}</h4>
                      <p className="text-sm text-gray-500">{profile.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {profile.id !== 'default' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('Profile deletion will be implemented with the updated context');
                        }}
                        className="p-2 text-danger-600 hover:bg-danger-100 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Profile Form */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold mb-4">Create New Profile</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profile Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="input"
                    placeholder="Enter profile name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="input min-h-[80px] resize-none"
                    placeholder="Enter description"
                  />
                </div>
                
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="isShared"
                    checked={formData.isShared}
                    onChange={(e) => setFormData(prev => ({ ...prev, isShared: e.target.checked }))}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="isShared" className="text-sm font-medium text-gray-700">
                    Share with partner
                  </label>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="btn btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary flex-1"
                  >
                    Create Profile
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profiles;
