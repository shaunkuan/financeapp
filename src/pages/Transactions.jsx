import React, { useState } from 'react';
import { useFinance } from '../contexts/FinanceContext';
import { Edit2, Trash2 } from 'lucide-react';
import EditTransactionModal from '../components/EditTransactionModal';

const Transactions = () => {
  const { currentProfileTransactions, removeTransaction } = useFinance();
  const [editingTransaction, setEditingTransaction] = useState(null);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mobile-header">
        <h1 className="text-lg font-semibold">Transactions</h1>
      </div>

      <div className="mobile-content">
        {currentProfileTransactions.length === 0 ? (
          <div className="card text-center py-8">
            <p className="text-gray-500">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {currentProfileTransactions.map((transaction) => (
              <div key={transaction.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-gray-900">{transaction.category}</p>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setEditingTransaction(transaction)}
                          className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeTransaction(transaction.id)}
                          className="p-2 text-danger-600 hover:bg-danger-100 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                    {transaction.notes && (
                      <p className="text-sm text-gray-600 mt-1">{transaction.notes}</p>
                    )}
                  </div>
                  <div className={`font-semibold ml-4 ${
                    transaction.type === 'expense' ? 'text-danger-600' : 'text-success-600'
                  }`}>
                    {transaction.type === 'expense' ? '-' : '+'}{formatCurrency(transaction.amount)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <EditTransactionModal 
        isOpen={!!editingTransaction}
        onClose={() => setEditingTransaction(null)}
        transaction={editingTransaction}
      />
    </div>
  );
};

export default Transactions;
