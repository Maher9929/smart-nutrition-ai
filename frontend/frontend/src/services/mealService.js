import { api } from './api.js';

export const mealService = {
  async getAllMeals() {
    const response = await api.get('/api/meals');
    return response.data;
  },

  async createMeal(mealData) {
    const response = await api.post('/api/meals', mealData);
    return response.data;
  },

  async analyzeMeal(imageFile) {
    const formData = new FormData();
    formData.append('image', imageFile);
    
    const response = await api.post('/api/meals/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async getMealById(id) {
    const response = await api.get('/api/meals/' + id);
    return response.data;
  }
};
