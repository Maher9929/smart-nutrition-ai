// src/services/authService.js
const API_URL = 'http://localhost:5000/api';

export const authService = {
  async login(email, password) {
    try {
      const response = await fetch(API_URL + '/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erreur de connexion');
      }

      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Erreur de connexion');
    }
  },

  async register(userData) {
    try {
      const response = await fetch(API_URL + '/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erreur d inscription');
      }

      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Erreur d inscription');
    }
  }
};
