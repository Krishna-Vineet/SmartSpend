// Utility to extract month name from YYYY-MM-DD format
export const extractMonthFromDate = (dateString) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  try {
    // Extract month part (MM) from YYYY-MM-DD format (1-based index)
    const monthIndex = parseInt(dateString.split('-')[1], 10) - 1;
    return months[monthIndex] || months[new Date().getMonth()];
  } catch (error) {
    return months[new Date().getMonth()];
  }
};

// Sanitize input data
export const sanitizeInput = (data) => {
  if (typeof data === 'string') {
    return data.trim();
  }
  return data;
};