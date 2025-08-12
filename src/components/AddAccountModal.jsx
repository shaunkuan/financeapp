import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useFinance } from '../contexts/FinanceContext';
import { ACCOUNT_TYPES } from '../types/index.js';

const AddAccountModal = ({ isOpen, onClose }) => {
  const { addAccount } = useFinance();
  const [formData, setFormData] = useState({
    name: '',
    type: ACCOUNT_TYPES.BANK,
    initialBalance: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Please enter an account name');
      return;
    }

    addAccount({
      name: formData.name,
      type: formData.type,
      initialBalance: parseFloat(formData.initialBalance) || 0
    });

    setFormData({ name: '', type: ACCOUNT_TYPES.BANK, initialBalance: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Add New Account</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Account Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="input"
              placeholder="e.g., Chase Checking"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Account Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
              className="input"
            >
              <option value={ACCOUNT_TYPES.BANK}>Bank Account</option>
              <option value={ACCOUNT_TYPES.CASH}>Cash</option>
              <option value={ACCOUNT_TYPES.INVESTMENT}>Investment</option>
              <option value={ACCOUNT_TYPES.CREDIT}>Credit Card</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Starting Balance
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.initialBalance}
              onChange={(e) => setFormData(prev => ({ ...prev, initialBalance: e.target.value }))}
              className="input"
              placeholder="0.00"
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter the current balance of this account
            </p>
          </div>
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary flex-1"
            >
              Add Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAccountModal;
