<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useBookingStore } from '../../stores/bookings';
import StatusBadge from '../../components/common/StatusBadge.vue';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { RouterLink } from 'vue-router';

const bookingStore = useBookingStore();
const router = useRouter();

const filters = ref({
  status: '',
  dateFrom: '',
  dateTo: '',
});

const applyFilters = () => {
  bookingStore.fetchBookings({
    status: filters.value.status || undefined,
    dateFrom: filters.value.dateFrom || undefined,
    dateTo: filters.value.dateTo || undefined,
    page: 1,
  });
};

onMounted(() => {
  bookingStore.fetchBookings();
});
</script>

<template>
  <div class="space-y-6">
    <div class="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
      <div class="flex items-center justify-between">
      <h1 class="text-xl font-semibold text-slate-900">Bookings</h1>
        <RouterLink :to="{ name: 'create-booking' }" class="text-sm text-brand">Create booking</RouterLink>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <label class="text-sm text-slate-600">
          Status
          <select v-model="filters.status" class="mt-1 w-full rounded-lg border-slate-300">
            <option value="">All</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </label>
        <label class="text-sm text-slate-600">
          From
          <input v-model="filters.dateFrom" type="date" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          To
          <input v-model="filters.dateTo" type="date" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <button class="mt-6 px-4 py-2 bg-brand text-white rounded-lg" @click="applyFilters">
          Apply
        </button>
      </div>
    </div>

    <div class="bg-white rounded-xl border border-slate-200 p-4">
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-500 border-b">
            <th class="py-3">Reference</th>
            <th class="py-3">Title</th>
            <th class="py-3">Schedule</th>
            <th class="py-3">Total</th>
            <th class="py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="booking in bookingStore.items"
            :key="booking.id"
            class="border-b hover:bg-slate-50 cursor-pointer"
            @click="router.push({ name: 'booking-detail', params: { id: booking.id } })"
          >
            <td class="py-3 font-medium text-slate-900">{{ booking.reference }}</td>
            <td class="py-3">{{ booking.title }}</td>
            <td class="py-3">{{ formatDate(booking.startsAt) }}</td>
            <td class="py-3">{{ formatCurrency(booking.total) }}</td>
            <td class="py-3"><StatusBadge :status="booking.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

