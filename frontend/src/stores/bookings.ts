import { defineStore } from 'pinia';
import api from '../api/http';
import type { Booking, PaginatedResponse } from '../types';

interface Filters {
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
}

export const useBookingStore = defineStore('bookings', {
  state: () => ({
    items: [] as Booking[],
    total: 0,
    page: 1,
    limit: 10,
    loading: false,
    current: null as Booking | null,
    filters: {} as Filters,
  }),
  actions: {
    async fetchBookings(overrides: Filters = {}) {
      this.loading = true;
      try {
        const params = {
          ...this.filters,
          ...overrides,
          page: overrides.page ?? this.page,
          limit: overrides.limit ?? this.limit,
        };
        const { data } = await api.get<PaginatedResponse<Booking>>('/bookings', { params });
        this.items = data.data;
        this.total = data.meta.total;
        this.page = data.meta.page;
        this.limit = data.meta.limit;
        this.filters = params;
      } finally {
        this.loading = false;
      }
    },
    async fetchBooking(id: string) {
      const { data } = await api.get<Booking>(`/bookings/${id}`);
      this.current = data;
      return data;
    },
    async createBooking(payload: {
      title: string;
      description?: string;
      startsAt: string;
      endsAt: string;
      total: number;
      promoCode?: string;
    }) {
      await api.post('/bookings', payload);
      await this.fetchBookings();
    },
    async cancelBooking(id: string, reason?: string) {
      await api.post(`/bookings/${id}/cancel`, { reason });
      await this.fetchBookings();
      if (this.current?.id === id) {
        await this.fetchBooking(id);
      }
    },
  },
});

