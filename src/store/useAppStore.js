import { create } from 'zustand';

const API_BASE = 'http://localhost:5000/api';

export const useAppStore = create((set, get) => ({
  // Shared State
  user: JSON.parse(localStorage.getItem('apex_user')) || null,
  token: localStorage.getItem('apex_token') || null,
  tasks: [],
  isLoading: false,
  toast: null, // { message, type: 'success' | 'error' }

  // Actions: Toast Notifications
  showToast: (message, type = 'success') => {
    set({ toast: { message, type } });
    setTimeout(() => set({ toast: null }), 3500);
  },

  // Feature 1 Refactor: Global Auth Actions
  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      localStorage.setItem('apex_token', data.token);
      localStorage.setItem('apex_user', JSON.stringify({ email: data.email }));
      set({ user: { email: data.email }, token: data.token });
      get().showToast('Welcome back!', 'success');
      get().fetchTasks();
    } catch (err) {
      get().showToast(err.message, 'error');
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => {
    localStorage.removeItem('apex_token');
    localStorage.removeItem('apex_user');
    set({ user: null, token: null, tasks: [] });
    get().showToast('Logged out successfully', 'success');
  },

  // Feature 2 Refactor: Global Data Fetching & Task Actions
  fetchTasks: async () => {
    const { token } = get();
    if (!token) return;
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      set({ tasks: data });
    } catch (err) {
      get().showToast('Failed to sync tasks', 'error');
    } finally {
      set({ isLoading: false });
    }
  },

  addTask: async (title) => {
    const { token, tasks } = get();
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title }),
      });
      const newTask = await res.json();
      set({ tasks: [newTask, ...tasks] });
      get().showToast('Task added!', 'success');
    } catch (err) {
      get().showToast('Failed to add task', 'error');
    }
  },
}));