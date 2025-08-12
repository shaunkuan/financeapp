import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { 
  createUser, 
  createAccount, 
  createTransaction, 
  createCategory, 
  createBookmark,
  createProfile,
  createProfileAccess,
  DEFAULT_CATEGORIES,
  USER_TYPES,
  ACCOUNT_TYPES,
  PROFILE_ACCESS_TYPES,
  generateId
} from '../types/index.js';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [data, setData] = useState({
    users: [
      createUser(USER_TYPES.USER_1, 'Partner 1', 'partner1@example.com'),
      createUser(USER_TYPES.USER_2, 'Partner 2', 'partner2@example.com')
    ],
    profiles: [
      createProfile('default', 'Default Profile', 'Our main shared profile', USER_TYPES.USER_1, true)
    ],
    profileAccess: [
      createProfileAccess('default', USER_TYPES.USER_1, PROFILE_ACCESS_TYPES.OWNER),
      createProfileAccess('default', USER_TYPES.USER_2, PROFILE_ACCESS_TYPES.CONTRIBUTOR)
    ],
    accounts: [
      createAccount('cash', 'Cash', ACCOUNT_TYPES.CASH, 1000, 'default', [USER_TYPES.USER_1, USER_TYPES.USER_2]),
      createAccount('checking', 'Checking', ACCOUNT_TYPES.BANK, 5000, 'default', [USER_TYPES.USER_1, USER_TYPES.USER_2]),
      createAccount('savings', 'Savings', ACCOUNT_TYPES.BANK, 10000, 'default', [USER_TYPES.USER_1, USER_TYPES.USER_2])
    ],
    transactions: [],
    categories: [
      ...DEFAULT_CATEGORIES.expense.map(cat => createCategory(cat.id, cat.name, 'expense', cat.color, 'default')),
      ...DEFAULT_CATEGORIES.income.map(cat => createCategory(cat.id, cat.name, 'income', cat.color, 'default'))
    ],
    bookmarks: [],
    currentUser: USER_TYPES.USER_1,
    currentProfile: 'default'
  });

  useEffect(() => {
    const saved = localStorage.getItem('financeData');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('financeData', JSON.stringify(data));
  }, [data]);

  // Profile Management
  const addProfile = (profileData) => {
    const newProfile = createProfile(
      generateId(),
      profileData.name,
      profileData.description,
      data.currentUser,
      profileData.isShared
    );

    const newProfileAccess = createProfileAccess(
      newProfile.id,
      data.currentUser,
      PROFILE_ACCESS_TYPES.OWNER
    );

    setData(prev => ({
      ...prev,
      profiles: [...prev.profiles, newProfile],
      profileAccess: [...prev.profileAccess, newProfileAccess],
      currentProfile: newProfile.id
    }));

    toast.success('Profile created successfully');
  };

  const removeProfile = (profileId) => {
    if (confirm('Are you sure you want to delete this profile? All associated data will be lost.')) {
      setData(prev => ({
        ...prev,
        profiles: prev.profiles.filter(p => p.id !== profileId),
        profileAccess: prev.profileAccess.filter(pa => pa.profileId !== profileId),
        accounts: prev.accounts.filter(a => a.profileId !== profileId),
        transactions: prev.transactions.filter(t => t.profileId !== profileId),
        categories: prev.categories.filter(c => c.profileId !== profileId),
        bookmarks: prev.bookmarks.filter(b => b.profileId !== profileId),
        currentProfile: prev.currentProfile === profileId ? 'default' : prev.currentProfile
      }));

      toast.success('Profile deleted successfully');
    }
  };

  // Account Management
  const addAccount = (accountData) => {
    const newAccount = createAccount(
      generateId(),
      accountData.name,
      accountData.type,
      accountData.initialBalance || 0,
      data.currentProfile,
      [data.currentUser]
    );

    setData(prev => ({
      ...prev,
      accounts: [...prev.accounts, newAccount]
    }));

    toast.success('Account added successfully');
  };

  const removeAccount = (accountId) => {
    if (confirm('Are you sure you want to delete this account? All associated transactions will be lost.')) {
      setData(prev => ({
        ...prev,
        accounts: prev.accounts.filter(account => account.id !== accountId),
        transactions: prev.transactions.filter(transaction => 
          transaction.accountId !== accountId && 
          transaction.fromAccountId !== accountId && 
          transaction.toAccountId !== accountId
        )
      }));

      toast.success('Account deleted successfully');
    }
  };

  // Transaction Management
  const addTransaction = (transaction) => {
    const newTransaction = {
      id: generateId(),
      ...transaction,
      profileId: data.currentProfile,
      date: new Date().toISOString(),
      userId: data.currentUser
    };

    setData(prev => ({
      ...prev,
      transactions: [newTransaction, ...prev.transactions],
      accounts: prev.accounts.map(account => {
        if (account.id === transaction.accountId) {
          const balanceChange = transaction.type === 'expense' ? -transaction.amount : transaction.amount;
          return { ...account, currentBalance: account.currentBalance + balanceChange, updatedAt: new Date().toISOString() };
        }
        return account;
      })
    }));

    toast.success('Transaction added successfully');
  };

  const updateTransaction = (transactionId, updates) => {
    setData(prev => ({
      ...prev,
      transactions: prev.transactions.map(t => 
        t.id === transactionId ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      )
    }));

    toast.success('Transaction updated successfully');
  };

  const removeTransaction = (transactionId) => {
    setData(prev => ({
      ...prev,
      transactions: prev.transactions.filter(t => t.id !== transactionId)
    }));

    toast.success('Transaction deleted successfully');
  };

  // Category Management
  const addCategory = (categoryData) => {
    const newCategory = createCategory(
      generateId(),
      categoryData.name,
      categoryData.type,
      categoryData.color,
      data.currentProfile
    );

    setData(prev => ({
      ...prev,
      categories: [...prev.categories, newCategory]
    }));

    toast.success('Category added successfully');
  };

  const removeCategory = (categoryId) => {
    if (confirm('Are you sure you want to delete this category? Transactions using this category will be affected.')) {
      setData(prev => ({
        ...prev,
        categories: prev.categories.filter(category => category.id !== categoryId)
      }));

      toast.success('Category deleted successfully');
    }
  };

  // User Management
  const setCurrentUser = (userId) => {
    setData(prev => ({ ...prev, currentUser: userId }));
  };

  const setCurrentProfile = (profileId) => {
    setData(prev => ({ ...prev, currentProfile: profileId }));
  };

  // Computed values
  const currentProfileData = data.profiles.find(p => p.id === data.currentProfile);
  const currentProfileAccounts = data.accounts.filter(a => a.profileId === data.currentProfile);
  const currentProfileTransactions = data.transactions.filter(t => t.profileId === data.currentProfile);
  const currentProfileCategories = data.categories.filter(c => c.profileId === data.currentProfile);

  const totalBalance = currentProfileAccounts.reduce((sum, account) => sum + account.currentBalance, 0);
  const monthlyIncome = currentProfileTransactions
    .filter(t => t.type === 'income' && new Date(t.date).getMonth() === new Date().getMonth())
    .reduce((sum, t) => sum + t.amount, 0);
  const monthlyExpenses = currentProfileTransactions
    .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === new Date().getMonth())
    .reduce((sum, t) => sum + t.amount, 0);

  const value = {
    ...data,
    // Profile data
    currentProfileData,
    currentProfileAccounts,
    currentProfileTransactions,
    currentProfileCategories,
    // Actions
    addProfile,
    removeProfile,
    addAccount,
    removeAccount,
    addTransaction,
    updateTransaction,
    removeTransaction,
    addCategory,
    removeCategory,
    setCurrentUser,
    setCurrentProfile,
    // Computed values
    totalBalance,
    monthlyIncome,
    monthlyExpenses
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
