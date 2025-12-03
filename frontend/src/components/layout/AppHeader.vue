<script setup lang="ts">
import { BellIcon, Bars3Icon, ArrowRightOnRectangleIcon } from '@heroicons/vue/24/outline';
import { onMounted } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useNotificationStore } from '../../stores/notifications';

const emit = defineEmits<{ toggleSidebar: [] }>();
const auth = useAuthStore();
const notifications = useNotificationStore();

onMounted(() => {
  if (auth.isAuthenticated) {
    notifications.fetchNotifications();
  }
});

const logout = () => auth.logout();
</script>

<template>
  <header class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4">
    <div class="flex items-center gap-3">
      <button
        class="p-2 rounded-lg border border-slate-200 hover:bg-slate-100"
        @click="emit('toggleSidebar')"
      >
        <Bars3Icon class="w-5 h-5" />
      </button>
      <div>
        <p class="text-sm text-slate-500">Logged in as</p>
        <p class="font-medium text-slate-900">
          {{ auth.user?.profile?.firstName ?? auth.user?.email }}
        </p>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <RouterLink
        :to="{ name: 'notifications' }"
        class="relative p-2 rounded-full hover:bg-slate-100"
      >
        <BellIcon class="w-6 h-6 text-slate-600" />
        <span
          v-if="notifications.unreadCount"
          class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand text-white text-[10px] flex items-center justify-center"
        >
          {{ notifications.unreadCount }}
        </span>
      </RouterLink>
      <button
        class="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-sm"
        @click="logout"
      >
        <ArrowRightOnRectangleIcon class="w-4 h-4" />
        Logout
      </button>
    </div>
  </header>
</template>

