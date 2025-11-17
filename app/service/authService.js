import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

export const authService = {
  async login(email, senha) {
    try {
      const response = await api.post('/usuario/login', { email, senha });
      
      if (response.success) {
        await AsyncStorage.setItem('token', response.data.token);
        await AsyncStorage.setItem('usuario', JSON.stringify(response.data.usuario));
        return response;
      } else {
        throw new Error(response.message || 'Login falhou');
      }
    } catch (error) {
      throw error;
    }
  },

  async register(userData) {
    try {
      const response = await api.post('/usuario', userData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  async logout() {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('usuario');
    } catch (error) {
      throw error;
    }
  },

  async getCurrentUser() {
    try {
      const userData = await AsyncStorage.getItem('usuario');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      throw error;
    }
  },

  async getToken() {
    try {
      return await AsyncStorage.getItem('token');
    } catch (error) {
      throw error;
    }
  },

  async isAuthenticated() {
    try {
      const token = await this.getToken();
      return !!token;
    } catch (error) {
      return false;
    }
  },
};