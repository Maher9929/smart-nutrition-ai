import { api } from './api.js';

export const productService = {
  async getAllProducts() {
    const response = await api.get('/api/products');
    return response.data;
  },

  async searchProducts(query) {
    const response = await api.get('/api/products/search?q=' + query);
    return response.data;
  },

  async createProduct(productData) {
    const response = await api.post('/api/products', productData);
    return response.data;
  },

  async getProductById(id) {
    const response = await api.get('/api/products/' + id);
    return response.data;
  }
};
