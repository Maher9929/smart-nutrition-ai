import express from 'express';
import {
  getAllMeals,
  createMeal,
  analyzeMeal,
  getMealById
} from '../controllers/mealController.js';

const router = express.Router();

router.get('/', getAllMeals);
router.post('/', createMeal);
router.post('/analyze', analyzeMeal);
router.get('/:id', getMealById);

export default router;