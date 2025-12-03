import React, { useState, useEffect } from 'react';
import { mealService } from '../services/mealService';

const MealList = ({ refreshTrigger, onMealsLoaded }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMeals = async () => {
    try {
      setLoading(true);
      const mealsData = await mealService.getAllMeals();
      setMeals(mealsData);
      if (onMealsLoaded) {
        onMealsLoaded(mealsData);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des repas:', error);
      alert('Erreur lors du chargement des repas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMeals();
  }, [refreshTrigger]); // Se recharge quand refreshTrigger change

  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Chargement des repas...</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>📋 Liste de vos repas ({meals.length})</h2>
      <button 
        onClick={loadMeals}
        style={{ 
          marginBottom: '20px', 
          padding: '8px 16px', 
          backgroundColor: '#2196F3', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        🔄 Actualiser
      </button>
      
      {meals.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>Aucun repas enregistré pour le moment.</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {meals.map((meal) => (
            <div 
              key={meal._id} 
              style={{ 
                border: '1px solid #ddd', 
                borderRadius: '8px', 
                padding: '15px',
                backgroundColor: '#f9f9f9'
              }}
            >
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{meal.title}</h3>
              <p style={{ margin: '0 0 10px 0', color: '#666' }}>{meal.description}</p>
              <div style={{ display: 'flex', gap: '15px', fontSize: '14px', flexWrap: 'wrap' }}>
                {meal.calories > 0 && <span>🔥 {meal.calories} cal</span>}
                {meal.protein > 0 && <span>💪 {meal.protein}g protéines</span>}
                {meal.carbs > 0 && <span>🌾 {meal.carbs}g glucides</span>}
                {meal.fat > 0 && <span>🥑 {meal.fat}g lipides</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MealList;
