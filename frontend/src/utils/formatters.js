// src/utils/formatters.js
// Format currency values for display
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    currencyDisplay: 'symbol',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount).replace('₹', '₹ ');
};

// Format date for display
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Get month name from date
export const getMonthName = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'long' });
};

// Generate unique months from transactions for filter chips
export const getUniqueMonths = (transactions) => {
  const months = transactions.map(t => t.month);
  return [...new Set(months)].sort((a, b) => {
    const monthOrder = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return monthOrder.indexOf(a) - monthOrder.indexOf(b);
  });
};

// Get category icon based on category name
export const getCategoryIcon = (category) => {
  const icons = {
    'Food & Dining': '🍽️',
    'Shopping': '🛍️',
    'Transportation': '🚗',
    'Entertainment': '🎬',
    'Bills & Utilities': '📱',
    'Healthcare': '🏥',
    'Travel': '✈️',
    'Education': '🎓',
    'Groceries': '🛒',
    'Other': '📦',
  };
  return icons[category] || '📦';
};