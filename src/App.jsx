import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Accounts from './pages/Accounts';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import AddTransaction from './pages/AddTransaction';
import Profiles from './pages/Profiles';
import BottomNavigation from './components/BottomNavigation';
import { FinanceProvider } from './contexts/FinanceContext';

function App() {
  return (
    <FinanceProvider>
      <div className="mobile-container">
        <div className="min-h-screen pb-20">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/add-transaction" element={<AddTransaction />} />
            <Route path="/profiles" element={<Profiles />} />
          </Routes>
        </div>
        <BottomNavigation />
        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </div>
    </FinanceProvider>
  );
}

export default App;
