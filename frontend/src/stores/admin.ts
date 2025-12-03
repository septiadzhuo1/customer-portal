import { defineStore } from 'pinia';
import api from '../api/http';
import type { PaginatedResponse, Role, User } from '../types';

export const useAdminStore = defineStore('admin', {
  state: () => ({
    users: [] as User[],
    total: 0,
    page: 1,
    limit: 10,
    search: '',
    loading: false,
  }),
  actions: {
    async fetchUsers(page = 1, search = '') {
      this.loading = true;
      try {
        const { data } = await api.get<PaginatedResponse<User>>('/admin/users', {
          params: { page, search, limit: this.limit },
        });
        this.users = data.data;
        this.total = data.meta.total;
        this.page = data.meta.page;
        this.limit = data.meta.limit;
        this.search = search;
      } finally {
        this.loading = false;
      }
    },
    async updateUser(id: string, payload: { role?: Role; isActive?: boolean }) {
      await api.patch(`/admin/users/${id}`, payload);
      await this.fetchUsers(this.page, this.search);
    },
    async createPromo(payload: {
      code: string;
      description?: string;
      discountType: 'PERCENT' | 'AMOUNT';
      discountValue: number;
      maxRedeem?: number;
      startsAt?: string;
      endsAt?: string;
      isActive?: boolean;
    }) {
      await api.post('/admin/promos', payload);
    },
  },
});

