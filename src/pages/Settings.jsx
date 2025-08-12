import React from 'react';
import { useFinance } from '../contexts/FinanceContext';
import { Settings as SettingsIcon, Download, Upload, Trash2 } from 'lucide-react';

const SettingsPage = () => {
  const { transactions, accounts, categories, bookmarks } = useFinance();

  const exportData = () => {
    const data = {
      transactions,
      accounts,
      categories,
      bookmarks,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          localStorage.setItem('financeData', JSON.stringify(data));
          window.location.reload();
        } catch (error) {
          alert('Invalid file format');
        }
      };
      reader.readAsText(file);
    }
  };

  const resetData = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      localStorage.removeItem('financeData');
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mobile-header">
        <h1 className="text-lg font-semibold">Settings</h1>
      </div>

      <div className="mobile-content">
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <SettingsIcon className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold">Data Management</h3>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={exportData}
              className="w-full btn btn-secondary flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export Data</span>
            </button>
            
            <div className="relative">
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                id="import-file"
              />
              <label
                htmlFor="import-file"
                className="w-full btn btn-secondary flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Import Data</span>
              </label>
            </div>
            
            <button
              onClick={resetData}
              className="w-full btn btn-danger flex items-center justify-center space-x-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>Reset All Data</span>
            </button>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">App Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Transactions:</span>
              <span className="font-medium">{transactions.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Accounts:</span>
              <span className="font-medium">{accounts.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Categories:</span>
              <span className="font-medium">{categories.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Bookmarks:</span>
              <span className="font-medium">{bookmarks.length}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">About</h3>
          <p className="text-sm text-gray-600 mb-3">
            Shared Finance Log is a simple manual finance tracker designed for couples to manage their finances together.
          </p>
          <p className="text-sm text-gray-600">
            All data is stored locally on your device and can be exported/imported as needed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
