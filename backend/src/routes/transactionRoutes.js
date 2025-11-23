import express from 'express';
import { 
  getAllTransactions, 
  getTransactionsByMonth, 
  getTransactionsByCategory 
} from '../controllers/transactionController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes are protected
router.use(authMiddleware);

router.get('/all', getAllTransactions);
router.get('/month/:month', getTransactionsByMonth);
router.get('/category/:category', getTransactionsByCategory);

export default router;