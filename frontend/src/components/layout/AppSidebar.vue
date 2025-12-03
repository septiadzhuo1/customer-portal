<script setup lang="ts">
import {
  HomeIcon,
  UserCircleIcon,
  CalendarDaysIcon,
  DocumentTextIcon,
  BellAlertIcon,
  TagIcon,
  UsersIcon,
} from '@heroicons/vue/24/outline';
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const props = defineProps<{ collapsed?: boolean }>();

const navigation = [
  { name: 'Dashboard', to: { name: 'dashboard' }, icon: HomeIcon },
  { name: 'Profile', to: { name: 'profile' }, icon: UserCircleIcon },
  { name: 'Bookings', to: { name: 'bookings' }, icon: CalendarDaysIcon },
  { name: 'Invoices', to: { name: 'invoices' }, icon: DocumentTextIcon },
  { name: 'Notifications', to: { name: 'notifications' }, icon: BellAlertIcon },
  { name: 'Promo Codes', to: { name: 'promos' }, icon: TagIcon },
  { name: 'Admin', to: { name: 'admin-users' }, icon: UsersIcon, roles: ['ADMIN'] },
];

const route = useRoute();
const auth = useAuthStore();

const filteredNav = computed(() =>
  navigation.filter((item) => !item.roles || item.roles.includes(auth.role)),
);

const isActive = (target: { name: string }) => route.name === target.name;
</script>

<template>
  <aside
    :class="[
      'bg-slate-900 text-white transition-all duration-200',
      props.collapsed ? 'w-20' : 'w-64',
    ]"
  >
    <div class="h-16 flex items-center px-6 border-b border-white/10">
      <span class="text-lg font-semibold tracking-tight">
        {{ props.collapsed ? 'CP' : 'Customer Portal' }}
      </span>
    </div>
    <nav class="px-3 py-6 space-y-1">
      <RouterLink
        v-for="item in filteredNav"
        :key="item.name"
        :to="item.to"
        class="flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-white/10"
        :class="isActive(item.to) ? 'bg-white/10 text-brand-light' : 'text-white/80'"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span v-if="!props.collapsed">{{ item.name }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

