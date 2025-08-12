import React from 'react';
import { useFinance } from '../contexts/FinanceContext';
import { BarChart3, PieChart } from 'lucide-react';

const Reports = () => {
  const { currentProfileTransactions, monthlyIncome, monthlyExpenses } = useFinance();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Calculate category totals
  const categoryTotals = currentProfileTransactions.reduce((acc, transaction) => {
    if (transaction.type === 'expense') {
      acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
    }
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mobile-header">
        <h1 className="text-lg font-semibold">Reports</h1>
      </div>

      <div className="mobile-content">
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold">Monthly Summary</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-success-50 rounded-lg">
              <p className="text-sm text-success-600">Income</p>
              <p className="text-xl font-bold text-success-700">{formatCurrency(monthlyIncome)}</p>
            </div>
            <div className="text-center p-4 bg-danger-50 rounded-lg">
              <p className="text-sm text-danger-600">Expenses</p>
              <p className="text-xl font-bold text-danger-700">{formatCurrency(monthlyExpenses)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <PieChart className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold">Expenses by Category</h3>
          </div>
          {Object.keys(categoryTotals).length === 0 ? (
            <p className="text-gray-500 text-center py-4">No expense data available</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(categoryTotals).map(([category, total]) => (
                <div key={category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-900">{category}</span>
                  <span className="font-semibold text-danger-600">{formatCurrency(total)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
