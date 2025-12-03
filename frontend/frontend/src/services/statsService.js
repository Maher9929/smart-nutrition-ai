import { api } from './api.js';

export const statsService = {
  async getDailyStats() {
    const response = await api.get('/api/stats/daily');
    return response.data;
  },

  async getWeeklyStats() {
    const response = await api.get('/api/stats/weekly');
    return response.data;
  },

  async getMonthlyStats() {
    const response = await api.get('/api/stats/monthly');
    return response.data;
  },

  async getMacroDistribution() {
    const response = await api.get('/api/stats/macros');
    return response.data;
  }
};