import Meal from '../models/Meal.js';
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subDays, format } from 'date-fns';

// 📊 Statistiques quotidiennes
export const getDailyStats = async (req, res) => {
  try {
    const today = new Date();
    const start = startOfDay(today);
    const end = endOfDay(today);

    const meals = await Meal.find({
      createdAt: { $gte: start, $lte: end }
    });

    const stats = calculateStats(meals);
    
    res.json({
      message: "Statistiques quotidiennes récupérées",
      period: 'daily',
      date: today.toISOString().split('T')[0],
      ...stats
    });
  } catch (error) {
    console.error('❌ Erreur stats quotidiennes:', error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// 📈 Statistiques hebdomadaires
export const getWeeklyStats = async (req, res) => {
  try {
    const today = new Date();
    const start = startOfWeek(today, { weekStartsOn: 1 }); // Lundi
    const end = endOfWeek(today, { weekStartsOn: 1 });

    const meals = await Meal.find({
      createdAt: { $gte: start, $lte: end }
    });

    // Grouper par jour
    const dailyStats = {};
    meals.forEach(meal => {
      const day = format(meal.createdAt, 'yyyy-MM-dd');
      if (!dailyStats[day]) {
        dailyStats[day] = [];
      }
      dailyStats[day].push(meal);
    });

    const weeklyData = Object.entries(dailyStats).map(([date, dayMeals]) => {
      const stats = calculateStats(dayMeals);
      return {
        date,
        day: format(new Date(date), 'EEE'),
        ...stats
      };
    });

    // Remplir les jours manquants
    const fullWeek = [];
    for (let i = 0; i < 7; i++) {
      const date = format(subDays(today, i), 'yyyy-MM-dd');
      const existing = weeklyData.find(item => item.date === date);
      fullWeek.unshift(existing || {
        date,
        day: format(new Date(date), 'EEE'),
        totalCalories: 0,
        totalProteins: 0,
        totalCarbs: 0,
        totalFats: 0,
        mealCount: 0
      });
    }

    const totalStats = calculateStats(meals);

    res.json({
      message: "Statistiques hebdomadaires récupérées",
      period: 'weekly',
      startDate: start,
      endDate: end,
      dailyData: fullWeek,
      totals: totalStats
    });
  } catch (error) {
    console.error('❌ Erreur stats hebdomadaires:', error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// 📅 Statistiques mensuelles
export const getMonthlyStats = async (req, res) => {
  try {
    const today = new Date();
    const start = startOfMonth(today);
    const end = endOfMonth(today);

    const meals = await Meal.find({
      createdAt: { $gte: start, $lte: end }
    });

    // Grouper par semaine
    const weeklyStats = {};
    meals.forEach(meal => {
      const week = format(meal.createdAt, "'Semaine' w");
      if (!weeklyStats[week]) {
        weeklyStats[week] = [];
      }
      weeklyStats[week].push(meal);
    });

    const monthlyData = Object.entries(weeklyStats).map(([week, weekMeals]) => {
      const stats = calculateStats(weekMeals);
      return {
        week,
        ...stats
      };
    });

    const totalStats = calculateStats(meals);

    res.json({
      message: "Statistiques mensuelles récupérées",
      period: 'monthly',
      startDate: start,
      endDate: end,
      weeklyData: monthlyData,
      totals: totalStats
    });
  } catch (error) {
    console.error('❌ Erreur stats mensuelles:', error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// 🥗 Distribution des macros
export const getMacroDistribution = async (req, res) => {
  try {
    const today = new Date();
    const start = startOfDay(today);
    const end = endOfDay(today);

    const meals = await Meal.find({
      createdAt: { $gte: start, $lte: end }
    });

    const totalCalories = meals.reduce((sum, meal) => sum + meal.totalCalories, 0);
    const totalProteins = meals.reduce((sum, meal) => sum + meal.totalProteins, 0);
    const totalCarbs = meals.reduce((sum, meal) => sum + meal.totalCarbs, 0);
    const totalFats = meals.reduce((sum, meal) => sum + meal.totalFats, 0);

    // Conversion des macros en calories (1g protéine = 4 cal, 1g glucide = 4 cal, 1g lipide = 9 cal)
    const proteinCalories = totalProteins * 4;
    const carbCalories = totalCarbs * 4;
    const fatCalories = totalFats * 9;

    const distribution = [
      { name: 'Protéines', value: Math.round((proteinCalories / totalCalories) * 100) || 0, calories: proteinCalories, grams: totalProteins },
      { name: 'Glucides', value: Math.round((carbCalories / totalCalories) * 100) || 0, calories: carbCalories, grams: totalCarbs },
      { name: 'Lipides', value: Math.round((fatCalories / totalCalories) * 100) || 0, calories: fatCalories, grams: totalFats }
    ];

    res.json({
      message: "Distribution des macros récupérée",
      distribution,
      totals: {
        calories: totalCalories,
        proteins: totalProteins,
        carbs: totalCarbs,
        fats: totalFats
      }
    });
  } catch (error) {
    console.error('❌ Erreur distribution macros:', error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// 🧮 Fonction utilitaire pour calculer les stats
const calculateStats = (meals) => {
  const totalCalories = meals.reduce((sum, meal) => sum + meal.totalCalories, 0);
  const totalProteins = meals.reduce((sum, meal) => sum + meal.totalProteins, 0);
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.totalCarbs, 0);
  const totalFats = meals.reduce((sum, meal) => sum + meal.totalFats, 0);
  const mealCount = meals.length;

  return {
    totalCalories,
    totalProteins,
    totalCarbs,
    totalFats,
    mealCount,
    averageCaloriesPerMeal: mealCount > 0 ? Math.round(totalCalories / mealCount) : 0
  };
};