import prisma from '../config/prisma.js';
import mlService from '../ml/mlService.js';
import { extractMonthFromDate, sanitizeInput } from '../utils/parseStatement.js';

export const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    // Hardcoded sample transactions (as specified in requirements)
    const sampleTransactions = [
  // February
  { crdr: "DR", date: "2025-02-14", time: "19:30", text: "Valentine's Dinner ₹2500", amount: 2500, email: req.user.email },
  { crdr: "DR", date: "2025-02-15", time: "10:00", text: "Flowers for Valentine ₹1200", amount: 1200, email: req.user.email },
  
  // March
  { crdr: "DR", date: "2025-03-08", time: "14:00", text: "Women's Day Shopping ₹3500", amount: 3500, email: req.user.email },
  { crdr: "DR", date: "2025-03-15", time: "11:30", text: "Holi Colors and Sweets ₹800", amount: 800, email: req.user.email },
  
  // April
  { crdr: "DR", date: "2025-04-14", time: "08:00", text: "Summer Clothes Shopping ₹4200", amount: 4200, email: req.user.email },
  { crdr: "DR", date: "2025-04-20", time: "16:30", text: "AC Service Bill ₹1500", amount: 1500, email: req.user.email },
  
  // May
  { crdr: "DR", date: "2025-05-01", time: "12:00", text: "Labour Day Movie ₹600", amount: 600, email: req.user.email },
  { crdr: "DR", date: "2025-05-15", time: "09:00", text: "Summer Vacation Flight ₹8500", amount: 8500, email: req.user.email },
  
  // June
  { crdr: "DR", date: "2025-06-05", time: "18:00", text: "Monsoon Raincoat ₹1200", amount: 1200, email: req.user.email },
  { crdr: "DR", date: "2025-06-21", time: "19:30", text: "Yoga Classes ₹3000", amount: 3000, email: req.user.email },
  
  // July
  { crdr: "DR", date: "2025-07-04", time: "20:00", text: "Independence Day Party ₹1800", amount: 1800, email: req.user.email },
  { crdr: "DR", date: "2025-07-15", time: "14:00", text: "Monsoon Healthcare ₹900", amount: 900, email: req.user.email },
  
  // Income across months
  { crdr: "CR", date: "2025-02-01", time: "09:00", text: "Salary Credit ₹75000", amount: 75000, email: req.user.email },
  { crdr: "CR", date: "2025-03-01", time: "09:00", text: "Salary Credit ₹75000", amount: 75000, email: req.user.email },
  { crdr: "CR", date: "2025-04-01", time: "09:00", text: "Salary Credit ₹78000", amount: 78000, email: req.user.email },
  { crdr: "CR", date: "2025-05-01", time: "09:00", text: "Salary Credit ₹78000", amount: 78000, email: req.user.email },
  { crdr: "CR", date: "2025-06-01", time: "09:00", text: "Salary Credit ₹78000", amount: 78000, email: req.user.email },
  { crdr: "CR", date: "2025-07-01", time: "09:00", text: "Salary Credit ₹80000", amount: 80000, email: req.user.email },

  // August
  { crdr: "DR", date: "2025-08-15", time: "10:00", text: "Independence Day Shopping ₹2500", amount: 2500, email: req.user.email },
  { crdr: "DR", date: "2025-08-20", time: "18:30", text: "Rakhi Gift ₹1800", amount: 1800, email: req.user.email },
  { crdr: "DR", date: "2025-08-25", time: "14:00", text: "Online Course Fee ₹12000", amount: 12000, email: req.user.email },
  
  // September
  { crdr: "DR", date: "2025-09-05", time: "19:00", text: "Teacher's Day Gift ₹600", amount: 600, email: req.user.email },
  { crdr: "DR", date: "2025-09-15", time: "11:30", text: "Ganesh Chaturthi Celebration ₹3500", amount: 3500, email: req.user.email },
  { crdr: "DR", date: "2025-09-25", time: "16:00", text: "Amazon Shopping ₹4500", amount: 4500, email: req.user.email },
  
  // October
  { crdr: "DR", date: "2025-10-02", time: "20:00", text: "Gandhi Jayanti Movie ₹500", amount: 500, email: req.user.email },
  { crdr: "DR", date: "2025-10-12", time: "18:30", text: "Dussehra Dinner ₹2200", amount: 2200, email: req.user.email },
  { crdr: "DR", date: "2025-10-22", time: "09:00", text: "Diwali Shopping ₹8000", amount: 8000, email: req.user.email },
  { crdr: "DR", date: "2025-10-28", time: "19:30", text: "Diwali Party Expenses ₹3500", amount: 3500, email: req.user.email },
  
  // Regular expenses
  { crdr: "DR", date: "2025-08-10", time: "12:30", text: "Lunch at Office Cafe ₹350", amount: 350, email: req.user.email },
  { crdr: "DR", date: "2025-09-08", time: "08:15", text: "Coffee - Starbucks ₹450", amount: 450, email: req.user.email },
  { crdr: "DR", date: "2025-10-05", time: "17:45", text: "Groceries - BigBasket ₹2800", amount: 2800, email: req.user.email },
  { crdr: "DR", date: "2025-08-25", time: "07:30", text: "Fuel - Petrol ₹1800", amount: 1800, email: req.user.email },
  { crdr: "DR", date: "2025-09-15", time: "18:00", text: "Electricity Bill ₹2200", amount: 2200, email: req.user.email },
  { crdr: "DR", date: "2025-10-10", time: "15:30", text: "Internet Bill ₹899", amount: 899, email: req.user.email },
  
  // Income
  { crdr: "CR", date: "2025-08-01", time: "09:00", text: "Salary Credit ₹80000", amount: 80000, email: req.user.email },
  { crdr: "CR", date: "2025-09-01", time: "09:00", text: "Salary Credit ₹80000", amount: 80000, email: req.user.email },
  { crdr: "CR", date: "2025-10-01", time: "09:00", text: "Salary Credit ₹82000", amount: 82000, email: req.user.email },
  { crdr: "CR", date: "2025-10-15", time: "14:00", text: "Festival Bonus ₹15000", amount: 15000, email: req.user.email },

  { crdr: "DR", date: "2025-11-01", time: "08:30", text: "Coffee - Starbucks ₹450", amount: 450, email: req.user.email },
  { crdr: "DR", date: "2025-11-02", time: "12:00", text: "Lunch - Restaurant ₹650", amount: 650, email: req.user.email },
  { crdr: "DR", date: "2025-11-03", time: "18:00", text: "Uber Ride ₹320", amount: 320, email: req.user.email },
  { crdr: "DR", date: "2025-11-04", time: "19:30", text: "Movie Tickets ₹800", amount: 800, email: req.user.email },
  { crdr: "DR", date: "2025-11-05", time: "16:45", text: "Amazon Shopping ₹3500", amount: 3500, email: req.user.email },
  { crdr: "DR", date: "2025-11-06", time: "14:00", text: "Doctor Consultation ₹1200", amount: 1200, email: req.user.email },
  { crdr: "DR", date: "2025-11-07", time: "17:30", text: "Groceries - Vegetables ₹950", amount: 950, email: req.user.email },
  { crdr: "DR", date: "2025-11-08", time: "09:15", text: "Fuel - Petrol ₹1500", amount: 1500, email: req.user.email },
  { crdr: "DR", date: "2025-11-09", time: "20:00", text: "Dinner - Italian ₹1800", amount: 1800, email: req.user.email },
  { crdr: "DR", date: "2025-11-10", time: "11:30", text: "Mobile Recharge ₹299", amount: 299, email: req.user.email },
  { crdr: "DR", date: "2025-11-11", time: "13:00", text: "Lunch - Cafe ₹420", amount: 420, email: req.user.email },
  { crdr: "DR", date: "2025-11-12", time: "15:30", text: "Book Store ₹1200", amount: 1200, email: req.user.email },
  { crdr: "DR", date: "2025-11-13", time: "18:45", text: "Gym Membership ₹2000", amount: 2000, email: req.user.email },
  { crdr: "DR", date: "2025-11-14", time: "19:00", text: "Electricity Bill ₹1850", amount: 1850, email: req.user.email },
  { crdr: "CR", date: "2025-11-01", time: "09:00", text: "Salary Credit ₹82000", amount: 82000, email: req.user.email }
];

    // Process transactions through ML service first
    const processedTransactions = await mlService.processTransactions(sampleTransactions);

    // Add month to each processed transaction
    const transactionsWithMonth = processedTransactions.map(transaction => ({
      ...transaction,
      month: extractMonthFromDate(transaction.date)
    }));

    // Save transactions to database
    const transactionPromises = transactionsWithMonth.map(async (transaction) => {
      return prisma.transaction.create({
        data: {
          userId: req.user.id,
          date: sanitizeInput(transaction.date),
          time: sanitizeInput(transaction.time),
          text: sanitizeInput(transaction.text),
          amount: parseFloat(transaction.amount),
          crdr: sanitizeInput(transaction.crdr),
          category: sanitizeInput(transaction.category),
          month: transaction.month
        }
      });
    });

    await Promise.all(transactionPromises);

    res.json({
      success: true,
      message: 'Transactions processed successfully',
      count: processedTransactions.length
    });

  } catch (error) {
    next(error);
  }
};