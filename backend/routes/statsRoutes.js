import express from 'express';
import {
  getDailyStats,
  getWeeklyStats,
  getMonthlyStats,
  getMacroDistribution
} from '../controllers/statsController.js';

const router = express.Router();

router.get('/daily', getDailyStats);
router.get('/weekly', getWeeklyStats);
router.get('/monthly', getMonthlyStats);
router.get('/macros', getMacroDistribution);

export default router;