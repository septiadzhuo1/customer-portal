import { defineStore } from 'pinia';
import api, { invalidateCache } from '../api/http';
import type { Address, User } from '../types';

interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

interface ProfilePayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatarUrl?: string;
}

const ACCESS_KEY = 'cp_access_token';
const REFRESH_KEY = 'cp_refresh_token';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    accessToken: null as string | null,
    refreshToken: null as string | null,
    isHydrated: false,
    loading: false,
    lastProfileFetch: 0,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.accessToken && state.user),
    canAttemptRefresh: (state) => Boolean(state.refreshToken),
    role: (state) => state.user?.role ?? 'CUSTOMER',
  },
  actions: {
    async hydrate() {
      if (this.isHydrated) return;
      this.accessToken = localStorage.getItem(ACCESS_KEY);
      this.refreshToken = localStorage.getItem(REFRESH_KEY);
      if (this.accessToken) {
        try {
          await this.fetchProfile();
        } catch (error) {
          this.logout();
        }
      }
      this.isHydrated = true;
    },
    setSession(payload: AuthResponse) {
      this.accessToken = payload.accessToken;
      this.refreshToken = payload.refreshToken;
      this.user = payload.user;
      this.lastProfileFetch = Date.now();
      localStorage.setItem(ACCESS_KEY, payload.accessToken);
      localStorage.setItem(REFRESH_KEY, payload.refreshToken);
    },
    async login(email: string, password: string) {
      this.loading = true;
      try {
        const { data } = await api.post<AuthResponse>('/auth/login', { email, password });
        this.setSession(data);
      } finally {
        this.loading = false;
      }
    },
    async register(payload: { email: string; password: string; firstName?: string; lastName?: string }) {
      this.loading = true;
      try {
        const { data } = await api.post<AuthResponse>('/auth/register', payload);
        this.setSession(data);
      } finally {
        this.loading = false;
      }
    },
    async forgotPassword(email: string) {
      return api.post('/auth/forgot-password', { email });
    },
    async resetPassword(token: string, newPassword: string) {
      return api.post('/auth/reset-password', { token, newPassword });
    },
    async refreshSession() {
      if (!this.refreshToken) throw new Error('No refresh token available');
      const { data } = await api.post<AuthResponse>('/auth/refresh', { token: this.refreshToken });
      this.setSession(data);
    },
    async fetchProfile(force = false) {
      // Implement caching to avoid redundant profile fetches
      const now = Date.now();
      const PROFILE_CACHE_TIME = 30 * 1000; // 30 seconds cache

      if (!force && this.lastProfileFetch && now - this.lastProfileFetch < PROFILE_CACHE_TIME) {
        return;
      }

      const { data } = await api.get<User>('/users/me');
      this.user = data;
      this.lastProfileFetch = now;
    },
    async updateProfile(payload: ProfilePayload) {
      const { data } = await api.patch<User>('/users/me', payload);
      this.user = data;
      this.lastProfileFetch = Date.now();
    },
    async changePassword(currentPassword: string, newPassword: string) {
      await api.patch('/users/me/password', { currentPassword, newPassword });
    },
    async createAddress(address: Omit<Address, 'id' | 'createdAt' | 'updatedAt'>) {
      const { data } = await api.post<User>('/users/me/addresses', address);
      // Update user optimistically instead of full refetch
      this.user = data;
      this.lastProfileFetch = Date.now();
    },
    async updateAddress(id: string, address: Partial<Address>) {
      const { data } = await api.patch<User>(`/users/me/addresses/${id}`, address);
      // Update user optimistically instead of full refetch
      this.user = data;
      this.lastProfileFetch = Date.now();
      // Invalidate address list cache if it exists
      invalidateCache('/users/me/addresses');
    },
    async deleteAddress(id: string) {
      const { data } = await api.delete<User>(`/users/me/addresses/${id}`);
      // Update user optimistically instead of full refetch
      this.user = data;
      this.lastProfileFetch = Date.now();
      // Invalidate address list cache if it exists
      invalidateCache('/users/me/addresses');
    },
    logout() {
      this.accessToken = null;
      this.refreshToken = null;
      this.user = null;
      this.lastProfileFetch = 0;
      localStorage.removeItem(ACCESS_KEY);
      localStorage.removeItem(REFRESH_KEY);
    },
  },
});

