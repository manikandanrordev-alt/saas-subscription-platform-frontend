import { create } from 'zustand';
import { MOCK_USERS } from '../mocks/fixtures';
import apiClient from '../api/client';

// Access token is stored in memory only (never in localStorage/sessionStorage)
export const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: null,
  isInitializing: true,
  isMockMode: import.meta.env.VITE_MOCK_MODE === 'true',

  restoreSession: async () => {
    if (get().isMockMode) {
      set({ isInitializing: false });
      return;
    }
    try {
      const { data } = await apiClient.post('/auth/refresh');
      set({ user: data.data.user, accessToken: data.data.accessToken, isInitializing: false });
    } catch {
      set({ user: null, accessToken: null, isInitializing: false });
    }
  },

  loginMock: (role = 'customer') => {
    const user = MOCK_USERS[role] || MOCK_USERS.customer;
    set({ user, accessToken: `mock-jwt-${role}` });
    return user;
  },

  login: async ({ email, password }) => {
    if (get().isMockMode) {
      return get().loginMock(email.includes('admin') ? 'admin' : 'customer');
    }
    const { data } = await apiClient.post('/auth/login', { email, password });
    set({ user: data.data.user, accessToken: data.data.accessToken });
    return data.data.user;
  },

  register: async ({ name, email, password }) => {
    if (get().isMockMode) {
      return get().loginMock('customer');
    }
    const { data } = await apiClient.post('/auth/register', { name, email, password });
    return data.data.user;
  },

  setSession: (user, accessToken) => set({ user, accessToken }),

  logout: async () => {
    if (!get().isMockMode) {
      try {
        await apiClient.post('/auth/logout');
      } catch {
        // Ignore network errors on logout
      }
    }
    set({ user: null, accessToken: null });
  },
}));
