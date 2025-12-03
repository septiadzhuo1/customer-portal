import { defineStore } from 'pinia';
import api from '../api/http';
import type { Notification } from '../types';

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    items: [] as Notification[],
    unreadCount: 0,
    loading: false,
  }),
  actions: {
    async fetchNotifications() {
      this.loading = true;
      try {
        const { data } = await api.get<Notification[]>('/notifications');
        this.items = data;
        this.unreadCount = data.filter((n) => !n.read).length;
      } finally {
        this.loading = false;
      }
    },
    async markRead(ids: string[]) {
      await api.patch('/notifications/read', { ids });
      await this.fetchNotifications();
    },
    async markAllRead() {
      await api.patch('/notifications/read-all');
      await this.fetchNotifications();
    },
  },
});

