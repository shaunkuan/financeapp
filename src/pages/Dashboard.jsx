import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';
import { useFinance } from '../contexts/FinanceContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { 
    totalBalance, 
    monthlyIncome, 
    monthlyExpenses, 
    currentProfileTransactions,
    currentProfileData 
  } = useFinance();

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
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Shared Finance Log</h1>
            <p className="text-sm text-gray-600">
              {currentProfileData ? currentProfileData.name : 'Default Profile'}
            </p>
          </div>
          <button
            onClick={() => navigate('/add-transaction')}
            className="btn btn-primary p-3 rounded-full"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="mobile-content">
        <div className="card bg-gradient-to-r from-primary-500 to-primary-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm">Total Balance</p>
              <p className="text-3xl font-bold">{formatCurrency(totalBalance)}</p>
            </div>
            <DollarSign className="w-8 h-8 text-primary-200" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="card bg-success-50 border-success-200">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-success-600" />
              <div>
                <p className="text-sm text-success-600 font-medium">Income</p>
                <p className="text-lg font-bold text-success-700">{formatCurrency(monthlyIncome)}</p>
              </div>
            </div>
          </div>
          <div className="card bg-danger-50 border-danger-200">
            <div className="flex items-center space-x-2">
              <TrendingDown className="w-5 h-5 text-danger-600" />
              <div>
                <p className="text-sm text-danger-600 font-medium">Expenses</p>
                <p className="text-lg font-bold text-danger-700">{formatCurrency(monthlyExpenses)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate('/add-transaction')}
              className="btn btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Transaction</span>
            </button>
            <button
              onClick={() => navigate('/accounts')}
              className="btn btn-secondary flex items-center space-x-2"
            >
              <DollarSign className="w-4 h-4" />
              <span>View Accounts</span>
            </button>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
          {currentProfileTransactions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No transactions yet</p>
              <button
                onClick={() => navigate('/add-transaction')}
                className="btn btn-primary mt-3"
              >
                Add Your First Transaction
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {currentProfileTransactions.slice(0, 5).map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{transaction.category}</p>
                    <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                  </div>
                  <div className={`font-semibold ${
                    transaction.type === 'expense' ? 'text-danger-600' : 'text-success-600'
                  }`}>
                    {transaction.type === 'expense' ? '-' : '+'}{formatCurrency(transaction.amount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
