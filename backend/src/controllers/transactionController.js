import prisma from '../config/prisma.js';

export const getAllTransactions = async (req, res, next) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: req.user.id
      },
      select: {
        id: true,
        date: true,
        time: true,
        category: true,
        text: true,
        crdr: true,
        amount: true,
        month: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json({
      success: true,
      transactions
    });

  } catch (error) {
    next(error);
  }
};

export const getTransactionsByMonth = async (req, res, next) => {
  try {
    const { month } = req.params;

    const transactions = await prisma.transaction.findMany({
      where: {
        userId: req.user.id,
        month: month
      },
      select: {
        id: true,
        date: true,
        time: true,
        category: true,
        text: true,
        crdr: true,
        amount: true,
        month: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json({
      success: true,
      transactions
    });

  } catch (error) {
    next(error);
  }
};

export const getTransactionsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;

    const transactions = await prisma.transaction.findMany({
      where: {
        userId: req.user.id,
        category: category
      },
      select: {
        id: true,
        date: true,
        time: true,
        category: true,
        text: true,
        crdr: true,
        amount: true,
        month: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json({
      success: true,
      transactions
    });

  } catch (error) {
    next(error);
  }
};