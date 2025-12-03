import { defineStore } from 'pinia';
import api from '../api/http';
import type { Invoice, PaginatedResponse } from '../types';

export const useInvoiceStore = defineStore('invoices', {
  state: () => ({
    items: [] as Invoice[],
    page: 1,
    limit: 10,
    total: 0,
    loading: false,
  }),
  actions: {
    async fetchInvoices(page = 1) {
      this.loading = true;
      try {
        const { data } = await api.get<PaginatedResponse<Invoice>>('/invoices', {
          params: { page, limit: this.limit },
        });
        this.items = data.data;
        this.total = data.meta.total;
        this.page = data.meta.page;
        this.limit = data.meta.limit;
      } finally {
        this.loading = false;
      }
    },
    async downloadInvoice(id: string) {
      const { data } = await api.get<{ filename: string; base64: string; mimeType: string }>(
        `/invoices/${id}/download`,
      );
      const link = document.createElement('a');
      link.href = `data:${data.mimeType};base64,${data.base64}`;
      link.download = data.filename;
      link.click();
    },
  },
});

