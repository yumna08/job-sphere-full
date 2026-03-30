import { create } from 'zustand';

const normalizeAuthPayload = (data) => data?.user ?? data;
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        const user = normalizeAuthPayload(data);
        const token = data.token ?? null;

        localStorage.setItem('user', JSON.stringify(user));
        if (token) {
          localStorage.setItem('token', token);
        }

        set({ user, token });
        return { success: true, user };
      } else {
        return { success: false, message: data.message || 'Unable to sign in right now.' };
      }
    } catch (error) {
      return { success: false, message: error.message || 'Network error. Please try again.' };
    }
  },

  signup: async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        const user = normalizeAuthPayload(data);
        const token = data.token ?? null;

        localStorage.setItem('user', JSON.stringify(user));
        if (token) {
          localStorage.setItem('token', token);
        }

        set({ user, token });
        return { success: true, user };
      } else {
        return { success: false, message: data.message || 'Unable to create your account right now.' };
      }
    } catch (error) {
      return { success: false, message: error.message || 'Network error. Please try again.' };
    }
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({ user: null, token: null });
  }
}));

export default useAuthStore;
