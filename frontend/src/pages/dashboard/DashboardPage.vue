<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { ArrowPathIcon, PlusCircleIcon } from '@heroicons/vue/24/outline';
import StatCard from '../../components/common/StatCard.vue';
import StatusBadge from '../../components/common/StatusBadge.vue';
import { useBookingStore } from '../../stores/bookings';
import { useInvoiceStore } from '../../stores/invoices';
import { useNotificationStore } from '../../stores/notifications';
import { formatCurrency, formatDate } from '../../utils/formatters';

const bookingStore = useBookingStore();
const invoiceStore = useInvoiceStore();
const notificationStore = useNotificationStore();

onMounted(() => {
  bookingStore.fetchBookings({ limit: 5 });
  invoiceStore.fetchInvoices(1);
  notificationStore.fetchNotifications();
});

const statCards = computed(() => [
  {
    label: 'Bookings',
    value: bookingStore.total.toString(),
    trend: `${bookingStore.items.slice(0, 3).length} active this week`,
    icon: ArrowPathIcon,
  },
  {
    label: 'Invoices',
    value: invoiceStore.total.toString(),
    trend: `${invoiceStore.items.filter((i) => i.status !== 'PAID').length} outstanding`,
    icon: PlusCircleIcon,
  },
  {
    label: 'Notifications',
    value: notificationStore.items.length.toString(),
    trend: `${notificationStore.unreadCount} unread`,
    icon: ArrowPathIcon,
  },
]);
</script>

<template>
  <div class="space-y-8">
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard
        v-for="card in statCards"
        :key="card.label"
        :label="card.label"
        :value="card.value"
        :trend="card.trend"
        :icon="card.icon"
      />
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-slate-900">Recent bookings</h2>
          <RouterLink :to="{ name: 'bookings' }" class="text-sm text-brand">View all</RouterLink>
        </div>
        <div class="space-y-4" v-if="bookingStore.items.length">
          <div
            v-for="booking in bookingStore.items.slice(0, 5)"
            :key="booking.id"
            class="flex items-start justify-between border border-slate-100 rounded-lg p-4"
          >
            <div>
              <p class="font-medium text-slate-900">{{ booking.title }}</p>
              <p class="text-sm text-slate-500">
                {{ formatDate(booking.startsAt) }} • {{ booking.reference }}
              </p>
            </div>
            <div class="text-right">
              <StatusBadge :status="booking.status" />
              <p class="text-sm text-slate-600 mt-2">{{ formatCurrency(booking.total) }}</p>
            </div>
          </div>
        </div>
        <p v-else class="text-sm text-slate-500">No bookings yet.</p>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-slate-900">Invoices</h2>
          <RouterLink :to="{ name: 'invoices' }" class="text-sm text-brand">View all</RouterLink>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-slate-500">
              <th class="py-2">Number</th>
              <th class="py-2">Amount</th>
              <th class="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="invoice in invoiceStore.items.slice(0, 5)" :key="invoice.id" class="border-t">
              <td class="py-3 font-medium text-slate-900">{{ invoice.number }}</td>
              <td class="py-3">{{ formatCurrency(invoice.amount) }}</td>
              <td class="py-3">
                <StatusBadge :status="invoice.status" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

