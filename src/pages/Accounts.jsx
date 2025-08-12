import React, { useState } from 'react';
import { useFinance } from '../contexts/FinanceContext';
import { CreditCard, Plus, Trash2 } from 'lucide-react';
import AddAccountModal from '../components/AddAccountModal';

const Accounts = () => {
  const { currentProfileAccounts, removeAccount } = useFinance();
  const [showAddModal, setShowAddModal] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mobile-header">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Accounts</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary p-2 rounded-full"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="mobile-content">
        <div className="space-y-4">
          {currentProfileAccounts.length === 0 ? (
            <div className="card text-center py-8">
              <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 mb-3">No accounts yet</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn btn-primary"
              >
                Add Your First Account
              </button>
            </div>
          ) : (
            currentProfileAccounts.map((account) => (
              <div key={account.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{account.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{account.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatCurrency(account.currentBalance)}</p>
                    </div>
                    <button
                      onClick={() => removeAccount(account.id)}
                      className="p-2 text-danger-600 hover:bg-danger-100 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <AddAccountModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
      />
    </div>
  );
};

export default Accounts;
