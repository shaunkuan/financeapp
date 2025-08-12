// User types
export const USER_TYPES = {
  USER_1: 'user1',
  USER_2: 'user2'
};

// Transaction types
export const TRANSACTION_TYPES = {
  EXPENSE: 'expense',
  INCOME: 'income',
  TRANSFER: 'transfer',
  INVESTMENT: 'investment'
};

// Account types
export const ACCOUNT_TYPES = {
  CASH: 'cash',
  BANK: 'bank',
  INVESTMENT: 'investment',
  CREDIT: 'credit'
};

// Category types
export const CATEGORY_TYPES = {
  EXPENSE: 'expense',
  INCOME: 'income'
};

// Profile access types
export const PROFILE_ACCESS_TYPES = {
  OWNER: 'owner',
  CONTRIBUTOR: 'contributor',
  VIEWER: 'viewer'
};

// Default categories
export const DEFAULT_CATEGORIES = {
  expense: [
    { id: 'food', name: 'Food & Dining', color: '#ef4444' },
    { id: 'transport', name: 'Transportation', color: '#f59e0b' },
    { id: 'shopping', name: 'Shopping', color: '#8b5cf6' },
    { id: 'entertainment', name: 'Entertainment', color: '#ec4899' },
    { id: 'health', name: 'Healthcare', color: '#10b981' },
    { id: 'utilities', name: 'Utilities', color: '#06b6d4' },
    { id: 'housing', name: 'Housing', color: '#84cc16' },
    { id: 'other', name: 'Other', color: '#6b7280' }
  ],
  income: [
    { id: 'salary', name: 'Salary', color: '#22c55e' },
    { id: 'freelance', name: 'Freelance', color: '#3b82f6' },
    { id: 'investment', name: 'Investment', color: '#f59e0b' },
    { id: 'other', name: 'Other', color: '#6b7280' }
  ]
};

// Data structures
export const createUser = (id, name, email) => ({
  id,
  name,
  email,
  createdAt: new Date().toISOString()
});

export const createProfile = (id, name, description = '', ownerId, isShared = false) => ({
  id,
  name,
  description,
  ownerId,
  isShared,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

export const createProfileAccess = (profileId, userId, accessType = PROFILE_ACCESS_TYPES.VIEWER) => ({
  profileId,
  userId,
  accessType,
  createdAt: new Date().toISOString()
});

export const createAccount = (id, name, type, initialBalance = 0, profileId, userIds = []) => ({
  id,
  name,
  type,
  initialBalance,
  currentBalance: initialBalance,
  profileId,
  userIds,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

export const createTransaction = (id, userId, amount, type, category, accountId, profileId, date = new Date(), notes = '', fromAccountId = null, toAccountId = null) => ({
  id,
  userId,
  amount: parseFloat(amount),
  type,
  category,
  accountId,
  profileId,
  fromAccountId,
  toAccountId,
  date: new Date(date).toISOString(),
  notes,
  createdAt: new Date().toISOString()
});

export const createCategory = (id, name, type, color = '#6b7280', profileId) => ({
  id,
  name,
  type,
  color,
  profileId,
  createdAt: new Date().toISOString()
});

export const createBookmark = (id, userId, label, amount, category, accountId, profileId, notes = '') => ({
  id,
  userId,
  label,
  amount: parseFloat(amount),
  category,
  accountId,
  profileId,
  notes,
  createdAt: new Date().toISOString()
});

// Utility functions
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatTime = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export const getTransactionColor = (type) => {
  switch (type) {
    case TRANSACTION_TYPES.EXPENSE:
      return 'text-danger-600';
    case TRANSACTION_TYPES.INCOME:
      return 'text-success-600';
    case TRANSACTION_TYPES.TRANSFER:
      return 'text-primary-600';
    case TRANSACTION_TYPES.INVESTMENT:
      return 'text-warning-600';
    default:
      return 'text-gray-600';
  }
};

export const getTransactionIcon = (type) => {
  switch (type) {
    case TRANSACTION_TYPES.EXPENSE:
      return 'ArrowDown';
    case TRANSACTION_TYPES.INCOME:
      return 'ArrowUp';
    case TRANSACTION_TYPES.TRANSFER:
      return 'ArrowRightLeft';
    case TRANSACTION_TYPES.INVESTMENT:
      return 'TrendingUp';
    default:
      return 'DollarSign';
  }
};

export const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};
