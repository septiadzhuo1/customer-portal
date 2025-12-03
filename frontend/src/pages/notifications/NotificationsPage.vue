<script setup lang="ts">
import { onMounted } from 'vue';
import { useNotificationStore } from '../../stores/notifications';
import { formatDateTime } from '../../utils/formatters';

const notificationStore = useNotificationStore();

onMounted(() => {
  notificationStore.fetchNotifications();
});
</script>

<template>
  <div class="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900">Notification Center</h1>
        <p class="text-sm text-slate-500">Track announcements and updates</p>
      </div>
      <div class="flex gap-3">
        <button class="text-sm text-brand" @click="notificationStore.fetchNotifications()">
          Refresh
        </button>
        <button class="text-sm text-slate-500" @click="notificationStore.markAllRead()">
          Mark all read
        </button>
      </div>
    </div>

    <div class="space-y-3">
      <div
        v-for="notification in notificationStore.items"
        :key="notification.id"
        class="border border-slate-200 rounded-lg p-4"
        :class="notification.read ? 'bg-white' : 'bg-brand/5 border-brand/20'"
      >
        <div class="flex items-center justify-between">
          <p class="font-semibold text-slate-900">{{ notification.title }}</p>
          <p class="text-xs text-slate-500">{{ formatDateTime(notification.createdAt) }}</p>
        </div>
        <p class="text-sm text-slate-600 mt-1">{{ notification.body }}</p>
        <button
          v-if="!notification.read"
          class="text-xs text-brand mt-2"
          @click="notificationStore.markRead([notification.id])"
        >
          Mark as read
        </button>
      </div>
    </div>
  </div>
</template>

